# NUMPA Browser-Only Platform — Product Requirements

## 1. Product model

A single static web application. All dataset parsing, profiling, transformations, model fitting, evaluation and prediction execute client-side. The app has no product backend, API, database, authentication or account system.

## 2. Primary user journey

1. Open NUMPA.
2. Select a local CSV/XLSX file or a bundled synthetic demo dataset.
3. Review file checks and dataset validation.
4. Confirm or correct column types and target/task.
5. Explore dataset summaries and charts.
6. Review cleaning recommendations, approve actions and inspect before/after changes.
7. Select target and candidate features.
8. Start automatic model training.
9. Review training progress and candidate models.
10. Generate predictions on held-out rows and optionally upload/paste new records.
11. Evaluate models using task-appropriate metrics.
12. Compare the three best eligible models and read recommendations.
13. Download selected outputs/reports, or clear the workspace.

## 3. Functional requirements

### FR-01 Upload and ingestion
- Accept CSV and XLSX only for V1. Enforce documented file types and size/shape limits; numeric limits remain unset until benchmark evidence is available.
- Read selected files using browser APIs; do not POST file bytes to any server.
- Validate extension, content signature/parseability, encoding, workbook sheets and parser errors.
- Let users choose a worksheet where applicable.
- Detect empty files, duplicate headers, ragged rows, malformed records and unsupported structures.
- Display file size, row/column count and selected sheet before proceeding.

### FR-02 Data validation and structuring
- Infer candidate types: integer, decimal, boolean, categorical, date/time and text.
- Show confidence and sample values for inferred types.
- Detect missingness, duplicate rows, constant columns, high-cardinality columns, mixed types, invalid date/numeric values and suspicious identifiers.
- Allow users to override inferred types.
- Do not silently coerce values or discard rows.
- Identify likely target candidates but require user confirmation.

### FR-03 Exploratory data analysis
- Dataset overview, descriptive statistics and column profiles.
- Missing-value and duplicate summaries.
- Numeric distributions, categorical frequencies, box plots, correlation view and target distribution.
- Class balance for classification.
- Pairwise relationships with sampling for display.
- Explain chart limitations, omitted values and sampling.
- Avoid implying correlation is causation.

### FR-04 Cleaning and preprocessing
- Recommend, explain and preview each operation before applying.
- Support missing-value strategies, exact duplicate handling, safe text normalization, type correction and optional outlier treatment.
- Preserve source dataset as immutable session input; create versioned derived states in memory.
- Treat outliers as review signals; never delete solely because a statistical rule flags them.
- Record operation, parameters, affected columns and row counts.
- Revalidate after every approved transformation.
- Model-specific encoding, imputation and scaling must be fitted inside training pipelines, not globally before the split.

### FR-05 Visualization
- Show relevant visual summaries after validation, EDA, cleaning, feature selection and model evaluation.
- Provide plain-language captions: what is visible, why it matters, caveats and possible next action.
- Offer accessible chart labels, legends, tooltips and tabular alternatives.

### FR-06 Feature selection
- Require explicit target and task selection.
- Exclude target, leakage candidates, constant columns and unsupported columns from predictors with an explanation.
- Provide user-controlled feature inclusion/exclusion.
- Offer safe baseline filters and model-based importance only within training folds.
- Do not use test data to select features or tune models.
- Identify possible ID, timestamp and post-outcome columns for user review.

### FR-07 Model training
- V1 tasks: both classification and regression, approved 2026-12-05, conditional on engine feasibility and correctness gates.
- Offer a transparent, bounded candidate set.
- Apply task-appropriate preprocessing in each model pipeline.
- Use reproducible random seeds and a documented train/validation/test protocol.
- Show progress, elapsed time, model status and understandable failure reasons.
- Enforce runtime and memory budgets; allow cancellation.
- A failed model must not be silently omitted from the report.

### FR-08 Predictions
- Show predictions for the held-out test set separately from training results.
- Permit new records using a schema-checked form or local CSV upload.
- Reuse the selected model's fitted preprocessing pipeline.
- Show class probabilities only when the model supports calibrated/meaningful probabilities.
- Never imply that predictions are certain.

### FR-09 Evaluation and comparison
- Classification: accuracy, precision, recall, F1 (macro and weighted), confusion matrix, balanced accuracy; ROC-AUC only when valid for the task and probability output.
- Regression: MAE, RMSE, R² and residual diagnostics.
- Show metric definitions and direction (higher/lower is better).
- Compare candidates on identical splits and consistent preprocessing rules.
- Select up to three eligible models using a declared ranking policy and minimum validity requirements.
- Explain trade-offs and instability; do not rank on a single metric without explaining why.
- If fewer than three models pass, show fewer and explain why.

### FR-10 Reports and exports
- User-initiated downloads only: cleaned dataset, prediction results, metrics/comparison report and workflow summary.
- Exports must not occur automatically or be transmitted to a service.
- Clearly distinguish original, cleaned, training, validation and test records.

### FR-11 Session and reset
- Keep working dataset and fitted models in memory only.
- No localStorage, sessionStorage, IndexedDB, Cache API, cookies or service-worker persistence for dataset content, results or models.
- Reset removes dataset, derived data, model objects, predictions and chart state.
- Warn before leaving/resetting when unsaved work exists.
- Browser refresh or tab close may lose the session; explain this clearly.

## 4. Non-functional requirements

- Responsive and usable on supported desktop browsers.
- Heavy compute isolated from the UI thread.
- Deterministic results under fixed seeds and same runtime.
- Clear progress, cancellation and recoverable errors.
- Keyboard accessibility and readable visualizations.
- Bundle/runtime loading progress and offline/failed-download messaging.
- No third-party analytics or session replay in V1.
- No raw data in logs, URLs, crash reports or telemetry.

## 5. Acceptance criteria

- Network inspection confirms no dataset bytes, row values, column values, predictions or model artifacts are sent to any server.
- Reload/close does not restore a prior dataset or result.
- Supported workflow completes end-to-end on documented hardware and browser.
- Data leakage tests prove preprocessing/feature selection are fitted within training folds.
- Metrics match trusted reference fixtures within documented numerical tolerances.
- Every transformation has a reviewable audit entry.
- All limits are enforced before expensive work begins.
- A user can understand why the top models were selected and why a metric may be unavailable.

## 6. V1 release exclusions

No login, server API, cloud model training, persistent workspaces, team sharing, scheduled jobs, production deployment or paid account features.
