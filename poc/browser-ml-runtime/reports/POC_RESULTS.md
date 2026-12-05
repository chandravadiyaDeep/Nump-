# NUMPA Browser ML Runtime POC — Results

**Status:** Not yet executed in a real browser.  
**Decision:** Pending evidence.  
**Date:** 2026-12-05

Do not mark any gate as passed until the run is reproducible and evidence is attached.

## Environment

| Field | Result |
|---|---|
| Device / CPU | Pending |
| RAM | Pending |
| OS | Pending |
| Browser + exact version | Pending |
| Network profile | Pending |
| Pyodide | 0.27.7 (requested; verify actual loaded version) |
| SheetJS | 0.18.5 (requested; verify actual loaded version) |
| NumPy / pandas / SciPy / scikit-learn | Capture from runtime output |

## Functional validation

| Test | Status | Evidence / notes |
|---|---|---|
| Pyodide starts in dedicated worker | Not run | |
| NumPy imports | Not run | |
| pandas imports | Not run | |
| SciPy imports | Not run | |
| scikit-learn imports | Not run | |
| CSV fixture loads | Not run | |
| XLSX fixture loads | Not run | |
| Classification pipeline completes | Not run | |
| Regression pipeline completes | Not run | |
| Metrics agree with trusted reference | Not run | Reference comparison required |
| Worker cancellation and reload | Not run | |
| Reset clears in-memory workspace | Not run | |

## Performance measurements

| Workload | Cold start | Warm start | Peak memory | Notes |
|---|---:|---:|---:|---|
| Runtime + packages | Pending | N/A | Pending | |
| Classification fixture | Pending | Pending | Pending | |
| Regression fixture | Pending | Pending | Pending | |
| CSV parse at each size tier | Pending | Pending | Pending | |
| XLSX parse at each size tier | Pending | Pending | Pending | |

## Privacy audit

- [ ] Network requests inspected during runtime initialization.
- [ ] Network requests inspected during CSV parse.
- [ ] Network requests inspected during XLSX parse.
- [ ] Network requests inspected during training and prediction.
- [ ] No selected file bytes or row/cell values appear in request payloads.
- [ ] No analytics, session replay or crash-report transmission.
- [ ] No dataset/result/model in localStorage or sessionStorage.
- [ ] No dataset/result/model in IndexedDB or Cache API.
- [ ] No cookies or service-worker persistence for user data.
- [ ] Browser refresh does not restore the working dataset or model.

Expected static runtime/library asset requests must be documented separately from user-data transmission.

## Risks and defects

Pending execution.

## Decision

**GO / CONDITIONAL GO / NO-GO:** Pending.

The POC must stop here for founder review. No Phase 2 product work is authorized by this report template.
