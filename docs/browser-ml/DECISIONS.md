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

## Approved decisions and proposals requiring founder review

### D-006 — Browser ML runtime proof-of-concept
**Status:** Approved for technical validation, 2026-12-05; architecture not yet accepted for production.  
Run a disposable proof of concept using pinned Pyodide in a dedicated Web Worker, with NumPy, pandas, SciPy and scikit-learn. The POC must prove CSV/XLSX ingestion, classification and regression workflows, cancellation, memory/runtime behaviour and the no-data-egress requirement. A failed gate requires revising the architecture before product implementation.

### D-007 — V1 ML task support
**Status:** Approved by founder, 2026-12-05.  
V1 supports both classification and regression. This approval is conditional on technical feasibility and correctness gates; it does not authorize full product implementation.

### D-008 — V1 file formats
**Status:** Approved by founder, 2026-12-05.  
V1 accepts CSV and XLSX only. Format-specific parser compatibility, malformed-file handling and resource limits must be validated in the POC.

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
