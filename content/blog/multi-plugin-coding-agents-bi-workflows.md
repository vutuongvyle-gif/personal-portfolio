---
title: "Building Multi-Plugin Coding Agents for Enterprise Data & BI Workflows"
date: "2026-10-15"
summary: "Practical patterns for turning Claude Code and OpenAI Codex plugins into repeatable Power BI PBIP and Microsoft Fabric engineering workflows."
tags: ["AI Agents", "Power BI", "Microsoft Fabric", "Engineering"]
---

Most teams start using coding agents as interactive chat assistants. An engineer pastes a SQL error, gets a fix, and moves on. That helps individual speed, but it breaks down quickly in enterprise data and BI teams where dozens of reports, semantic models, and pipelines must follow strict naming rules, security boundaries, and layout standards.

Over the past year, I have focused on turning Claude Code and OpenAI Codex into structured, multi-plugin engineering workflows for Power BI PBIP reports, Snowflake SQL, and Microsoft Fabric pipelines. The biggest shift was treating agent prompts less like ad-hoc instructions and more like versioned software components.

## Why BI and Data Work Needs Structured Plugins

Enterprise BI work is deceptive. On the surface, creating a Power BI report looks like a UI task. Under the hood, Power BI Project (PBIP) format turns reports and semantic models into structured JSON and TMDL files. Those files are verbose, schema-sensitive, and easy to corrupt if a model guesses property names.

When we tried running a single generalist prompt for report generation, the agent mixed up DAX filter context, invented visual properties, and ignored corporate theme tokens. Splitting capabilities into focused plugins solved this:

- A **schema and metadata plugin** that inspects Snowflake and Fabric tables through read-only MCP tools before writing a single line of DAX or SQL.
- A **PBIP scaffolding plugin** that owns approved page grids, typography tokens, and visual templates.
- A **validation plugin** that runs schema checks, DAX syntax verification, and naming linters before any commit is opened.

Each plugin stays small enough that an engineer can read and audit its rules in five minutes.

## Separating Deterministic Scaffolding from LLM Reasoning

A common mistake with coding agents is asking the LLM to generate every boilerplate byte from scratch. For PBIP report generation, visual coordinates, theme references, and folder layouts should be deterministic. The LLM should spend its context window on mapping business requirements to measures, selecting appropriate chart types, and writing clear metric descriptions.

We keep deterministic templates in version control and expose a small configuration interface that the agent populates:

```json
{
  "reportName": "branch_margin_overview",
  "semanticModel": "fabric_direct_lake_sales",
  "pageGrid": "executive_kpi_v2",
  "measures": [
    {
      "name": "Gross Margin %",
      "table": "FactSales",
      "expression": "DIVIDE([Gross Margin], [Net Sales])",
      "formatString": "0.0%"
    }
  ],
  "visuals": [
    { "slot": "kpi_row_1", "type": "card", "measure": "Gross Margin %" },
    { "slot": "main_left", "type": "clusteredBarChart", "axis": "DimBranch[Region]" }
  ]
}
```

A lightweight Python script compiles that specification into valid PBIP visual and TMDL files. If the JSON fails schema validation, the script returns an exact line error so the agent can self-correct without touching raw report JSON.

## Guardrails and Automated Evaluations

Prompt tweaks without regression tests drift fast. Whenever we update a plugin or switch models between Claude Code and Codex, we run a fixed evaluation suite of 20 real internal tickets: legacy SAP report migrations, new Fabric Lakehouse transforms, and natural-language SQL queries.

Each test case checks three things:

1. **Structural validity:** Does the PBIP build open cleanly and pass TMDL/JSON schema checks?
2. **Metric accuracy:** Do generated DAX measures and Snowflake queries match reference outputs on sample data?
3. **Policy compliance:** Are row-level security tables, naming conventions, and capacity limits respected?

## Practical Lessons

Three habits have saved us the most time in production:

- **Keep read-only metadata close to the agent.** Agents hallucinate far less when they can query actual column types and sample distinct values via MCP.
- **Fail fast on schema checks.** Giving an agent a deterministic validator is worth more than adding another page of prompt instructions.
- **Version plugins alongside code.** When BI conventions change, updating one shared plugin propagates the new standard across every engineer's local workflow immediately.

Good agent tooling in data engineering rarely looks flashy. When it works well, engineers spend less time clicking through formatting panels and repetitive migrations, and more time verifying business logic with stakeholders.
