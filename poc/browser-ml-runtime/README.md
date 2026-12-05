# NUMPA Browser ML Runtime POC

This is a disposable, standalone technical harness. It is deliberately outside `apps/web` and does not alter the existing product UI, API, backend, authentication or deployment.

## Run locally

1. Open a terminal in this directory.
2. Start a static file server (do not open `index.html` directly because browser workers and module/runtime loading need an HTTP origin).

   ```bash
   # Python 3
   python -m http.server 4173
   ```

3. Open `http://localhost:4173` in a current desktop Chrome or Edge browser.
4. Select a local CSV or XLSX file, inspect the detected columns, choose a target and task, then run the benchmark.
5. Use the included sample CSV fixtures, or click **Generate sample XLSX** to create a local workbook fixture in the browser.

No account, backend, upload endpoint or database is used by this harness.

## Runtime pinned for this experiment

- Pyodide: `0.27.7`
- SheetJS CE: `0.18.5`
- Scientific packages requested from the pinned Pyodide distribution: NumPy, pandas, SciPy and scikit-learn.

The harness currently loads pinned static runtime assets from public CDNs. Those requests fetch application/runtime code, not the selected dataset. Before production adoption, review licenses, self-host assets where practical, pin integrity hashes, and run the complete network audit.

## What this POC exercises

- Pyodide boot inside a dedicated classic Web Worker.
- Local CSV parsing using pandas in the worker.
- Local XLSX parsing using SheetJS in the worker (first worksheet only in this POC), then DataFrame construction in Pyodide.
- Deterministic classification and regression pipelines with train/test separation.
- Numerical/categorical preprocessing inside scikit-learn pipelines.
- Progress messages, worker termination cancellation and reset.
- Basic parse, train and runtime timing.

## Important limitations

- This is not the NUMPA product and does not implement the guided workflow.
- The current POC reports holdout metrics for runtime/correctness checks; it does not implement final cross-validation ranking or top-three model selection.
- XLSX parsing is performed by SheetJS and the worksheet values are passed to Python as JSON. This deliberately exposes the serialization/memory-copy cost for measurement.
- A cancellation terminates the worker. A fresh worker must be created and the file reloaded afterward.
- No production dataset-size limit is established by this prototype.
- CDN access is required for the pinned runtime/library assets.
- The POC reads only the first worksheet in an XLSX workbook; worksheet selection is a product requirement for a later phase.
- The POC has not been declared privacy-audited or production-ready.

## Automated static checks

A GitHub Actions workflow checks JavaScript syntax and basic local-data/runtime policy invariants. These static checks do not replace real-browser ML correctness, performance or privacy testing.

## Validation checklist

- [ ] Pyodide initializes in a Web Worker.
- [ ] NumPy, pandas, SciPy and scikit-learn import successfully.
- [ ] CSV fixture loads and columns/types are returned.
- [ ] XLSX fixture loads and columns/types are returned.
- [ ] Classification metrics match a trusted local Python reference.
- [ ] Regression metrics match a trusted local Python reference.
- [ ] UI remains responsive during worker execution.
- [ ] Cancel terminates the active worker; reset clears visible state.
- [ ] Browser Network panel confirms no selected file bytes or row/cell values are transmitted.
- [ ] Storage inspection confirms no dataset, result or model persistence.
- [ ] Cold start, warm start, parse, train and memory measurements are recorded on reference devices.

## Next deliverable

Complete `reports/POC_RESULTS.md` with reproducible evidence, package versions, benchmark measurements, privacy findings, risks and a GO / CONDITIONAL GO / NO-GO recommendation. Stop for founder review before any Phase 2 product implementation.
