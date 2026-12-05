# NUMPA — Research References and Technical Due Diligence

This is a primary-source-first research register. Verify exact versions, browser support, licensing and package compatibility during Phase 1; do not treat a reference as proof that our implementation works.

## Browser Python and scientific computing

- Pyodide documentation: https://pyodide.org/en/stable/
- Pyodide package/about overview: https://pyodide.org/en/stable/project/about.html
- Pyodide GitHub: https://github.com/pyodide/pyodide

Research questions:
- Exact stable release and package versions for NumPy, pandas, SciPy and scikit-learn.
- Package load size and cold-start time.
- Worker initialization, memory behaviour and cancellation.
- Whether required estimators and preprocessing components work under the selected release.
- Offline/self-hosting and licensing obligations.

## CSV parsing

- Papa Parse documentation: https://www.papaparse.com/docs
- Papa Parse FAQ: https://www.papaparse.com/faq

Research questions:
- Worker and chunk parsing behaviour.
- Header validation, malformed rows and encoding.
- Streaming strategy under memory limits.
- Safe CSV export and formula injection mitigation.

## Excel parsing

- SheetJS parse options: https://docs.sheetjs.com/docs/api/parse-options/
- SheetJS API: https://docs.sheetjs.com/docs/api/

Research questions:
- Browser file input via ArrayBuffer/Uint8Array and XLSX.read.
- Worksheet selection, date serials, formulas, merged cells and malformed workbook behaviour.
- Community Edition vs other editions, license and distribution terms.
- Memory and decompression limits.

## Browser inference and WebAssembly

- ONNX Runtime Web: https://onnxruntime.ai/docs/get-started/with-javascript/web.html

Research questions:
- Is ONNX Runtime Web useful for future inference/export only, or does it solve any V1 training needs?
- Browser execution provider compatibility across Chrome, Edge, Firefox and Safari.
- CPU/WASM fallback and WebGPU availability.

## Browser platform

- Web Workers: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API
- File API: https://developer.mozilla.org/en-US/docs/Web/API/File
- WebAssembly: https://developer.mozilla.org/en-US/docs/WebAssembly

Research questions:
- Worker memory lifecycle and transferable objects.
- Browser memory ceilings and tab termination behaviour.
- Static hosting headers, CSP, WASM MIME and worker asset paths.

## Research method

1. Prefer official documentation and release notes.
2. Record retrieval date, version, license and exact tested behaviour.
3. Build small reproducible benchmarks rather than relying on marketing claims.
4. Track unresolved questions in DECISIONS.md.
5. Update this file when dependencies or browser support change.
