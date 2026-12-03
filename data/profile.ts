export interface SocialLink {
  name: "GitHub" | "LinkedIn";
  url: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
  link?: { label: string; url: string };
}

export interface Profile {
  name: string;
  initials: string;
  avatarPath: string;
  role: string;
  organization: string;
  location: string;
  socials: SocialLink[];
  about: string;
  interests: string[];
  education: EducationItem[];
  certifications: string[];
}

export const profile: Profile = {
  name: "Serena Le",
  initials: "SL",
  avatarPath: "/avatar.jpg",
  role: "Data & AI Engineer",
  organization: "Fletcher Building (PlaceMakers)",
  location: "Auckland, New Zealand",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/vutuongvyle-gif",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/serena-vy-le",
    },
  ],
  about:
    "Data & AI Engineer with 7+ years of experience across cloud data platforms, applied machine learning, and product analytics in Vietnam, Singapore, the US, and New Zealand. I focus on turning models and AI agent workflows into reliable production systems. At Fletcher Building (PlaceMakers), I build internal AI platform tooling on Microsoft Fabric and Snowflake, including multi-plugin coding agents, automated Power BI and data engineering workflows, and natural-language querying pipelines. Previously, I worked on end-to-end A/B experimentation, churn and retention modeling at ELSA Speak, and ML recommendation systems at PropertyGuru.",
  interests: [
    "AI Platforms & Multi-Agent Systems",
    "Production RAG & Automated Evaluations",
    "Applied Machine Learning & Forecasting",
    "Cloud Data Engineering (Microsoft Fabric & Snowflake)",
    "Product Analytics & Experimentation",
  ],
  education: [
    {
      degree: "Master of Applied Information Technology (Computer Vision)",
      institution: "Unitec Institute of Technology, Auckland",
      period: "2023 - 2025",
      details: "Third A+ thesis in Unitec Computing history.",
      link: {
        label: "IEEE Toronto 2025 publication",
        url: "https://ieeexplore.ieee.org/document/11126542",
      },
    },
    {
      degree: "Certificate Program in Agentic AI",
      institution: "Johns Hopkins University, Whiting School of Engineering",
      period: "Nov 2026 (130 hours)",
    },
  ],
  certifications: [
    "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
  ],
};
