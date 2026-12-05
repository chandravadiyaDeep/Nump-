# NUMPA Browser-Only ML Platform — Planning Pack

**Status:** Product direction and V1 task/file-format decisions approved; runtime POC authorized; full product implementation not authorized.  
**Branch:** `product/browser-only-ml-platform`  
**Purpose:** Single index for the new browser-only NUMPA product.

## Authority and precedence

These documents supersede older product and architecture decisions where they conflict with the browser-only product direction. Historical documents remain for traceability and must not be treated as active requirements.

1. [VISION.md](VISION.md) — product purpose and non-negotiable principles.
2. [PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md) — user stories, scope and acceptance criteria.
3. [WORKFLOW_AND_ENGINE_SPEC.md](WORKFLOW_AND_ENGINE_SPEC.md) — complete data-to-prediction workflow and ML correctness.
4. [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) — browser-only system design and technology decisions.
5. [PRIVACY_AND_SECURITY.md](PRIVACY_AND_SECURITY.md) — data lifecycle, threat model and privacy claims.
6. [DATA_LIMITS_AND_SUPPORT.md](DATA_LIMITS_AND_SUPPORT.md) — initial formats, limits and benchmark gates.
7. [UX_AND_EXPLAINABILITY.md](UX_AND_EXPLAINABILITY.md) — non-technical user experience and visual explanation standards.
8. [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) — phased implementation and release gates.
9. [REPOSITORY_MIGRATION_AUDIT.md](REPOSITORY_MIGRATION_AUDIT.md) — current repository findings and migration plan.
10. [RESEARCH_REFERENCES.md](RESEARCH_REFERENCES.md) — primary technical references and research questions.
11. [DECISIONS.md](DECISIONS.md) — decision log and unresolved decisions.
12. [POC_PLAN.md](POC_PLAN.md) — isolated Pyodide/scikit-learn runtime validation plan.

## POC implementation

The initial standalone harness is under [`poc/browser-ml-runtime/`](../../poc/browser-ml-runtime/). It is an isolated technical experiment only. Browser execution, reference-metric comparison, performance benchmarks and privacy audits remain pending; see its `reports/POC_RESULTS.md`.

## Planning rule

Do not begin feature implementation until the founder reviews and approves this planning pack. Before implementation, run the baseline tests/build, preserve a recoverable baseline, and complete the runtime POC, agree evidence-based V1 dataset limits, and review the go/no-go report. V1 task support (classification + regression) and formats (CSV + XLSX) are approved, subject to technical validation.

## Product in one sentence

NUMPA is a no-code, browser-based machine-learning workspace that takes a small tabular dataset from upload and understanding through preparation, model training, predictions, evaluation and explainable comparison — while keeping dataset contents and computation on the user's device.
