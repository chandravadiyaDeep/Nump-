# NUMPA — UX and Explainability Standards

## 1. Experience goal

A first-time user with spreadsheet knowledge but no ML knowledge should understand what NUMPA found, what it recommends, what will change and what the model result means.

## 2. Workflow layout

Use a guided stepper with:
1. Upload
2. Validate
3. Explore
4. Clean
5. Features
6. Train
7. Predict
8. Evaluate
9. Compare

Each step has:
- purpose and plain-language introduction;
- progress/status;
- key findings;
- charts and accessible table alternatives;
- recommended next action;
- warnings and limitations;
- ability to revisit earlier stages.

## 3. Explanation template

For each finding show:
- **What we found:** concise factual observation.
- **Why it matters:** impact on analysis/model quality.
- **What you can do:** available action or decision.
- **What NUMPA will change:** exact columns/rows/values affected.
- **What to watch out for:** assumptions and limitations.

Never use a confidence percentage unless it has a defined statistical meaning.

## 4. Visualization principles

- Every chart answers a clear question.
- Show units, axes, category labels and sample size.
- Explain missing/dropped observations and chart sampling.
- Use consistent colours for classes and states.
- Provide table/text alternative and accessible contrast.
- Avoid 3D charts and decorative visualizations that obscure comparisons.
- Do not imply causation from correlation.
- Keep visualizations responsive and bounded for large cardinality.

## 5. Cleaning interaction

Show original vs proposed values, row impact, reason and reversible approval. Use safe defaults, but never apply destructive row deletion without explicit confirmation. Keep a visible operation history for the active session.

## 6. Model training interaction

Before training, summarize target, task, features, split strategy, candidate algorithms, estimated workload and limits. During training, show stage/model progress, elapsed time, cancellation and failures. Avoid false precision in ETA.

## 7. Model comparison experience

Show three candidate cards/table rows only when three valid candidates exist. Include:
- primary ranking metric and why it was chosen;
- accuracy/F1 or regression metrics as appropriate;
- CV variability where available;
- model complexity/training time;
- strengths and weaknesses;
- caveat that performance on future data may differ.

Recommendations must be evidence-based and conditional. Example: "Model A has the strongest macro F1 on this validation setup; Model B has similar performance and trains faster." Avoid "Model A is guaranteed best."

## 8. Language

Prefer:
- "Rows with missing values" over "NaN distribution";
- "The model correctly identified..." over "true positives" alone;
- "Features used to make the prediction" over "predictors";
- "The model's average error" over "loss" when explaining results.

Technical terms may appear with a short explanation and optional detail view.
