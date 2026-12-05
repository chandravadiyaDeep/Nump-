# NUMPA — Existing Repository Audit and Migration Plan

**Repository:** chandravadiyaDeep/Nump-  
**Audited baseline branch:** main  
**Audited baseline commit:** a850736168575f774278067b0b98cafb13de67cf  
**Planning branch:** product/browser-only-ml-platform

## 1. Current repository state (baseline inspection)

The current README describes an MVP for Smart Data Cleaning and ML Readiness Assessment, not the new full AutoML product.

Observed repository components include:
- `apps/api`: FastAPI routes and Python modules for ingestion, profiling, cleaning, readiness and baseline model comparison.
- `apps/web`: Next.js/React workspace and public pages.
- Web UI uses `NEXT_PUBLIC_NUMPA_API_URL` and sends uploaded files to API routes.
- Authentication-related routes/components and Supabase setup documentation exist.
- Render configuration and API/web GitHub Actions workflows exist.
- Existing docs cover the older API, readiness, cleaning, commercial/API concepts and Supabase.
- Browser-side JavaScript modules already implement some visualization and ML response/workspace logic, but the main workflow calls the API.
- Existing backend has a 50 MB upload limit; this is not an appropriate browser-only product limit and must not be reused as a public limit without benchmarks.

## 2. Current vs new direction

| Area | Existing baseline | New direction |
|---|---|---|
| Product | Cleaning + ML readiness | Full guided tabular ML workflow |
| Processing | Browser UI + FastAPI | Browser only |
| API | FastAPI endpoints | None |
| Auth | Supabase-related auth code/docs | None |
| Storage | API memory; other account/config concepts documented | No dataset/result persistence |
| ML | Baseline comparison endpoint | Full local train/predict/evaluate workflow |
| Visualization | Existing analysis/visualization UI | Visual explanations at every stage |
| Formats | CSV/XLSX/JSON/Parquet/Arrow/Feather backend claims | Initially CSV/XLSX only, benchmark gated |
| Deployment | Web + API | Static web assets only |

## 3. Migration strategy

Do not delete the old backend immediately. Preserve main as the historical working baseline. Implement the new architecture on the product branch.

First:
1. Identify reusable UI components and pure JavaScript modules.
2. Inspect each frontend component for API calls, auth assumptions, persistent storage and server-only dependencies.
3. Identify Python engine logic that can be ported or reimplemented in browser Pyodide.
4. Compare existing ML metrics/split logic with the new leakage-safe workflow contract.
5. Remove or replace old documentation links from the active README only after the new docs are approved.
6. Keep historical docs in a clearly labelled archive or leave them untouched until migration is complete.
7. Remove backend deployment/configuration from the active production path only after static app acceptance passes.

## 4. Known blockers and risks

- Existing Next.js app may contain server-rendered pages or route handlers incompatible with pure static export; inspect build configuration.
- Existing main workspace expects an API URL and uses fetch/FormData to send uploads.
- Existing authentication routes/components must be removed from the active customer journey.
- Existing backend's scikit-learn algorithms are not automatically browser compatible.
- Pyodide runtime and scientific packages may cause large initial downloads and high memory use.
- Existing 50 MB API limit does not establish safe browser capacity.
- Existing UI state must be checked for local/session storage persistence.
- Existing tests may assert old API behaviour and need separate preservation versus new browser tests.

## 5. Migration acceptance

- Main branch remains recoverable and unchanged by this planning phase.
- New product branch contains approved specs and proof-of-concept.
- Production build has no API dependency, login flow, upload endpoint or backend runtime.
- Network/privacy tests prove dataset content is not transmitted.
- Browser-only workflow passes correctness and performance gates.
