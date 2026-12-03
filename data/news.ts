export interface NewsItem {
  date: string;
  tag: string;
  summary: string;
  link?: { label: string; url: string };
}

export const newsItems: NewsItem[] = [
  {
    date: "Nov 2026",
    tag: "Education",
    summary:
      "Completed the 130-hour Certificate Program in Agentic AI from Johns Hopkins University, Whiting School of Engineering, focused on multi-agent architectures, tool use, and production evaluations.",
  },
  {
    date: "Jul 2026",
    tag: "Engineering",
    summary:
      "Started a new role as Data & AI Engineer at Fletcher Building (PlaceMakers), building internal multi-plugin coding agents for Power BI PBIP generation, Snowflake, and Microsoft Fabric workflows.",
  },
  {
    date: "Aug 2025",
    tag: "Publication",
    summary:
      "Presented my computer vision research on road surface damage detection at IEEE Toronto 2025, following the third A+ computing thesis in Unitec history.",
    link: {
      label: "Read on IEEE Xplore",
      url: "https://ieeexplore.ieee.org/document/11126542",
    },
  },
];
