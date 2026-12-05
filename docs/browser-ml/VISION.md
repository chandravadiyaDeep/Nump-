# NUMPA — Product Vision

## Vision

Make practical machine learning understandable and accessible to people who do not know programming, statistics or machine-learning engineering.

A user should be able to bring a small tabular dataset, understand what it contains, prepare it responsibly, train suitable models, make predictions and compare model quality without writing code or sending their dataset to a NUMPA server.

## Product promise

**Upload data. Understand it. Train models. Make predictions. — in your browser.**

NUMPA guides the user through one connected workflow and explains every important finding, transformation and model result in plain language.

## Target users

- Students learning data science and machine learning.
- Analysts and business users with spreadsheet data.
- Researchers exploring small tabular datasets.
- Beginners who need guided workflows rather than notebooks or code.

The initial product is not a replacement for production ML platforms, distributed training systems, notebooks, AutoML for massive datasets or specialist deep-learning environments.

## Non-negotiable principles

1. Browser-only data processing: selected dataset contents are read and processed on the user's device.
2. No NUMPA application backend or API.
3. No login, authentication, account or user profile.
4. No database and no server-side dataset/model/result persistence.
5. No dataset upload to NUMPA infrastructure, analytics, AI services or third-party processing services.
6. In-memory session lifecycle by default; clear all working data on reset and release resources when the session ends.
7. Transparent processing: show what was changed, why, and how to undo or revisit it.
8. Explainable outputs for non-technical users.
9. Explicit dataset, memory, runtime and algorithm limits.
10. Reproducible experiments: fixed split/seed, documented metric definitions and recorded configuration during the active session.
11. No data leakage: all learned transformations and feature selection are fitted only on training folds.
12. Honest claims: a validation metric is an estimate, not a guarantee of real-world performance.

## Core user outcome

A person can finish a guided session with:
- a clear understanding of dataset structure and quality;
- an auditable cleaned/prepared dataset;
- visual exploration and feature insights;
- a trained set of candidate models;
- predictions for held-out and new records;
- a correctly evaluated top-three comparison;
- plain-language suggestions and downloadable artifacts.

## Product boundaries

### In scope for V1
- Small tabular datasets.
- CSV and XLSX as initial upload formats, subject to validation and browser benchmarks.
- Classification and regression, subject to model-engine feasibility tests.
- Guided validation, EDA, cleaning, preprocessing, feature selection, model training, prediction, evaluation and comparison.
- Interactive charts and explanations at every stage.
- Local downloads explicitly initiated by the user.

### Out of scope for V1
- Separate backend, API server, database, accounts or authentication.
- Server-side storage, server-side training or cloud execution.
- Large-scale, distributed or GPU-cluster training.
- Image, audio, video, raw-text and WebDataset workflows.
- Production model hosting, deployment endpoints, scheduled retraining or collaboration.
- Automatic claims that the best validation model will be best in production.
- Generative AI that receives dataset contents.

## Success definition

A V1 release is successful when a supported user can complete the entire workflow on a documented reference device, without a dataset leaving the browser, with deterministic tests for data handling and ML correctness, understandable explanations, and no misleading model ranking.

## Product quality bar

Correctness and trust outrank the number of algorithms. A smaller set of well-tested models and reliable explanations is better than a broad but misleading AutoML menu.
