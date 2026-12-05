# NUMPA — Dataset Support and Resource Limits

## 1. Initial support target

V1 is deliberately limited to small tabular datasets. The final numeric limits are **not yet approved** and must be set by benchmark, not guesswork.

Initial format candidates:
- CSV (.csv)
- Excel workbook (.xlsx), one user-selected worksheet at a time

Other formats remain unsupported until separately designed and tested. Do not inherit the old API's JSON, Parquet, Arrow or Feather support claims.

## 2. Proposed provisional benchmark envelope

Use the following only as a starting benchmark matrix, not as a public promise:
- file size: 1 MB, 5 MB, 10 MB, 25 MB test points;
- row counts: 1k, 5k, 10k, 25k, 50k;
- columns: 10, 25, 50, 100;
- classification classes: 2, 3–10, high-cardinality stress case;
- missingness: 0%, 5%, 20%, 50%;
- mixed-type and malformed-input fixtures;
- high-cardinality categorical and wide-table fixtures.

Public limits must be a conservative subset of the largest reliably supported combinations on the lowest supported reference device.

## 3. Why file bytes are not enough

Parsed data can occupy several times the original file size. XLSX decompression, Python/WASM heaps, pandas objects, preprocessing copies, train/test splits, cross-validation folds and fitted models all increase peak memory. A small compressed file can still be expensive to process.

Estimate row/column and parsed memory before model training. Reject or simplify workloads before they exhaust the tab.

## 4. Runtime budgets

Benchmark separately:
- cold runtime download/startup;
- warm runtime startup;
- parsing;
- validation/profiling;
- each cleaning action;
- EDA computation;
- one model fit;
- full candidate sweep;
- prediction/evaluation;
- peak memory.

Set stage-specific time budgets and cancellation behaviour. Show users when a model is skipped because of a resource budget.

## 5. Supported-browser baseline

Start with current desktop Chrome and Edge on a documented reference machine. Test Firefox and Safari before declaring support. Mobile training is not promised for V1; mobile can be limited to landing/help or disabled with an explanation until proven.

## 6. Dataset admission policy

Before loading/training, check:
- file bytes;
- rows and columns;
- selected worksheet dimensions;
- number of target classes;
- target missingness;
- class support per split/fold;
- cardinality;
- estimated expanded memory;
- algorithm-specific feasibility.

Allow users to reduce sample size only with explicit disclosure that metrics then describe a sample, not the complete dataset. Never silently sample for training.

## 7. Format acceptance checklist

A format is supported only after:
- parsing fixtures pass;
- encoding/type edge cases pass;
- malformed/hostile input tests pass;
- memory and runtime benchmarks pass;
- no network transmission is observed;
- export round-trip behaviour is documented;
- UI and privacy documentation match the implementation.

## 8. Release limits record

Before V1 launch, replace this section with approved numeric values for:
- maximum upload bytes;
- maximum rows and columns;
- maximum sheets/cells;
- supported data types;
- maximum classes;
- training time budget;
- maximum candidate models;
- minimum supported device/browser.
