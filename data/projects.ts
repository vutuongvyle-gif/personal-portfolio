export type ProjectCategory =
  | "AI Agents"
  | "Data Platforms"
  | "Machine Learning"
  | "Open Source";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "AI Agents",
  "Data Platforms",
  "Machine Learning",
  "Open Source",
] as const;

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  githubUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "coding-agents-power-bi",
    title: "Coding Agents for Power BI Report Auto-Build",
    category: "AI Agents",
    summary:
      "Multi-plugin coding agent workflow (Claude Code & OpenAI Codex) that automates Power BI PBIP report generation and standardized layout/DAX scaffolding.",
    tags: ["Claude Code", "OpenAI Codex", "Power BI PBIP", "DAX", "AI Agents"],
  },
  {
    id: "data-engineering-ai-agents",
    title: "Data Engineering with AI Agents",
    category: "AI Agents",
    summary:
      "Agentic workflows and MCP integrations assisting with Snowflake and Microsoft Fabric pipeline development, testing, and natural-language querying.",
    tags: ["MCP", "Snowflake", "Microsoft Fabric", "AI Agents", "SQL"],
  },
  {
    id: "fabric-ops",
    title: "Fabric Ops",
    category: "Data Platforms",
    summary:
      "Operational automation, capacity-aware scheduling, token/cost monitoring, and Power Automate alerting across Microsoft Fabric Lakehouse and Warehouse workloads.",
    tags: ["Microsoft Fabric", "PySpark", "Power Automate", "Lakehouse", "FinOps"],
  },
  {
    id: "sap-legacy-bi-migration",
    title: "SAP & Legacy BI Report Migration",
    category: "Data Platforms",
    summary:
      "Structured migration and automation workflows moving legacy SAP/BusinessObjects and EDW reports into modern Microsoft Fabric Direct Lake and Power BI models.",
    tags: ["Microsoft Fabric", "Direct Lake", "Power BI", "SAP", "Data Migration"],
  },
  {
    id: "better-buying-suppliers",
    title: "Better Buying from Suppliers",
    category: "Machine Learning",
    summary:
      "End-to-end 13-week demand forecasting (HistGradientBoosting with Poisson loss, Optuna, MLflow), drift monitoring, and K-means product tiering in Microsoft Fabric to optimize supplier cost breaks.",
    tags: ["Scikit-learn", "Optuna", "MLflow", "Microsoft Fabric", "Forecasting"],
  },
  {
    id: "customer-retention-elsa",
    title: "Customer Retention & Learning Performance Modeling (ELSA Speak)",
    category: "Machine Learning",
    summary:
      "Retention modeling, onboarding funnel analysis, and end-to-end A/B experimentation supporting product feature launches.",
    tags: ["A/B Testing", "Python", "Snowflake", "dbt", "Retention"],
  },
  {
    id: "customer-churn-signals-elsa",
    title: "Customer Churn Signals (ELSA Speak)",
    category: "Machine Learning",
    summary:
      "Predictive churn-signal modeling to identify at-risk learners early and guide retention interventions.",
    tags: ["Churn Modeling", "Python", "Airflow", "Snowflake", "ML"],
  },
  {
    id: "property-recommendation-models",
    title: "Property Recommendation Models (PropertyGuru)",
    category: "Machine Learning",
    summary:
      "Machine learning recommendation system for propertyguru.com.sg supported by Airflow, BigQuery, and LookML.",
    tags: ["Recommendations", "Airflow", "BigQuery", "LookML", "Python"],
  },
  {
    id: "docu-guard-extractor",
    title: "Docu-Guard Extractor",
    category: "Open Source",
    summary:
      "Python CLI and streaming document extraction utility with latency and token telemetry benchmarking.",
    tags: ["Python", "CLI", "LLM Telemetry", "Streaming", "Open Source"],
    githubUrl: "https://github.com/vutuongvyle-gif/docu-guard-extractor",
  },
];
