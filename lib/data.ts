export const personal = {
  name: "Vinoth Venkatesan",
  title: "Data Engineer",
  tagline:
    "I build the data pipelines, cloud infrastructure, and transformation layers that power reliable, scalable analytics.",
  welcome: "Welcome!",
  email: "vinothmail20@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/vinothv-cloud",
    linkedin: "https://www.linkedin.com/in/vinoth-venkatesan-data-engineer/",
  },
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "awards", label: "Awards" },
  { id: "experience", label: "Experience" },
];

export const aboutParagraphs: string[] = [
  "I'm a Data Engineer with expertise in Databricks, Snowflake, ETL/ELT pipelines, and cloud data platforms. I have delivered data engineering solutions for global clients, working on pipeline automation, data modelling, and stored procedures at scale.",
  "I hold a Master of Computer Applications from the University of Madras and a Bachelor of Science from Sathyabama Institute of Science & Technology, Chennai.",
  "I also explore Generative AI as a personal interest — experimenting with LLMs, LangChain, RAG, LangGraph, Hugging Face, and major GenAI APIs (OpenAI, Gemini, Claude, etc.).",
];

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  detail?: string;
}

export const education: EducationItem[] = [
  {
    institution: "University of Madras",
    location: "Chennai",
    degree: "Master of Computer Applications (MCA)",
  },
  {
    institution: "Sathyabama Institute of Science & Technology",
    location: "Chennai",
    degree: "Bachelor of Science (BS)",
    detail: "Computer Technology",
  },
];

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export const certifications: CertificationItem[] = [
  {
    name: "SnowPro Advanced: Architect Certification",
    issuer: "Snowflake",
    date: "Feb 2026",
  },
  {
    name: "Microsoft Certified: Fabric Data Engineer Associate",
    issuer: "Microsoft",
    date: "Dec 2025",
  },
  {
    name: "SnowPro Core Certification",
    issuer: "Snowflake",
    date: "Mar 2025",
  },
  {
    name: "Fivetran Technical Certification",
    issuer: "Fivetran",
    date: "Aug 2023",
  },
  {
    name: "Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft",
    date: "Sep 2022",
  },
  {
    name: "Oracle Database 11g: SQL Fundamentals (1Z0-051)",
    issuer: "Oracle",
    date: "Aug 2016",
  },
  {
    name: "Oracle PL/SQL Developer Certified Associate (1Z0-144)",
    issuer: "Oracle",
    date: "Sep 2016",
  },
];

export interface AwardItem {
  name: string;
  issuer: string;
  date: string;
  detail?: string;
}

export const awards: AwardItem[] = [
  {
    name: "SPOT Award",
    issuer: "LatentView",
    date: "Mar 2023",
    detail: "Associated with Affirm",
  },
  {
    name: "R&R Award",
    issuer: "LatentView",
    date: "Jun 2022",
    detail: "Associated with Affirm",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Data Engineer",
    company: "The Home Depot",
    period: "Mar 2024 — Present",
    bullets: [
      "Architected Snowflake star-schema and event models powering AI-driven analytics across 600+ branches, enabling smarter operational decisions at scale.",
      "Built a hierarchical compliance rule engine (Matillion + Snowflake) validating 5M+ eCommerce products/day, contributing to $1M+ in digital revenue.",
      "Delivered a real-time Route Planner using Snowflake delta detection, syncing only modified orders and streamlining logistics operations.",
      "Built a Snowflake-native observability framework (freshness, volume, schema drift) catching anomalies before nightly ELT runs and boosting data trust.",
      "Launched a Streamlit + Cortex AI cost-monitoring app with 2-sigma anomaly detection and object-level credit attribution — driving proactive cost savings.",
    ],
  },
  {
    role: "Data Engineer",
    company: "NerdWallet",
    period: "Sep 2023 — Feb 2024",
    bullets: [
      "Cut Snowflake compute spend by $15K/month via warehouse right-sizing, workload isolation, and auto-suspend tuning; mentored team to scale practices org-wide.",
      "Re-architected legacy ETL with Airflow, reducing batch runtime by 80% (8 hrs → 45 min) for faster business insights.",
      "Tuned Airflow tasks to leverage Spot Instances, saving an additional $2K/month in compute.",
    ],
  },
  {
    role: "Data Engineer",
    company: "Affirm",
    period: "Jul 2021 — Aug 2023",
    bullets: [
      "Migrated 55+ LTV modeling pipelines to Snowflake dbt models for Marketing, Growth Analytics & Ops Analytics, enabling trusted attribution insights that drive marketing investment decisions.",
      "Built dbt models (staging → intermediate → mart) powering the data science team's MMM model, decomposing sales into baseline vs. marketing-driven impact to guide spend.",
      "Automated marketing reporting via Databricks–Snowflake–Google Sheets with scheduled refreshes, saving business teams 2–4 hours per cycle.",
      "Built a dedicated Snowflake consumption layer accelerating Tableau-to-Looker Studio migration and cutting dashboard development time.",
    ],
  },
  {
    role: "Hadoop Developer",
    company: "State Farm",
    period: "Apr 2020 — Jul 2021",
    bullets: [
      "Engineered Spark (Scala/Python) ETL jobs parsing multi-format event logs (JSON/CSV/text), accelerating downstream analytics.",
      "Integrated Kafka as the real-time ingestion layer for high-volume distributed event streams into Hadoop, with tuned topics, partitions, and replication for fault tolerance.",
      "Detected 25+ fraudulent activities via web-log keyword filtering; delivered warehouse solutions improving transaction system performance by 45–65%.",
    ],
  },
  {
    role: "Associate Consultant",
    company: "British Telecom",
    period: "Mar 2019 — Mar 2020",
    bullets: [
      "Improved SQL query performance by 70% via strategic indexing and removal of inefficient cursors/temp DB usage.",
      "Automated quarterly pricing pipelines (staging → dim → fact), eliminating manual effort and ensuring accuracy across all telecom products.",
    ],
  },
  {
    role: "Oracle Developer",
    company: "Humana",
    period: "May 2017 — Feb 2019",
    bullets: [
      "Tuned 80+ slow SQL queries in SSIS ETL packages using explain plans and Oracle hints, cutting runtime by 60%.",
      "Identified $1M+ in annual over/underpayments in medical claims through DataMart analysis support.",
    ],
  },
  {
    role: "Product Specialist",
    company: "IVY CPG",
    period: "Oct 2015 — May 2017",
    bullets: [
      "Built custom SSRS reports improving department workflow by 45%; resolved 30+ production tickets ensuring data accuracy.",
    ],
  },
];
