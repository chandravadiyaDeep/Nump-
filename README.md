# NUMPA — Browser-Only ML Platform (New Product Direction)

> **Product direction approved:** NUMPA is moving to a complete browser-only, no-code tabular ML workflow. The planning pack is in [docs/browser-ml/README.md](docs/browser-ml/README.md).
>
> **Important status:** This branch currently contains planning documents only. The existing application code has not yet been migrated to the new architecture. Do not describe the new browser-only workflow as implemented.

## New product vision

NUMPA will guide a user through:

Upload → Data Validation & Structuring → Exploratory Data Analysis → Data Cleaning → Visualization → Feature Selection → Model Training → Predictions → Model Evaluation → Top-Three Model Comparison → Recommendations and Exports.

All dataset parsing, transformations, training, evaluation and predictions are intended to run in the user's browser. There will be no NUMPA application backend/API, database, authentication or server-side dataset/result storage. Session data is temporary in memory; downloads are explicitly user initiated.

## Planning documents

Start here: [Browser-Only ML Planning Pack](docs/browser-ml/README.md)

- [Vision](docs/browser-ml/VISION.md)
- [Product Requirements](docs/browser-ml/PRODUCT_REQUIREMENTS.md)
- [Workflow and ML Engine Specification](docs/browser-ml/WORKFLOW_AND_ENGINE_SPEC.md)
- [Technical Architecture](docs/browser-ml/TECHNICAL_ARCHITECTURE.md)
- [Privacy and Security](docs/browser-ml/PRIVACY_AND_SECURITY.md)
- [Dataset Limits and Support](docs/browser-ml/DATA_LIMITS_AND_SUPPORT.md)
- [UX and Explainability](docs/browser-ml/UX_AND_EXPLAINABILITY.md)
- [Implementation Roadmap](docs/browser-ml/IMPLEMENTATION_ROADMAP.md)
- [Repository Migration Audit](docs/browser-ml/REPOSITORY_MIGRATION_AUDIT.md)
- [Research References](docs/browser-ml/RESEARCH_REFERENCES.md)
- [Decision Log](docs/browser-ml/DECISIONS.md)

## Existing implementation (historical baseline)

The current codebase was built for an earlier MVP:
- `apps/api`: FastAPI ingestion, profiling, cleaning, readiness and baseline model comparison.
- `apps/web`: Next.js/React application whose main workflow currently calls the API.
- Supabase/auth-related components and documentation exist.
- Render/API deployment configuration and API workflows exist.

This implementation is not yet the new product. It is preserved as a migration baseline. See [Repository Migration Audit](docs/browser-ml/REPOSITORY_MIGRATION_AUDIT.md).

## Development status

- [x] New browser-only product direction documented.
- [x] Product requirements and end-to-end workflow specified.
- [x] Proposed browser runtime architecture documented.
- [x] Privacy, security and data lifecycle requirements documented.
- [x] Resource-limit and benchmark plan documented.
- [ ] Founder review of proposed technical choices.
- [ ] Pyodide/browser ML proof of concept.
- [ ] Implementation phases and numeric limits approved.
- [ ] Product implementation.

## Working branch

Planning branch: `product/browser-only-ml-platform`

The `main` branch remains the historical baseline. No production code or deployment configuration has been changed as part of this planning commit series.
