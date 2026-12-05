# NUMPA — Implementation Roadmap and Release Gates

## Rule

This is a planning roadmap, not permission to start implementation. Complete the planning review and architecture proof before feature work. Work in small phases with tests and reports.

## Phase 0 — Baseline preservation and repository audit
**Status:** Main branch preservation and isolated feature branch are complete; baseline build/test execution remains pending. Do not claim baseline verification until the commands are run and results recorded.
- Record current main SHA and working branch.
- Run current frontend build, JS tests and Python API tests where environment permits.
- Capture existing feature inventory and routes.
- Preserve the existing application on main; do not destructively replace it.
- Create a new product branch and keep the planning pack isolated.
**Exit:** baseline report and rollback path approved.

## Phase 1 — Browser runtime proof of concept (authorized next phase; not product implementation)
**Status:** Initial standalone harness committed; browser execution and all validation gates remain pending.
- Create a disposable POC isolated from the production application and existing product flows.
- Load pinned Pyodide in a Web Worker.
- Verify NumPy, pandas, SciPy and scikit-learn package compatibility.
- Parse CSV and XLSX locally; no other V1 formats.
- Run reference classification and regression workflows.
- Test cancellation, errors and worker lifecycle.
- Measure cold start, warm start, memory and training time.
- Verify no dataset content leaves browser.
**Exit:** architecture proof report, exact selected versions, measured limits, reproducible test evidence and explicit go/no-go recommendation. Founder review is required before Phase 2 or any full product implementation.

## Phase 2 — Product foundation
- Static-only build/deployment configuration.
- Remove runtime dependency on API base URL and backend routes.
- Create typed worker protocol and in-memory session store.
- Implement upload, validation, dataset state and clear/reset.
**Exit:** end-to-end local upload/validation with network privacy tests.

## Phase 3 — Data understanding
- Profiling engine.
- EDA charts and explanations.
- Schema/type overrides.
- Data quality report.
**Exit:** deterministic fixtures and user comprehension review.

## Phase 4 — Cleaning and feature preparation
- Preview/approve/apply cleaning.
- Immutable source and versioned derived datasets.
- Cleaning audit trail.
- Leakage-safe preprocessing and feature selection.
**Exit:** transformation correctness, reversibility and leakage tests.

## Phase 5 — Automated model training
- Task confirmation.
- Split strategy and baseline.
- Bounded model registry.
- Cross-validation and progress/cancellation.
- Candidate failure handling.
**Exit:** metrics match reference fixtures and no test-set leakage.

## Phase 6 — Prediction and evaluation
- Held-out predictions.
- New-record prediction input.
- Task-appropriate metrics and visualizations.
- Error analysis.
**Exit:** correct outputs on deterministic fixtures and schema validation.

## Phase 7 — Top-three comparison and recommendations
- Ranking objective and tie-breaking.
- Validity checks and CV variability.
- Explainable recommendation report.
- Downloadable artifacts.
**Exit:** ranking policy review and full user journey acceptance.

## Phase 8 — Hardening and release
- Supported-browser matrix.
- Dataset limits from benchmarks.
- Parser abuse and resource exhaustion tests.
- Privacy/network/storage audit.
- Accessibility and usability checks.
- Static hosting configuration and asset integrity.
**Exit:** release checklist signed off.

## Parallel workstreams after Phase 1
- Product/UX specifications.
- Data engine and validation.
- EDA/visualization.
- Cleaning/preprocessing.
- ML engine/evaluation.
- Privacy, QA and benchmark.
Workstreams must share contracts and cannot independently invent data schemas or ranking metrics.

## Definition of done for each phase
- code reviewed;
- tests pass;
- documented limitations;
- privacy impact reviewed;
- no unsupported claims;
- screenshots or reproducible evidence where useful;
- phase report committed.
