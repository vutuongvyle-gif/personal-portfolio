---
title: "From Notebooks to Production: Lessons from IEEE Road Surface Damage Detection"
date: "2025-09-20"
summary: "What building an A+ computer vision thesis and publishing at IEEE Toronto 2025 taught me about data quality, evaluation discipline, and real-world deployment."
tags: ["Computer Vision", "Machine Learning", "IEEE", "Production ML"]
---

During my Master of Applied Information Technology at Unitec Institute of Technology in Auckland, I spent over a year working on automated road surface damage detection. That research became the third A+ thesis in Unitec Computing history and was published at [IEEE Toronto 2025](https://ieeexplore.ieee.org/document/11126542).

Looking back, the hardest parts of the project had very little to do with picking a newer neural network backbone. The real lessons came from closing the gap between a clean training notebook and a model that holds up on messy road footage. Those same lessons now shape how I build demand forecasting pipelines and AI agent evaluations in enterprise production.

## Dataset Noise Matters More Than Model Tweaks

Road damage datasets look straightforward until you inspect the raw annotations frame by frame. Public benchmarks combine images collected from dashcams, smartphones, and survey vehicles across different countries. In practice, that introduces three persistent issues:

- **Inconsistent bounding boxes:** One annotator labels a cluster of alligator cracks as a single wide box, while another draws five overlapping boxes over the same patch.
- **Lighting and weather shifts:** Shadows from trees, wet asphalt reflections, and lens glare regularly mimic longitudinal cracks.
- **Severe class imbalance:** Potholes and severe structural failures are the defects road crews care about most, yet they appear far less often than minor surface wear.

Early on, tuning hyperparameters gave marginal gains of less than one percent. Auditing label noise, removing duplicate near-identical frames across train and validation splits, and balancing hard negative samples produced much larger and more repeatable improvements.

## Looking Beyond Headline mAP

In computer vision papers, mean Average Precision (mAP) is the default scoreboard. In real road maintenance operations, a single aggregate mAP score hides failure modes that matter to field engineers.

A model can post a strong overall score by dominating easy, well-lit crack examples while missing small potholes at high vehicle speeds. To make the evaluation useful, I broke results down into error slices:

- Per-class recall at fixed operating thresholds, prioritizing high-cost defects like deep potholes.
- Performance across lighting conditions (bright sunlight, overcast, shadow transitions).
- False-positive rates on non-damage road features such as manhole covers, tar seams, and painted lane markings.

Viewing errors by slice made trade-offs explicit. Sometimes a slightly lower aggregate mAP with far fewer false alarms on lane paint is a much better operational model.

## Deployment Trade-Offs Start Early

A detector that runs well on a desktop GPU at high input resolution can miss latency budgets on edge or mobile survey hardware. Downscaling images speeds up inference, but hairline cracks disappear quickly when resolution drops too far.

Testing inference latency, memory footprint, and resolution sensitivity early in the experiment loop kept architecture choices realistic. Rather than chasing the heaviest ensemble for an extra half-point on a leaderboard, I focused on models that balanced small-object sensitivity with practical frame rates.

## Carrying Research Discipline into Enterprise Data & AI

Although my day-to-day work has moved from road imagery to Microsoft Fabric forecasting pipelines and multi-agent coding systems, the engineering habits are identical:

1. **Inspect raw inputs before tuning.** Whether training a 13-week demand forecast or debugging a Power BI coding agent, bad upstream data and ambiguous specs cause most failures.
2. **Evaluate by failure slice, not just one headline metric.** Aggregate accuracy hides edge cases in both SKU-level demand forecasting and LLM evaluation suites.
3. **Measure operational cost alongside quality.** Latency, compute capacity, and token usage are first-class constraints, not afterthoughts.

Publishing at [IEEE Toronto 2025](https://ieeexplore.ieee.org/document/11126542) reinforced a simple rule I still follow on every project: reliable production ML is built on clean data, honest slice-based evaluation, and clear engineering constraints.
