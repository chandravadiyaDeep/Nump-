/* NUMPA POC worker — Pyodide, parsing and model fitting stay off the UI thread. */
"use strict";

const PYODIDE_VERSION = "0.27.7";
const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
const SHEETJS_URL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";

let pyodide = null;
let dataframeReady = false;

function send(type, payload = {}) {
  self.postMessage({ type, ...payload });
}

function loadClassicScript(url) {
  // Classic workers have importScripts but no DOM; load pinned scripts into this worker scope.
  try {
    importScripts(url);
    return Promise.resolve();
  } catch (error) {
    return Promise.reject(new Error("Could not load static worker script: " + url + " — " + error.message));
  }
}

async function initialize() {
  if (pyodide) return;
  const started = performance.now();
  send("STATUS", { message: "Loading pinned Pyodide runtime…" });
  try {
    await loadClassicScript(PYODIDE_BASE + "pyodide.js");
    pyodide = await loadPyodide({ indexURL: PYODIDE_BASE });
    send("STATUS", { message: "Loading NumPy, pandas, SciPy and scikit-learn…" });
    await pyodide.loadPackage(["numpy", "pandas", "scipy", "scikit-learn"]);
    await loadClassicScript(SHEETJS_URL);

    const versions = await pyodide.runPythonAsync(`
import sys, numpy, pandas, scipy, sklearn
[
  "Python " + sys.version.split()[0],
  "NumPy " + numpy.__version__,
  "pandas " + pandas.__version__,
  "SciPy " + scipy.__version__,
  "scikit-learn " + sklearn.__version__
]
`);
    send("RUNTIME_READY", {
      versions: versions.toJs(),
      elapsedMs: Math.round(performance.now() - started)
    });
  } catch (error) {
    send("RUNTIME_ERROR", { error: error && error.message ? error.message : String(error) });
  }
}

function uniqueHeaders(headers) {
  const seen = new Map();
  return headers.map((value, index) => {
    const base = String(value === null || value === undefined || value === "" ? "column_" + (index + 1) : value).trim();
    const count = (seen.get(base) || 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : base + "_" + count;
  });
}

async function loadFile(fileName, buffer) {
  if (!pyodide) throw new Error("Initialize the runtime first.");
  const started = performance.now();
  const extension = fileName.toLowerCase().split(".").pop();
  let rows;

  if (extension === "csv") {
    const bytes = new Uint8Array(buffer);
    pyodide.FS.writeFile("/tmp/numpa-poc-upload.csv", bytes);
    await pyodide.runPythonAsync(`
import pandas as pd
_df = pd.read_csv("/tmp/numpa-poc-upload.csv")
`);
  } else if (extension === "xlsx") {
    if (!self.XLSX) await loadClassicScript(SHEETJS_URL);
    const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
    const firstSheetName = workbook.SheetNames[0];
    if (!firstSheetName) throw new Error("The workbook contains no worksheets.");
    rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName], { header: 1, defval: null, raw: false });
    if (!rows || rows.length < 2) throw new Error("The first worksheet must contain a header and at least one data row.");
    const headers = uniqueHeaders(rows[0]);
    const records = rows.slice(1).filter((row) => row.some((value) => value !== null && value !== ""));
    const normalized = records.map((row) => headers.map((_, index) => row[index] === undefined ? null : row[index]));
    const json = JSON.stringify({ headers, rows: normalized });
    pyodide.globals.set("numpa_payload_json", json);
    await pyodide.runPythonAsync(`
import json
import pandas as pd
_payload = json.loads(numpa_payload_json)
_df = pd.DataFrame(_payload["rows"], columns=_payload["headers"])
`);
    pyodide.globals.delete("numpa_payload_json");
  } else {
    throw new Error("Only .csv and .xlsx files are supported.");
  }

  const summary = await pyodide.runPythonAsync(`
import pandas as pd
_df.columns = [str(c) for c in _df.columns]
_columns = [{"name": str(c), "dtype": str(_df[c].dtype)} for c in _df.columns]
_preview = _df.head(6).where(pd.notna(_df.head(6)), None).values.tolist()
{
  "rows": int(len(_df)),
  "columns": _columns,
  "preview": _preview
}
`);
  const result = summary.toJs({ dict_converter: Object.fromEntries });
  send("DATASET_READY", {
    fileName,
    rows: result.rows,
    columns: result.columns,
    preview: result.preview,
    elapsedMs: Math.round(performance.now() - started)
  });
  dataframeReady = true;
}

async function train(task, target) {
  if (!pyodide || !dataframeReady) throw new Error("Load a dataset before training.");
  send("TRAIN_PROGRESS", { message: "Validating target and preparing a leakage-safe pipeline…" });
  pyodide.globals.set("numpa_task", task);
  pyodide.globals.set("numpa_target", target);

  const result = await pyodide.runPythonAsync(`
import json, time, warnings
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyClassifier, DummyRegressor
from sklearn.linear_model import LogisticRegression, Ridge
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    balanced_accuracy_score, confusion_matrix,
    mean_absolute_error, mean_squared_error, r2_score
)

_started = time.perf_counter()
if numpa_target not in _df.columns:
    raise ValueError("The selected target column does not exist.")
if len(_df) < 12:
    raise ValueError("Use at least 12 data rows for this POC split.")
if _df[numpa_target].isna().any():
    raise ValueError("The target contains missing values. Clean or remove these rows before training.")
X = _df.drop(columns=[numpa_target]).copy()
y = _df[numpa_target].copy()
if X.shape[1] == 0:
    raise ValueError("At least one predictor column is required.")

# Exclude columns that are entirely empty and infer preprocessing from training data only.
X = X.dropna(axis=1, how="all")
if X.shape[1] == 0:
    raise ValueError("No usable predictor columns remain.")
numeric_cols = X.select_dtypes(include=["number", "bool"]).columns.tolist()
categorical_cols = [c for c in X.columns if c not in numeric_cols]
transformers = []
if numeric_cols:
    numeric_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ])
    transformers.append(("numeric", numeric_pipe, numeric_cols))
if categorical_cols:
    categorical_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("onehot", OneHotEncoder(handle_unknown="ignore"))
    ])
    transformers.append(("categorical", categorical_pipe, categorical_cols))
preprocessor = ColumnTransformer(transformers=transformers, remainder="drop")

if numpa_task == "classification":
    if y.nunique() < 2:
        raise ValueError("Classification requires at least two target classes.")
    if y.value_counts().min() < 2:
        raise ValueError("Every class needs at least two rows for a stratified train/test split.")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42, stratify=y
    )
    candidates = [
        ("Dummy baseline", DummyClassifier(strategy="most_frequent")),
        ("Logistic regression", LogisticRegression(max_iter=1000, random_state=42)),
        ("Random forest", RandomForestClassifier(n_estimators=60, random_state=42, n_jobs=1))
    ]
else:
    y = pd.to_numeric(y, errors="coerce")
    valid = y.notna()
    X, y = X.loc[valid], y.loc[valid]
    if len(y) < 12:
        raise ValueError("Regression requires at least 12 rows with numeric target values.")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42
    )
    candidates = [
        ("Dummy baseline", DummyRegressor(strategy="mean")),
        ("Ridge regression", Ridge()),
        ("Random forest", RandomForestRegressor(n_estimators=60, random_state=42, n_jobs=1))
    ]

_results = []
for _name, _estimator in candidates:
    _pipeline = Pipeline([
        ("preprocess", preprocessor),
        ("model", _estimator)
    ])
    try:
        _pipeline.fit(X_train, y_train)
        _pred = _pipeline.predict(X_test)
        if numpa_task == "classification":
            _metrics = {
                "accuracy": float(accuracy_score(y_test, _pred)),
                "precision_macro": float(precision_score(y_test, _pred, average="macro", zero_division=0)),
                "recall_macro": float(recall_score(y_test, _pred, average="macro", zero_division=0)),
                "f1_macro": float(f1_score(y_test, _pred, average="macro", zero_division=0)),
                "balanced_accuracy": float(balanced_accuracy_score(y_test, _pred)),
                "confusion_matrix": confusion_matrix(y_test, _pred).tolist()
            }
        else:
            _rmse = float(np.sqrt(mean_squared_error(y_test, _pred)))
            _metrics = {
                "mae": float(mean_absolute_error(y_test, _pred)),
                "rmse": _rmse,
                "r2": float(r2_score(y_test, _pred))
            }
        _results.append({"model": _name, "status": "success", "metrics": _metrics})
    except Exception as _error:
        _results.append({"model": _name, "status": "failed", "error": str(_error)[:400]})

{
    "task": numpa_task,
    "target": numpa_target,
    "train_rows": int(len(X_train)),
    "test_rows": int(len(X_test)),
    "features": [str(c) for c in X.columns],
    "results": _results,
    "elapsed_ms": int((time.perf_counter() - _started) * 1000)
}
`);
  const output = result.toJs({ dict_converter: Object.fromEntries });
  pyodide.globals.delete("numpa_task");
  pyodide.globals.delete("numpa_target");
  send("TRAIN_RESULT", { result: output, elapsedMs: output.elapsed_ms });
}

self.onmessage = async (event) => {
  const message = event.data || {};
  try {
    if (message.type === "INIT") {
      await initialize();
    } else if (message.type === "LOAD_FILE") {
      await loadFile(message.fileName, message.buffer);
    } else if (message.type === "TRAIN") {
      await train(message.task, message.target);
    } else if (message.type === "CLEAR") {
      if (pyodide) {
        await pyodide.runPythonAsync("_df = None");
        dataframeReady = false;
      }
    }
  } catch (error) {
    const detail = error && error.message ? error.message : String(error);
    if (message.type === "LOAD_FILE") send("DATASET_ERROR", { error: detail });
    else if (message.type === "TRAIN") send("TRAIN_ERROR", { error: detail });
    else send("RUNTIME_ERROR", { error: detail });
  }
};
