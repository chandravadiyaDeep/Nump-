# NUMPA — Privacy, Security and Data Lifecycle

## 1. Privacy promise

NUMPA is designed so that the contents of a user's selected dataset, derived rows, predictions and fitted models are processed locally in the user's browser and are not transmitted to NUMPA servers or third-party processing services.

Do not publish absolute claims such as "nothing ever leaves your device" until network, hosting, runtime and browser behaviour have been audited. The app itself must not transmit dataset contents.

## 2. Data lifecycle

1. User selects a local file.
2. Browser File API provides bytes to the application.
3. Parsing and computation occur in memory and the dedicated worker.
4. Derived datasets, model objects, metrics and predictions remain in memory.
5. User may explicitly download an artifact to their own device.
6. Reset clears in-memory references, terminates the worker and revokes object URLs where applicable.
7. Refresh/close ends the session; NUMPA does not restore prior data.

## 3. Prohibited persistence and transmission

Do not use for user dataset content, derived rows, model artifacts or predictions:
- NUMPA backend/API or upload endpoints;
- databases or cloud object storage;
- localStorage, sessionStorage or IndexedDB;
- cookies or URL/query/hash encoding;
- analytics, telemetry, session replay, crash reporting or logging;
- AI/LLM services or external model inference APIs;
- third-party file conversion or chart services.

Static application/runtime assets may be downloaded from the configured hosting origin. Prefer self-hosted, pinned runtime assets. Document ordinary hosting access logs and third-party infrastructure metadata separately from dataset processing.

## 4. Network audit requirements

Automated browser tests must intercept requests and fail if:
- selected file bytes or row values appear in request bodies, URLs or headers;
- column names, predictions or model outputs are sent to unapproved endpoints;
- a third-party analytics/session replay script is loaded;
- a hidden persistence or upload request occurs.

Manual release audit must inspect DevTools Network, Application storage, service workers, cookies, cache and browser memory lifecycle. Include test datasets with unique canary strings and confirm those strings never appear in outbound requests.

## 5. File/parser threat model

Treat every upload as untrusted:
- enforce byte, row, column, sheet, cell and parse-time limits;
- inspect actual content and parser errors, not only extension/MIME;
- reject encrypted, malformed or unsupported workbooks clearly;
- never execute spreadsheet macros, formulas or embedded scripts;
- do not fetch external links or workbook-linked resources;
- defend against pathological inputs and parser resource exhaustion;
- sanitize filenames and all displayed cell content;
- render cell text as text, never trusted HTML;
- protect against formula injection when exporting CSV/XLSX by escaping dangerous leading characters as appropriate and documenting the transformation.

## 6. Browser and UI security

- Use a restrictive Content Security Policy where compatible with runtime workers/WASM.
- Pin dependencies and review supply-chain risks.
- Avoid dynamic code evaluation and arbitrary package loading.
- Validate worker message schemas and payload sizes.
- Do not place sensitive data in error messages or console logs.
- Keep all output escaped and use safe download names.
- Use HTTPS for static hosting.

## 7. Limits and failure

Browser processing is not risk-free: a tab can crash, memory can be exhausted, a malicious file can exploit a parser, and the browser may swap memory. Limits, safe parsing, worker isolation and clear warnings are mandatory.

## 8. User-facing disclosure

Before first upload, state:
- files are processed locally in this browser;
- NUMPA does not upload dataset contents to its servers;
- the session is temporary and not saved;
- results disappear on refresh/close unless downloaded;
- browser/device performance and size limits apply;
- downloading an output writes a file to the user's device.

## 9. Release gate

No privacy claim may ship until network canary tests, storage inspection, dependency review, parser abuse tests and manual browser audits pass.
