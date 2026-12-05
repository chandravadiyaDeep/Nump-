# NUMPA — Product and Architecture Decision Log

## Approved direction

### D-001 — Browser-only product
**Status:** Approved by founder, 2026-12-05.  
NUMPA is a web-based complete tabular ML workflow. Data parsing, transformation, training, evaluation and prediction execute in the user's browser.

### D-002 — No application backend or API
**Status:** Approved by founder, 2026-12-05.  
No separate backend, API server, database, authentication or account system.

### D-003 — No dataset/result persistence
**Status:** Approved by founder, 2026-12-05.  
No server-side storage and no browser persistence of dataset contents, results or fitted models. Working state is temporary in memory. User-initiated downloads are allowed.

### D-004 — Full guided workflow
**Status:** Approved by founder, 2026-12-05.  
Upload → validation/structuring → EDA → cleaning → visualization → feature selection → model training → prediction → evaluation → top-three comparison → suggestions/report. Visualization and plain-language explanation appear throughout.

### D-005 — Small tabular datasets
**Status:** Approved in principle; numeric limits pending benchmark.  
The product intentionally limits dataset size to fit browser processing. Do not publish numeric limits until tested.

## Proposed decisions requiring founder review

### P-001 — Browser ML runtime
**Proposal:** Pyodide in a dedicated Web Worker with NumPy/pandas/SciPy/scikit-learn, subject to proof-of-concept.  
**Status:** Proposed, not locked.

### P-002 — Initial task support
**Proposal:** Classification and regression for V1.  
**Status:** Proposed, not locked.

### P-003 — Initial file formats
**Proposal:** CSV and XLSX only for V1.  
**Status:** Proposed, not locked.

### P-004 — Desktop-first training support
**Proposal:** Current desktop Chrome/Edge first; expand browser support after benchmarks.  
**Status:** Proposed, not locked.

### P-005 — Model ranking objective
**Proposal:** Macro F1 default for classification; RMSE default for regression, with visible alternatives and supporting metrics.  
**Status:** Proposed, not locked.

## Decision rules

- Founder-approved product constraints override historical documents.
- Technical proposals remain proposals until proven and explicitly approved.
- Any change to privacy, persistence, network behaviour, supported task, file format or model-ranking policy requires an ADR entry.
- Never silently weaken a non-negotiable privacy constraint to improve performance.
