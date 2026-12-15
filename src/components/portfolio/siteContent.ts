export const heroChips = [
  "Agentic AI",
  "LLM Orchestration",
  "RPA / RDA Automation",
  "RAG Pipelines",
  "LLMOps",
  "Enterprise ML",
];

export const resumeUrl = "/resume/Sambid_Pradhan_Resume.pdf";

export const proofPoints = [
  { value: "8+ years", label: "Building AI, ML, and data systems" },
  { value: "$5M+", label: "In annual recovery influenced by claims automation" },
  { value: "+15 pp", label: "Forecast accuracy rose from 50% to ~65% across 300 retail categories" },
  { value: "Production AI", label: "Shipped AI systems in regulated healthcare environments" },
];

export const capabilityPillars = [
  {
    title: "Architecture Leadership",
    text: "Led a 50-person data science team, providing technical direction, architecture guidance, and delivery oversight.",
  },
  {
    title: "Enterprise Modernization",
    text: "Modernized healthcare automation spanning 300+ VDIs, moving workflow execution to containerized workers on OpenShift.",
  },
  {
    title: "Team Development",
    text: "Mentored approximately 40 AI/ML trainees across two cohorts and helped 10+ engineers transition into project delivery roles.",
  },
  {
    title: "Systems at Scale",
    text: "Architected automation covering approximately 8,000 planograms, 432 planogram types, and 9,000 retail stores.",
  },
];

export const resumeHighlights = [
  "Led a 50-person data science team with responsibility for architecture guidance and delivery oversight.",
  "Modernized legacy UiPath infrastructure spanning 300+ VDIs with containerized workers on OpenShift.",
  "Mentored approximately 40 AI/ML trainees and enabled 10+ engineers to move into delivery roles.",
  "Designed enterprise AI platforms with durable orchestration, human approvals, observability, and production guardrails.",
];

export const timeline = [
  {
    period: "Aug 2024 - Present",
    role: "Architect - AI/ML & GenAI",
    company: "Nitor Infotech, an Ascendion Company",
  },
  {
    period: "Aug 2023 - Aug 2024",
    role: "Technical Lead - AI/ML",
    company: "Nitor Infotech, an Ascendion Company",
  },
  {
    period: "May 2021 - Aug 2023",
    role: "Senior Data Scientist - R&D",
    company: "Nitor Infotech, an Ascendion Company",
  },
  {
    period: "2017 - 2020 - 3 yrs",
    role: "Senior Data Analyst",
    company: "Discover Dollar Inc",
  },
  { period: "2022", role: "MBA in Business Analytics", company: "BITS Pilani" },
  { period: "2015", role: "B.E. in Aeronautical Engineering", company: "JNTU-H University" },
];

export const certifications = [
  { name: "Advanced Machine Learning Specialization", org: "Coursera / Stanford University" },
  { name: "Deep Learning Specialization", org: "deeplearning.ai" },
  { name: "AI Agents for Image & Video Generation", org: "Applied AI Certification" },
  { name: "Spec-Driven Development with Coding Agents", org: "AI Engineering Certification" },
  { name: "Azure AI Engineer Associate", org: "Microsoft - In Progress" },
];

export const values = [
  "AI should solve real problems, not just impress in demos. Every system I build starts with a business outcome and works backward.",
  "The best AI engineers are translators - bridging what's technically possible and what actually moves the needle.",
  "I want to be in the room with customers, shape the product from day one, and own what gets built - not just hand it off.",
  "Full observability, clean handoffs, and systems that are as easy to debug as they are powerful to run.",
  "Building something ground up - the product, the team, the vision - is what genuinely excites me.",
];

export const toolGroups = [
  {
    label: "GenAI & Agents",
    pills: ["LangGraph", "LangChain", "LangSmith", "LlamaIndex", "CrewAI", "GPT-4.1", "GPT-5.2", "Hugging Face"],
  },
  {
    label: "Orchestration & Observability",
    pills: ["Temporal", "n8n", "Dynatrace", "Pendo", "MLflow", "GitHub Actions", "CI/CD"],
  },
  {
    label: "ML / Deep Learning",
    pills: ["PyTorch", "TensorFlow", "Keras", "XGBoost", "CatBoost", "Scikit-learn", "YOLO v5", "AutoML"],
  },
  {
    label: "Cloud & Infrastructure",
    pills: ["GCP Vertex AI", "Azure ML", "Azure OpenAI", "Azure AI Search", "OpenShift", "AWS EC2", "Kubernetes"],
  },
  {
    label: "Data & APIs",
    pills: ["FastAPI", "PostgreSQL", "PySpark", "Apache Airflow", "Databricks", "Pandas", "NumPy"],
  },
  { label: "Languages", pills: ["Python", "R", "SQL", "Bash"] },
];

export type Project = {
  client: string;
  title: string;
  role: string;
  href?: string;
  accent: "navy" | "coral" | "blue" | "dark";
  description: string;
  tech: string[];
  impact: string;
};

export const clientProjects: Project[] = [
  {
    client: "Cigna Healthcare",
    title: "Da Vinci - Enterprise RPA Modernization & Agentic AI Platform",
    role: "Architect - AI/ML & GenAI",
    accent: "navy",
    description:
      "Modernized legacy UiPath infrastructure spanning 300+ VDIs by moving workflow execution to containerized workers on OpenShift. Architected a low-code agentic automation platform for enterprise browsers, Citrix desktops, and legacy mainframes, with Temporal-based state persistence, retries, failure recovery, and human approvals.",
    tech: ["LangGraph", "GPT-4.1", "GPT-5.2", "Temporal", "FastAPI", "PostgreSQL", "OpenShift", "LangSmith", "Dynatrace"],
    impact: "Modernized healthcare automation spanning 300+ VDIs with durable, human-reviewed workflow execution",
  },
  {
    client: "CVS",
    title: "CVBOM - Retail Planogram-to-BOM Automation",
    role: "Technical Lead - AI/ML",
    accent: "blue",
    description:
      "Architected an AI-powered automation pipeline for approximately 8,000 planograms, 432 planogram types, and 9,000 stores. Combined OCR, computer vision, and LLM extraction with product matching, business-rule validation, and human review, using Azure Durable Functions, Queue Storage, and AKS.",
    tech: ["Azure Kubernetes Service", "Azure Durable Functions", "Azure Queue Storage", "Azure Blob Storage", "SQL"],
    impact: "Scaled planogram-to-BOM automation across approximately 9,000 retail stores",
  },
  {
    client: "Provation Healthcare",
    title: "AI-Powered Patient Education Assistant",
    role: "Technical Lead - AI/ML",
    accent: "coral",
    description:
      "Designed a context-aware patient chatbot grounded in Provation's approved clinical content using in-scope learning - ensuring accuracy and compliance. LangGraph manages multi-turn conversational state while Pendo captures product usage metrics to continuously improve the patient experience.",
    tech: ["LangGraph", "Azure OpenAI", "LangChain", "Azure AI Search", "Container Apps", "Pendo", "Kubernetes"],
    impact: "Grounded patient guidance in approved clinical content and instrumented usage and drop-off with Pendo",
  },
  {
    client: "Albertsons Companies",
    title: "Demand Forecasting & Assortment Optimization",
    role: "Senior Data Scientist - R&D",
    accent: "blue",
    description:
      "Built deep learning and ensemble ML models for demand forecasting and category assortment planning across store locations for one of the largest US grocery retailers. Optuna hyperparameter optimization and time-based cross-validation ensured production-grade reliability.",
    tech: ["CatBoost", "Keras", "Azure ML Pipelines", "MLflow", "Optuna", "Azure Databricks"],
    impact: "Forecast accuracy rose from 50% to approximately 65% across 300 retail categories",
  },
  {
    client: "Discover Dollar - Retail",
    title: "Enterprise Claims Extraction Pipeline",
    role: "Senior Data Analyst",
    accent: "dark",
    description:
      "Architected an automated pipeline for revenue leakage detection and vendor claim generation - processing CSVs, Excel, and database extracts into standardised formats with full audit trails, error handling, and compliance logging.",
    tech: ["Python", "Advanced SQL", "Apache Airflow", "AWS", "Data Quality Frameworks"],
    impact: "Automated pipeline significantly reduced outstanding vendor payments and streamlined claims processing",
  },
];

export const hobbyProjects = [
  {
    thumb: "ht-teal",
    badge: "badge-live",
    badgeText: "In Progress",
    title: "Who Actually Said That? Testing AI Meeting Transcripts When People Talk Over Each Other",
    description:
      "An overlap-aware evaluation project testing how reliably AI meeting systems transcribe speech and attribute each line when multiple people talk at the same time.",
    tags: ["Speaker Diarization", "Overlapping Speech", "ASR", "Evaluation"],
  },
  {
    thumb: "ht-coming",
    badge: "badge-live",
    badgeText: "In Progress",
    title: "Guide on Evaluating & Tuning GPT-Live Conversations with Audio Understanding",
    description:
      "A practical guide to evaluating live voice conversations across audio understanding, response quality, latency, turn-taking, and the tuning decisions that improve the experience.",
    tags: ["GPT-Live", "Audio Understanding", "Voice AI", "Evaluation"],
  },
  {
    thumb: "ht-coming",
    badge: "badge-soon",
    badgeText: "Coming Soon",
    title: "AI Workflow Evaluator",
    description:
      "A lightweight evaluation bench for agentic workflows: golden tasks, regression checks, trace review, and release confidence before a workflow reaches production.",
    tags: ["Promptfoo", "LangSmith", "CI/CD", "Agents"],
  },
  {
    thumb: "ht-coming",
    badge: "badge-soon",
    badgeText: "Ideas Stage",
    title: "Open Collaboration",
    href: "mailto:sambid9988@gmail.com",
    description:
      "A standing invitation for sharp AI product ideas, architecture reviews, and prototype sprints where the problem is specific enough to build around.",
    tags: ["Architecture", "Prototype", "AI Products"],
  },
];
