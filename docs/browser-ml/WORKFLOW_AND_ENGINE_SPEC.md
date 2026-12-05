# NUMPA — Workflow and ML Engine Specification

## 1. Canonical workflow state

Use explicit, immutable dataset versions and typed workflow states:

`EMPTY → LOADED → VALIDATED → EXPLORED → CLEANED → FEATURES_READY → TRAINED → PREDICTED → EVALUATED → COMPARED`

A user may revisit earlier stages. Any upstream data/target/feature change invalidates downstream artifacts (models, predictions, metrics and comparison) with a clear warning. The original upload remains unchanged in memory.

## 2. Upload and schema validation

Create a canonical tabular representation with:
- ordered column definitions;
- stable internal column IDs independent of display labels;
- row identifiers internal to the session;
- typed values and explicit missing-value representation;
- parser warnings and source metadata;
- selected sheet and original filename (filename stays local).

Detect duplicate/blank headers and assign safe internal names while preserving the original labels. Do not assume a string such as "NA" is missing without showing the rule. Distinguish blank, null, NaN, parse failure and user-defined missing tokens.

## 3. Profiling and EDA

For each column calculate valid/missing counts, unique count, inferred type, summary statistics, sample values and potential role. For numeric columns include mean, standard deviation, quantiles, range and robust outlier flags. For categorical columns include top frequencies and cardinality. For dates include range and parse coverage.

For the dataset calculate row/column counts, duplicate counts, memory estimate, target balance when selected, and pairwise correlation only for suitable columns. Correlation method and pairwise sample sizes must be visible.

Visualizations should be computed from the canonical dataset, not from a lossy chart-only copy. Large chart data may be sampled deterministically for display, while metric calculations use the full permitted dataset.

## 4. Cleaning engine

Required loop: detect → explain → preview → approve → apply to derived version → validate.

Supported candidate operations:
- missing values: drop rows only with explicit approval; numeric median/mean and categorical most-frequent/constant strategies;
- duplicates: exact duplicate detection and explicit removal;
- text: trim whitespace and normalize safe formatting;
- types: parse with invalid-value counts and reversible preview;
- outliers: flag, cap or exclude only after user approval and clear explanation.

Never automatically infer domain-specific validity ranges. Preserve operation parameters and affected row/column counts. Keep the original dataset untouched.

## 5. Task definition

V1 supports:
- **Classification:** target has a finite set of classes; user confirms binary or multiclass interpretation.
- **Regression:** numeric continuous target; user confirms regression.

Do not silently infer task from dtype alone. Ask user when target type or class cardinality is ambiguous. Time-series forecasting and clustering are future research tracks, not V1 promises.

## 6. Split and leakage policy

Default supervised protocol:
- reserve a final test set before model selection;
- use stratified splitting for classification when valid;
- use random splitting for ordinary IID regression;
- expose split size and seed;
- use training-only cross-validation for model selection/tuning;
- keep final test set untouched until candidate selection is complete;
- use group/time-aware split strategies only when the user declares the relevant grouping/time column and the strategy is implemented and tested.

All imputation, encoding, scaling, feature selection and model fitting must be inside each training fold via a pipeline. Do not compute global statistics on all rows before splitting. Do not select the top three using test metrics.

If the dataset is too small for a reliable holdout/CV strategy, warn and either offer a clearly labelled limited-data mode or stop training.

## 7. Candidate model policy

Use a bounded, versioned candidate registry. Candidate algorithms must be available in the browser runtime and pass deterministic reference tests. Initial candidate families to benchmark:
- classification: Dummy baseline, Logistic Regression, Decision Tree, Random Forest, k-Nearest Neighbors, and a supported boosting/SVM option if runtime and package compatibility permit;
- regression: Dummy baseline, Linear/Ridge Regression, Decision Tree Regressor, Random Forest Regressor, k-Nearest Neighbors Regressor and a supported boosting option if feasible.

Do not commit to the final list until Pyodide/scikit-learn compatibility, bundle size, runtime and memory benchmarks pass. Keep model hyperparameter search bounded. Baselines are required to detect models that do not beat a naive predictor.

## 8. Ranking and top-three selection

Define a transparent task-specific ranking:
- classification primary ranking: macro F1 by default; show weighted F1 and accuracy alongside it; allow explicit alternative objective for imbalanced or business-specific cases;
- regression primary ranking: RMSE by default, with MAE and R² shown; allow user selection of MAE/RMSE objective;
- apply validity checks and tie-breaking rules;
- never compare failed/invalid runs as if they were valid;
- return fewer than three when fewer than three candidates pass;
- display uncertainty/variance across CV folds where available.

Do not combine metrics with arbitrary weights without a documented, user-visible formula.

## 9. Predictions

For the selected model preserve the fitted complete pipeline in session memory. Predict held-out rows only after model selection is frozen. New-row prediction must validate exact feature schema, types and missing-value handling. Provide prediction confidence/probability only when supported and explain its meaning and limitations.

## 10. Evaluation

Classification:
- confusion matrix with class labels;
- accuracy, balanced accuracy, precision, recall, macro F1, weighted F1;
- ROC-AUC only when mathematically appropriate and supported;
- per-class metrics and class support.

Regression:
- MAE, RMSE, R²;
- residual distribution and predicted-vs-actual plot;
- error interpretation in target units.

Show train/CV/test distinctions. Never present training score as generalization performance. Explain that a single split can be noisy.

## 11. Output artifacts

Keep in memory until user requests download:
- cleaned dataset;
- predictions with row IDs and prediction columns;
- model comparison table;
- evaluation details;
- workflow configuration and cleaning audit summary.

Do not export executable model files in V1 unless a safe, interoperable and tested browser-compatible format is selected.
