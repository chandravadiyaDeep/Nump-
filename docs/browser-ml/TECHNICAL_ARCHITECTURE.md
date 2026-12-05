# NUMPA — Browser-Only Technical Architecture

## 1. Architecture decision

Build a static, client-side web application. The production app must not depend on a NUMPA backend, API server, database, authentication provider or cloud compute service.

Static hosting serves application assets only. Dataset contents, derived data, fitted models and predictions stay in browser memory.

## 2. Proposed stack (POC approved; production adoption conditional)

- UI: existing React/Next.js frontend, configured for static export if compatible with the chosen hosting.
- Compute runtime: pinned Pyodide version running in a dedicated Web Worker.
- Scientific stack: NumPy, pandas, SciPy and scikit-learn only after package compatibility and performance tests.
- File parsing: Papa Parse for CSV; SheetJS browser read API for XLSX, with exact package/license/version review.
- Charts: retain or select a maintained browser chart library already compatible with the current UI.
- State: in-memory typed workflow store; no persistent browser storage for user data.
- Tests: pure engine unit tests, browser integration tests, ML reference fixtures and network privacy tests.

This stack is authorized only for a disposable technical proof of concept. Pyodide + scikit-learn + Web Workers is not yet an approved production architecture and is not integrated into the product.

## 3. Runtime topology

`Static host → React UI → typed worker messages → Web Worker → Pyodide/WASM → Python data/ML engines → structured result messages → UI`

The worker owns parsing where supported, profiling, cleaning, feature preparation, fitting, evaluation and prediction. The UI thread owns interaction and rendering. Do not transfer large datasets repeatedly between UI and worker; establish a deliberate message/transfer strategy and benchmark memory copies.

## 4. Worker protocol

Use versioned typed messages:
- INIT_RUNTIME
- RUNTIME_READY / RUNTIME_ERROR
- LOAD_DATASET
- DATASET_LOADED / DATASET_ERROR
- VALIDATE_DATASET
- PROFILE_DATASET
- PREVIEW_TRANSFORM
- APPLY_TRANSFORM
- SELECT_FEATURES
- TRAIN_MODELS
- TRAIN_PROGRESS
- CANCEL_JOB
- PREDICT
- EVALUATE
- CLEAR_SESSION

Every request carries a session-scoped request ID and engine version. Every response carries request ID, status, elapsed time and structured warnings/errors. Avoid serializing raw data into logs.

## 5. Pyodide loading

- Pin an exact stable Pyodide release; never use an unversioned development CDN path.
- Prefer self-hosting the runtime assets with the static app after licensing, size and update review.
- Load runtime lazily when the user enters an ML stage, with a clear download/progress indicator.
- Verify package availability and versions at build/CI time.
- Do not fetch packages dynamically from arbitrary user-provided sources.
- Provide graceful failure when runtime download, browser support or memory is insufficient.

## 6. Browser compatibility and compute

- Use Web Workers for heavy operations.
- Check browser support for Worker, WebAssembly, Blob/File APIs and required memory features.
- Do not assume WebGPU is available; V1 should have a CPU/WASM fallback.
- Avoid requiring cross-origin isolation unless a measured feature requires it and hosting headers can support it.
- Support a documented desktop browser matrix first. Mobile may be view-only or unsupported for training until benchmarks prove otherwise.
- Add cancellation checkpoints between model candidates and stages.

## 7. Static hosting

The hosting provider serves HTML, JS, CSS, worker scripts and pinned runtime assets only. No server functions, API routes, edge functions, database, server actions or upload endpoints. Confirm framework static-export compatibility and inspect network requests before release.

## 8. State and memory

- All dataset and model state is ephemeral in memory.
- Avoid localStorage, sessionStorage, IndexedDB, Cache API and cookies for dataset, predictions, model objects or workflow state.
- Do not cache user-generated exports.
- Revoke object URLs, release references and terminate/reinitialize workers on reset.
- Warn that browser memory is finite; estimate memory before expensive operations.
- Provide an explicit Clear Workspace action.

## 9. Dependency governance

For every runtime/library dependency record:
- purpose and exact pinned version;
- browser/WASM compatibility;
- license and distribution obligations;
- bundle/runtime size;
- known vulnerabilities and update policy;
- data/network behaviour;
- tests and fallback.

## 10. Architecture proof gates

Before committing to this design, build a disposable proof of concept that:
1. loads Pyodide in a worker;
2. imports NumPy, pandas, SciPy and scikit-learn;
3. parses representative CSV and XLSX fixtures locally;
4. runs one classification and one regression pipeline;
5. returns metrics and predictions;
6. cancels a long job;
7. handles memory/runtime failure;
8. demonstrates no dataset payload in network traffic;
9. benchmarks cold-start, warm-start, memory and runtime on reference devices.

If a critical package or performance requirement fails, revise the engine design before building product screens around it.
