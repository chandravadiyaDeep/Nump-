/* NUMPA POC UI controller — all dataset processing is delegated to the worker. */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const state = { worker: null, ready: false, loaded: false, columns: [], fileName: "" };

  const setStatus = (id, message) => { $(id).textContent = message; };

  // Create a fresh worker after initialization or cancellation.
  function createWorker() {
    if (state.worker) state.worker.terminate();
    state.worker = new Worker("./worker.js");
    state.worker.onmessage = handleWorkerMessage;
    state.worker.onerror = (event) => {
      setStatus("runtimeStatus", "Worker error: " + event.message);
      $("cancelButton").disabled = true;
      $("trainButton").disabled = !state.loaded;
    };
    return state.worker;
  }

  function post(type, payload = {}, transfer = []) {
    if (!state.worker) createWorker();
    state.worker.postMessage({ type, ...payload }, transfer);
  }

  function handleWorkerMessage(event) {
    const message = event.data || {};
    if (message.type === "STATUS") {
      setStatus("runtimeStatus", message.message);
    } else if (message.type === "RUNTIME_READY") {
      state.ready = true;
      setStatus("runtimeStatus", "Ready — " + message.versions.join(" · ") + " | " + message.elapsedMs + " ms");
      $("initButton").disabled = false;
      $("fileInput").disabled = false;
    } else if (message.type === "RUNTIME_ERROR") {
      state.ready = false;
      setStatus("runtimeStatus", "Runtime failed: " + message.error);
      $("initButton").disabled = false;
    } else if (message.type === "DATASET_READY") {
      state.loaded = true;
      state.columns = message.columns;
      state.fileName = message.fileName;
      setStatus("fileStatus", message.fileName + " · " + message.rows + " rows · " + message.columns.length + " columns · " + message.elapsedMs + " ms");
      renderColumns(message);
      $("trainButton").disabled = false;
    } else if (message.type === "DATASET_ERROR") {
      state.loaded = false;
      setStatus("fileStatus", "Could not read file: " + message.error);
    } else if (message.type === "TRAIN_PROGRESS") {
      setStatus("trainStatus", message.message);
    } else if (message.type === "TRAIN_RESULT") {
      $("results").textContent = JSON.stringify(message.result, null, 2);
      setStatus("trainStatus", "Completed in " + message.elapsedMs + " ms");
      $("trainButton").disabled = false;
      $("cancelButton").disabled = true;
    } else if (message.type === "TRAIN_ERROR") {
      setStatus("trainStatus", "Training failed: " + message.error);
      $("trainButton").disabled = false;
      $("cancelButton").disabled = true;
    }
  }

  function renderColumns(message) {
    $("columnList").replaceChildren();
    message.columns.forEach((column) => {
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = column.name + " (" + column.dtype + ")";
      $("columnList").appendChild(pill);
    });

    const target = $("targetSelect");
    target.replaceChildren();
    message.columns.forEach((column) => {
      const option = document.createElement("option");
      option.value = column.name;
      option.textContent = column.name + " (" + column.dtype + ")";
      target.appendChild(option);
    });
    target.disabled = false;

    const table = document.createElement("table");
    const head = document.createElement("tr");
    message.columns.forEach((column) => {
      const th = document.createElement("th");
      th.textContent = column.name;
      head.appendChild(th);
    });
    table.appendChild(head);
    message.preview.forEach((row) => {
      const tr = document.createElement("tr");
      row.forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value === null ? "—" : String(value);
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });
    $("preview").replaceChildren(table);
  }

  $("initButton").addEventListener("click", () => {
    $("initButton").disabled = true;
    setStatus("runtimeStatus", "Starting worker and loading Pyodide packages…");
    createWorker();
    post("INIT");
  });

  $("fileInput").addEventListener("change", async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!/\.(csv|xlsx)$/i.test(file.name)) {
      setStatus("fileStatus", "Only CSV and XLSX are supported in this POC.");
      return;
    }
    if (!state.ready) {
      setStatus("fileStatus", "Initialize the runtime before loading a file.");
      return;
    }
    $("trainButton").disabled = true;
    setStatus("fileStatus", "Reading selected file locally…");
    try {
      // Transfer the file buffer to avoid retaining an unnecessary duplicate in the UI thread.
      const buffer = await file.arrayBuffer();
      post("LOAD_FILE", { fileName: file.name, buffer }, [buffer]);
    } catch (error) {
      setStatus("fileStatus", "File read failed: " + error.message);
    }
  });

  $("trainButton").addEventListener("click", () => {
    if (!state.loaded) return;
    $("trainButton").disabled = true;
    $("cancelButton").disabled = false;
    $("results").textContent = "Training…";
    setStatus("trainStatus", "Preparing pipeline…");
    post("TRAIN", { task: $("taskSelect").value, target: $("targetSelect").value });
  });

  $("cancelButton").addEventListener("click", () => {
    // Terminating the worker is the POC's cancellation mechanism for synchronous Python execution.
    if (state.worker) state.worker.terminate();
    state.worker = null;
    state.ready = false;
    state.loaded = false;
    $("trainButton").disabled = true;
    $("cancelButton").disabled = true;
    $("fileInput").value = "";
    $("columnList").replaceChildren();
    $("preview").replaceChildren();
    $("targetSelect").replaceChildren();
    $("targetSelect").disabled = true;
    setStatus("runtimeStatus", "Worker terminated. Reinitialize and reload the file to continue.");
    setStatus("fileStatus", "Dataset cleared after cancellation.");
    setStatus("trainStatus", "Cancelled by terminating the worker.");
    $("results").textContent = "No results — cancelled.";
    $("initButton").disabled = false;
  });

  $("resetButton").addEventListener("click", () => {
    if (state.worker) state.worker.terminate();
    state.worker = null;
    state.ready = false;
    state.loaded = false;
    state.columns = [];
    state.fileName = "";
    $("fileInput").value = "";
    $("columnList").replaceChildren();
    $("preview").replaceChildren();
    $("targetSelect").replaceChildren();
    $("targetSelect").disabled = true;
    $("trainButton").disabled = true;
    $("cancelButton").disabled = true;
    $("initButton").disabled = false;
    setStatus("runtimeStatus", "Runtime stopped. Workspace cleared.");
    setStatus("fileStatus", "No dataset loaded.");
    setStatus("trainStatus", "Waiting for a dataset.");
    $("results").textContent = "No results yet.";
  });

  $("generateXlsxButton").addEventListener("click", () => {
    // Generate an XLSX fixture in memory without uploading or persisting it.
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
    script.onload = () => {
      const rows = [
        ["hours_studied", "attendance", "practice_tests", "passed"],
        [2, 55, 1, "no"], [3, 60, 1, "no"], [4, 65, 2, "no"],
        [5, 72, 2, "yes"], [6, 75, 3, "yes"], [7, 80, 3, "yes"],
        [8, 88, 4, "yes"], [1, 45, 0, "no"], [9, 92, 5, "yes"],
        [3, 58, 1, "no"], [6, 78, 3, "yes"], [4, 68, 2, "no"]
      ];
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(rows), "Student outcomes");
      const bytes = XLSX.write(book, { bookType: "xlsx", type: "array" });
      const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "numpa-classification-sample.xlsx";
      anchor.click();
      URL.revokeObjectURL(url);
      script.remove();
    };
    script.onerror = () => setStatus("fileStatus", "Could not load the pinned XLSX fixture generator.");
    document.head.appendChild(script);
  });

  $("fileInput").disabled = true;
})();
