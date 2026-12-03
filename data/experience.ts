export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Data and AI Engineer",
    organization: "Fletcher Building (PlaceMakers)",
    location: "Auckland, NZ",
    period: "Jul 2026 - Present",
    highlights: [
      "Built multi-plugin enterprise agent systems (Claude Code & OpenAI Codex) to automate Power BI report creation, Snowflake/Fabric engineering workflows, and natural-language querying.",
      "Engineered Microsoft Fabric (Lakehouse, Warehouse, PySpark, Direct Lake) and Snowflake pipelines for legacy EDW retirement and automated executive AI narratives.",
    ],
  },
  {
    role: "Data and Insights Analyst",
    organization: "Fletcher Building (PlaceMakers)",
    location: "Auckland, NZ",
    period: "May 2025 - Jun 2026",
    highlights: [
      "Built Microsoft Fabric pipelines, Power Automate alerts, and an AI executive narrative POC alongside near real-time workbench reporting.",
    ],
  },
  {
    role: "Senior Product & Data Analyst",
    organization: "ELSA, Corp (ELSA Speak)",
    location: "New Zealand",
    period: "Mar 2022 - May 2025",
    highlights: [
      "Owned end-to-end A/B experimentation and evaluation reporting with PMs, UX Designers, and Engineers; built Customer Churn Signal, retention, and learning performance models alongside dbt/Airflow/Snowflake pipelines.",
    ],
  },
  {
    role: "Senior Data Analytics Engineer",
    organization: "PropertyGuru Group",
    location: "Ho Chi Minh City",
    period: "Oct 2020 - Aug 2022",
    highlights: [
      "Automated Airflow and BigQuery data pipelines and contributed to the ML recommendation system for propertyguru.com.sg.",
    ],
  },
  {
    role: "Data Engineer & Analyst",
    organization: "Trusting Social",
    location: "Ho Chi Minh City",
    period: "Jan 2020 - Oct 2020",
    highlights: [
      "Contributed to eKYC Computer Vision authentication and built ML credit-risk models that cut decision turnaround from weeks to minutes.",
    ],
  },
  {
    role: "Reporting & Analytics",
    organization: "AIA Vietnam",
    location: "Ho Chi Minh City",
    period: "2018 - 2019",
    highlights: [
      "Automated sales and Banca customer reporting in SQL, SSMS, and Power BI.",
    ],
  },
];
