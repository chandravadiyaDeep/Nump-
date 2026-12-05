# NUMPA — Browser ML Runtime Proof of Concept

**Status:** Authorized by founder on 2026-12-05.  
**Scope:** Technical validation only. This is not permission to begin full product implementation.  
**Target branch:** `product/browser-only-ml-platform`

## 1. Questions the POC must answer

1. Can a pinned Pyodide runtime load reliably inside a dedicated Web Worker in the supported desktop browsers?
2. Are compatible, pinned builds of NumPy, pandas, SciPy and scikit-learn available and interoperable?
3. Can local CSV and XLSX fixtures be parsed without sending file bytes to a server?
4. Can the runtime execute reproducible classification and regression pipelines and return correct metrics/predictions?
5. Can long-running work be cancelled without corrupting the worker/session?
6. What are cold-start, warm-start, peak-memory and training-time costs on reference devices?
7. Can the design meet the privacy rule: no dataset contents, row/column values, predictions or model artifacts leave the browser?

## 2. Explicitly in scope

- A small, isolated POC harness, not integrated into NUMPA's product workflow.
- A pinned Pyodide runtime loaded by a dedicated Web Worker.
- NumPy, pandas, SciPy and scikit-learn compatibility checks.
- Local CSV parsing and local XLSX worksheet parsing.
- One deterministic classification fixture and one deterministic regression fixture.
- Baseline preprocessing pipelines, train/validation/test separation, predictions and task-appropriate metrics.
- Worker message protocol, progress reporting, cancellation and clean termination.
- Instrumented benchmark runs and network/storage inspection.

## 3. Explicitly out of scope

- Product UI, guided workflow, dashboard, onboarding or polished UX.
- Migration/removal of the existing API/backend.
- Production deployment or replacing the current app.
- Authentication, database, analytics, telemetry or cloud services.
- Arbitrary dataset support or published numeric size limits.
- Clustering, time-series forecasting, deep learning, GPU/WebGPU acceleration.
- Final model registry, final top-three ranking policy or production recommendation logic.

## 4. Proposed POC structure

Keep the POC isolated so it can be discarded without affecting the application:

```text
poc/browser-ml-runtime/
  README.md
  package.json
  public/
  src/
    main.*
    worker/
      ml.worker.*
      protocol.*
    fixtures/
      classification.csv
      regression.csv
      sample.xlsx
    tests/
  reports/
    benchmark-template.md
    privacy-audit.md
```

The exact framework and file names may be selected after inspecting the repository tooling. Do not introduce this structure into the main product app until the POC passes and the founder approves the next phase.

## 5. Test fixtures and correctness

Use deterministic, synthetic fixtures with known schemas and expected outcomes. Include:
- classification: binary and, if runtime cost permits, multiclass;
- regression: numeric target with enough rows for a meaningful split;
- CSV edge cases: UTF-8, quoted delimiters, escaped quotes, empty cells, duplicate headers and malformed rows;
- XLSX edge cases: multiple sheets, blank rows, dates, mixed cell types and unsupported/corrupt workbook;
- resource fixtures at increasing row/column/file-size points.

For ML correctness:
- compare results with trusted Python/scikit-learn reference outputs;
- set and record random seeds and package versions;
- keep the final test set untouched until final evaluation;
- fit imputers, encoders, scalers and feature selection only inside training folds/pipelines;
- report classification metrics (accuracy, precision, recall, macro/weighted F1, balanced accuracy, confusion matrix where valid);
- report regression metrics (MAE, RMSE, R² and residual checks);
- record numerical tolerances and explain any nondeterministic behaviour.

## 6. Worker and lifecycle tests

- UI remains responsive during import, parsing and training.
- Every request has an ID; stale responses are ignored.
- Progress messages are emitted at useful stage boundaries.
- Cancellation is acknowledged and leaves no partial model presented as valid.
- Worker crash, runtime load failure, missing package and out-of-memory conditions produce actionable errors.
- Clear/terminate releases references and terminates the worker.
- No raw rows, cell values or full dataset payloads appear in console output or logs.

## 7. Privacy verification

Inspect all requests during runtime initialization, file parsing, training, prediction and export:
- runtime/package asset requests may fetch static application/runtime files;
- no request may contain selected file bytes, row values, column values, predictions, metrics tied to user data or serialized model objects;
- no analytics, session replay, crash-report upload or third-party tracking;
- no dataset/result/model persistence in localStorage, sessionStorage, IndexedDB, Cache API, cookies or service-worker caches;
- user-initiated downloads are local browser actions.

Document the difference between fetching static runtime assets and transmitting user data. Do not claim “nothing leaves the device”; the accurate claim must be limited to what the audit proves.

## 8. Benchmark matrix

Run a measured matrix rather than promising limits in advance:
- CSV and XLSX;
- increasing file sizes and row/column counts;
- cold runtime start and warm runtime start;
- parsing, profiling, preprocessing, training and prediction separately;
- classification and regression;
- at least two reference desktop configurations and supported browser versions where available.

Record:
- browser/OS/device/RAM;
- runtime and package versions;
- asset download size and cold-start time;
- parse and training duration;
- peak memory where measurable;
- responsiveness and cancellation latency;
- success/failure and error details.

Do not infer a production upload limit from file size alone. Select conservative limits using peak memory, browser stability and end-to-end time.

## 9. Go/no-go gates

**GO only if all critical gates pass:**
1. Runtime and required packages load consistently in the target desktop browsers.
2. Both CSV and XLSX parsing work for the documented fixture set.
3. Classification and regression outputs match trusted reference results within declared tolerances.
4. No leakage is detected in preprocessing or evaluation.
5. Worker cancellation, failure recovery and reset behave safely.
6. Performance and memory are acceptable on the minimum reference device.
7. Network/storage audit finds no user-data egress or prohibited persistence.
8. Exact dependency versions, licenses and asset hosting approach are documented.

**NO-GO / redesign if** scikit-learn package compatibility is incomplete, XLSX handling is unreliable, memory use is unstable, cancellation cannot be made safe, or the privacy audit fails. Evaluate alternative browser runtimes only after documenting the failed requirement; do not quietly add a backend.

## 10. Required deliverables

- Reproducible POC source and run instructions.
- Dependency/version/license inventory.
- Classification and regression correctness report.
- CSV/XLSX parser compatibility report.
- Browser/device benchmark report.
- Worker lifecycle/cancellation report.
- Network and browser-storage privacy audit.
- Risk register and recommended V1 dataset limits (clearly marked provisional).
- Final architecture recommendation: GO, CONDITIONAL GO or NO-GO.

## 11. Stop point

After the reports are committed, stop. Present the evidence and recommendation for founder review. Do not proceed to product UI, production migration, backend removal or Phase 2 until the founder explicitly approves.
