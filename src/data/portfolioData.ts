export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  featured: boolean;
  heroProject?: boolean;
  valueProposition: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  techStack: string[];
  architectureHighlights: string[];
  problem: string;
  whyItMatters: string;
  solution: string;
  systemArchitecture: string[];
  aiArchitecture: {
    title: string;
    description: string;
    components: string[];
  };
  keyDecisions: {
    decision: string;
    rationale: string;
  }[];
  challenges: {
    challenge: string;
    solution: string;
  }[];
  results: string[];
  futureImprovements: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: "Internship" | "Simulation" | "Leadership";
  location: string;
  description: string;
  highlights: string[];
  credentialUrl?: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
  isFlagship?: boolean;
  description: string;
  badge: string;
  credentialUrl?: string;
}

export const PERSONAL_INFO = {
  fullName: "Vardhan Kumar Reddy RamiReddy",
  shortName: "Vardhan Reddy",
  primaryRole: "AI & Software Engineer",
  secondaryPositioning: "B.Tech AI & Data Science (2027)",
  heroDescription:
    "I build practical AI agents, fraud detection pipelines, and full-stack web applications.",
  bio: "Final-year AI & Data Science undergraduate focused on turning LLM reasoning and machine learning models into reliable backend systems. I work across Python, FastAPI, TypeScript, and Next.js—combining deterministic code with targeted AI workflows.",
  email: "reddyvardhankumar.r@gmail.com",
  phone: "+91 6302876203",
  location: "Andhra Pradesh, India",
  github: "https://github.com/VardhanReddy024",
  linkedin: "https://linkedin.com/in/vardhankumarreddy",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://vardhanportflio.netlify.app",
};

export const PROJECTS: Project[] = [
  {
    id: "risklens-ai",
    slug: "risklens-ai",
    title: "RiskLens AI",
    subtitle: "Real-time payment fraud scoring and automated investigation",
    category: "FinTech / Fraud Detection",
    badge: "Flagship Project",
    featured: true,
    heroProject: true,
    valueProposition:
      "RiskLens AI splits fraud detection into two layers: a fast, deterministic Scikit-learn classifier for real-time scoring, and a Google Gemini investigation agent that compiles a readable audit summary when a payment needs review.",
    description:
      "RiskLens AI is a payment risk system that verifies Razorpay webhooks, deduplicates events in PostgreSQL, scores transactions using an 8-feature Scikit-learn classifier, and runs a Gemini investigation workflow on flagged payments.",
    githubUrl: "https://github.com/VardhanReddy024/RiskLensAI",
    liveUrl: "https://risklens-platform.vercel.app/",
    techStack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Google Gemini",
      "Razorpay API",
      "Scikit-learn",
      "Tailwind CSS",
    ],
    architectureHighlights: [
      "Verifies Razorpay payment.captured webhooks using HMAC-SHA256 (timingSafeEqual)",
      "Locks and deduplicates events in PostgreSQL so each transaction is recorded once",
      "Runs an 8-feature tabular ML model to score transactions (0–100) into ALLOW, REVIEW, or BLOCK",
      "Triggers Gemini on flagged transactions to explain the exact risk triggers for manual review",
      "Stores payment records, feature values, and audit summaries in PostgreSQL",
    ],
    problem:
      "Standard payment gateways only return a binary pass/fail flag. When a transaction looks suspicious, merchants don't know which signals triggered the risk score or whether they should hold settlement.",
    whyItMatters:
      "False positives block legitimate customer checkouts, while missed fraud causes chargeback losses. Payment systems need fast, consistent scoring paired with clear explanations when manual review is needed.",
    solution:
      "RiskLens AI splits fraud detection into two layers: a fast, deterministic Scikit-learn classifier for real-time scoring, and a Google Gemini investigation agent that compiles a readable audit summary when a payment needs review.",
    systemArchitecture: [
      "Webhook Ingestion: Verifies Razorpay payment.captured webhooks using HMAC-SHA256 (timingSafeEqual).",
      "Idempotent Ledger: Locks and deduplicates events in PostgreSQL so each transaction is recorded once.",
      "Normalization: Converts amounts from paise to INR and attaches merchant context.",
      "Risk Scoring: Runs an 8-feature tabular ML model to score transactions (0–100) into ALLOW, REVIEW, or BLOCK.",
      "Investigation Summary: Triggers Gemini on flagged transactions to explain the exact risk triggers for manual review.",
      "Persistence: Stores transaction state, scores, and audit notes in PostgreSQL.",
    ],
    aiArchitecture: {
      title: "Two-Layer ML Classifier + LLM Investigation",
      description:
        "Fast numerical scoring stays separate from text generation so API responses stay predictable while flagged payments still receive readable audit notes.",
      components: [
        "Tabular Model Features: Amount ratio, distance anomaly, device risk, new device flag, network reputation, merchant category risk, authentication risk, and payment rail irreversibility.",
        "Deterministic Risk Tiers: Maps the 0–100 model score directly into ALLOW, REVIEW, or BLOCK outcomes.",
        "Gemini Investigation Agent: Reads normalized transaction fields and top contributing features to summarize why a payment was flagged.",
      ],
    },
    keyDecisions: [
      {
        decision: "Separating ML Scoring from LLM Explanations",
        rationale:
          "Running an LLM inline on every payment adds latency and variance. Scikit-learn handles the fast score deterministically, and Gemini only runs when a transaction is flagged for review.",
      },
      {
        decision: "Server-Side HMAC-SHA256 Verification",
        rationale:
          "Checking raw request signatures with timingSafeEqual confirms webhooks actually came from Razorpay before touching database state.",
      },
      {
        decision: "Idempotent Event Claiming",
        rationale:
          "Payment providers retry webhook deliveries. Database constraints and atomic state locks ensure each payment ID enters the ledger once.",
      },
    ],
    challenges: [
      {
        challenge:
          "Preventing race conditions when Razorpay delivers concurrent duplicate webhook events.",
        solution:
          "Added unique constraints and atomic row locks on the payment ID before running scoring or ledger writes.",
      },
      {
        challenge:
          "Keeping Gemini investigation summaries accurate to the underlying model features.",
        solution:
          "Restricted the Gemini prompt context to verified feature values and thresholds produced by the Scikit-learn classifier.",
      },
    ],
    results: [
      "End-to-end payment risk workflow integrated with Razorpay Test Mode webhooks.",
      "Sub-second tabular scoring across 8 transaction features.",
      "Readable investigation summaries tied directly to the numeric risk triggers.",
    ],
    futureImprovements: [
      "Custom per-merchant velocity rules and IP allow/block lists.",
      "Shared device and UPI pattern matching across linked accounts.",
    ],
  },
  {
    id: "forensic-lens-ai",
    slug: "forensic-lens-ai",
    title: "Forensic Lens AI",
    subtitle: "Digital Investigation Agent",
    category: "AI Agents / Forensics",
    badge: "Investigation Agent",
    featured: true,
    valueProposition:
      "An investigation assistant that inspects digital evidence, selects analysis tools automatically, and maps connections across suspects, UPI IDs, bank accounts, and phone numbers.",
    description:
      "An investigation assistant that inspects digital evidence, selects analysis tools automatically, and maps connections across suspects, UPI IDs, bank accounts, and phone numbers.",
    githubUrl: "https://github.com/VardhanReddy024/forensic-lens-ai",
    liveUrl: "https://forensic-lens-ai-black.vercel.app/",
    techStack: [
      "TypeScript",
      "Next.js App Router",
      "Google Gemini Vision",
      "React Flow",
      "Recharts",
      "Scrypt Auth",
      "Tailwind CSS",
    ],
    architectureHighlights: [
      "Combines OCR, EXIF metadata extraction, Gemini Vision, and entity extraction in one workflow",
      "Logs every tool call and reasoning step so investigators can trace how conclusions were reached",
      "Interactive node graph (React Flow) visualizing links between entities",
      "Reconstructs chronological timelines across screenshots and documents",
      "Exports structured PDF case summaries with extracted evidence",
    ],
    problem:
      "Digital investigations involve scattered evidence—screenshots, bank PDFs, chat logs, and edited photos. Analysts spend hours manually reading files, copying phone numbers or UPI IDs, and piecing together timelines.",
    whyItMatters:
      "In high-volume fraud cases, manual review easily misses shared identifiers—like one UPI ID or edited image appearing across separate complaints.",
    solution:
      "Forensic Lens AI inspects uploaded files, chooses the right analysis tools (OCR, EXIF parsing, Gemini Vision, entity extraction), logs every step, and visualizes shared connections in an interactive React Flow graph.",
    systemArchitecture: [
      "Evidence Upload: Accepts images, PDFs, DOCX, TXT, ZIP archives, and video frames.",
      "Tool-Selection Loop: Inspects each artifact and logs each step (Thought -> Tool -> Observation).",
      "Analysis Tools: Local EXIF metadata parser, Gemini Vision inspection, and OCR text extraction.",
      "Entity Linking: Matches phone numbers, emails, bank accounts, UPI handles, vehicle numbers, and amounts across files.",
      "Graph View: Interactive React Flow canvas displaying connections between files, suspects, and accounts.",
      "Report Export: Generates formatted PDF summaries with timelines and extracted identifiers.",
    ],
    aiArchitecture: {
      title: "Tool-Calling Workflow with Logged Execution Steps",
      description:
        "Each uploaded file runs through targeted extraction tools first, then extracted entities are correlated across the case.",
      components: [
        "EXIF Metadata Check: Inspects camera make, software tags, timestamps, and GPS fields for signs of editing.",
        "Gemini Vision & OCR: Transcribes screenshots and classifies visual scenes.",
        "Entity Graph Linking: Connects shared phone numbers, UPI handles, and bank accounts across files.",
        "Case Q&A Assistant: Answers questions using only extracted case entities and verified file excerpts.",
      ],
    },
    keyDecisions: [
      {
        decision: "Showing Every Tool Call and Reasoning Step",
        rationale:
          "Investigators need to verify where a finding came from. Displaying the exact tool inputs and outputs avoids opaque answers.",
      },
      {
        decision: "React Flow for Entity Connections",
        rationale:
          "A node graph makes shared hubs—such as one bank account linked to multiple victims—immediately visible.",
      },
    ],
    challenges: [
      {
        challenge:
          "Reconciling inconsistent timestamps across screenshots, messaging apps, and EXIF headers.",
        solution:
          "Normalized dates into a common format while recording whether each timestamp came from file metadata or message text.",
      },
      {
        challenge:
          "Preventing unsupported claims when generating case summaries.",
        solution:
          "Grounded summary generation strictly on extracted entity records and verified artifact observations.",
      },
    ],
    results: [
      "Deployed live web application with sample investigation datasets.",
      "Extracts and links 10+ entity types across mixed document and image uploads.",
      "Exports structured PDF investigation summaries with timeline and entity tables.",
    ],
    futureImprovements: [
      "Local open-weight vision model support for offline environments.",
      "Audio and voice note transcription with speaker labels.",
    ],
  },
  {
    id: "codeatlas-ai",
    slug: "codeatlas-ai",
    title: "CodeAtlas AI",
    subtitle: "Multi-Agent Codebase Auditor",
    category: "Developer Tools / Multi-Agent",
    badge: "Multi-Agent",
    featured: true,
    valueProposition:
      "A code analysis platform where a coordinator agent delegates repository reviews across six specialized analyzers covering architecture, security issues, and code quality.",
    description:
      "A code analysis platform where a coordinator agent delegates repository reviews across six specialized analyzers covering architecture, security issues, and code quality.",
    githubUrl: "https://github.com/VardhanReddy024/code_atlas",
    techStack: [
      "FastAPI",
      "Python",
      "Next.js",
      "TypeScript",
      "MySQL",
      "Google Gemini",
      "JWT & Bcrypt",
      "Tailwind CSS",
    ],
    architectureHighlights: [
      "Coordinator workflow splitting repository audits into 6 focused sub-agents",
      "Async FastAPI backend backed by SQLAlchemy and MySQL",
      "JWT authentication with HTTP-only cookies and bcrypt password hashing",
      "Supports GitHub URLs, ZIP uploads, raw source files, and READMEs",
      "Breaks down quality scores across architecture, security, and maintainability",
    ],
    problem:
      "Reviewing an unfamiliar repository for security issues, outdated dependencies, and structural problems takes hours. Pasting snippets into a single chat window misses how files and dependencies connect.",
    whyItMatters:
      "Hidden secrets, vulnerable packages, and missing documentation slow down onboarding and let avoidable bugs ship.",
    solution:
      "CodeAtlas AI uses a coordinator agent to map a repository first, then delegates focused checks across six specialized analyzers covering dependencies, architecture, security, documentation, code quality, and onboarding guidance.",
    systemArchitecture: [
      "Frontend: Next.js dashboard for submitting repositories and viewing scored audit reports.",
      "API Service: Async FastAPI backend with HTTP-only cookie JWT sessions and bcrypt password hashing.",
      "Coordinator Agent: Parses repository structure, filters noisy build files, and dispatches analysis tasks.",
      "Six Specialized Analyzers: Focused passes for repository layout, dependencies, architecture, security issues, documentation, and mentorship notes.",
      "Database: MySQL with SQLAlchemy storing user accounts, projects, and saved audit runs.",
    ],
    aiArchitecture: {
      title: "Coordinator + Six Specialized Analyzers",
      description:
        "Splitting a code audit into six narrower passes avoids overloading one long prompt and keeps each section specific.",
      components: [
        "Coordinator Agent: Builds the file tree, prunes lockfiles and build directories, and dispatches sub-tasks.",
        "Dependency Analyzer: Reads manifests like package.json and requirements.txt for outdated or risky packages.",
        "Architecture Analyzer: Identifies project layout patterns, service boundaries, and data flows.",
        "Security Analyzer: Checks for hardcoded credentials, unsafe inputs, and common vulnerability patterns.",
        "Score Synthesizer: Combines analyzer outputs into a 0–100 quality score with prioritized fixes.",
      ],
    },
    keyDecisions: [
      {
        decision: "Focused Sub-Agents Instead of One Giant Prompt",
        rationale:
          "Feeding an entire codebase into a single prompt causes details in the middle to get missed. Separate domain passes produce clearer, repeatable feedback.",
      },
      {
        decision: "Async FastAPI + MySQL",
        rationale:
          "FastAPI handles concurrent LLM analysis calls cleanly while MySQL keeps project history and user data structured.",
      },
    ],
    challenges: [
      {
        challenge:
          "Fitting large repositories inside model context limits.",
        solution:
          "Added file filtering to prioritize entry points, routes, schemas, and config files while skipping build outputs and lockfiles.",
      },
      {
        challenge:
          "Keeping quality scores consistent across different languages and frameworks.",
        solution:
          "Defined a weighted scoring rubric covering security, maintainability, structure, and documentation.",
      },
    ],
    results: [
      "Full-stack application built with FastAPI, Next.js, and MySQL.",
      "Six coordinated analyzer passes generating structured audit reports.",
      "Quality breakdown with concrete remediation steps per category.",
    ],
    futureImprovements: [
      "GitHub Pull Request webhooks for automated diff reviews.",
      "Local code embeddings for searching across larger monorepos.",
    ],
  },
  {
    id: "neurogenai",
    slug: "neurogenai",
    title: "NeuroGenAI",
    subtitle: "Document Search & Q&A Workspace",
    category: "RAG / Document Search",
    badge: "RAG Workspace",
    featured: true,
    valueProposition:
      "A multi-model document workspace for uploading files, running semantic search, and getting cited answers from long PDFs.",
    description:
      "A multi-model document workspace for uploading files, running semantic search, and getting cited answers from long PDFs.",
    githubUrl: "https://github.com/VardhanReddy024/NeuroGenAI",
    liveUrl: "https://neurogenai.streamlit.app/",
    techStack: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "PyPDF",
      "Embeddings",
      "Vector Search",
      "Streamlit Cloud",
    ],
    architectureHighlights: [
      "Full retrieval pipeline handling PDF parsing, chunking, embeddings, and context retrieval",
      "Answers grounded with source citations from uploaded documents",
      "One-click summaries and key takeaways for dense reports",
      "Multi-turn chat history scoped to uploaded files",
      "Hosted live on Streamlit Cloud",
    ],
    problem:
      "Reading through long research papers, technical manuals, or financial reports to find specific facts is slow, and general chatbots invent details when they lack access to the source PDF.",
    whyItMatters:
      "When working with private or technical documents, answers are only useful if you can trace them back to the exact passage in the file.",
    solution:
      "NeuroGenAI parses uploaded PDFs, splits text into overlapping chunks, indexes embeddings for semantic search, and generates cited answers and quick summaries grounded in the retrieved passages.",
    systemArchitecture: [
      "Web Interface: Streamlit workspace for uploading PDFs, chatting over documents, and generating summaries.",
      "Text Extraction: PDF parsing and normalization with sliding-window chunking.",
      "Vector Retrieval: Embedding generation and similarity matching to fetch relevant sections.",
      "Grounded Prompting: Injects retrieved chunks with instructions to cite sources and state when an answer is missing.",
      "Response Generation: Gemini synthesis returning answers alongside source excerpts.",
    ],
    aiArchitecture: {
      title: "Retrieval-Augmented Generation Pipeline",
      description:
        "Fetches relevant passages from uploaded PDFs before generating answers so responses stay anchored to the source text.",
      components: [
        "Overlapping Chunking: Splits documents with overlap to avoid cutting sentences or definitions in half.",
        "Semantic Search: Matches user queries against indexed chunk embeddings.",
        "Source Citations: Attaches references to the retrieved sections in each answer.",
      ],
    },
    keyDecisions: [
      {
        decision: "Streamlit for Rapid Iteration and Hosting",
        rationale:
          "Keeping the Python PDF pipeline and UI in one codebase made it fast to test chunk sizes, retrieval settings, and deploy publicly.",
      },
      {
        decision: "Explicit Missing-Context Guardrails",
        rationale:
          "Prompts instruct the model to say when the uploaded PDF doesn't contain the answer rather than guessing from pretraining data.",
      },
    ],
    challenges: [
      {
        challenge:
          "Preserving reading order in multi-column PDF documents.",
        solution:
          "Configured stream-order text extraction and cleanup before chunking.",
      },
      {
        challenge:
          "Avoiding recomputing embeddings on every follow-up question.",
        solution:
          "Cached processed document chunks and embeddings in session state across turns.",
      },
    ],
    results: [
      "Live public app deployed at neurogenai.streamlit.app.",
      "Supports multi-page PDF upload, Q&A, and one-click document summaries.",
      "Cited responses linking back to retrieved source sections.",
    ],
    futureImprovements: [
      "Hybrid keyword (BM25) plus vector search with cross-encoder reranking.",
      "Table and chart extraction for financial and scientific PDFs.",
    ],
  },
  {
    id: "urban-heat-mitigation-dashboard",
    slug: "urban-heat-mitigation-dashboard",
    title: "Urban Heat Mitigation Dashboard",
    subtitle: "Geospatial Heat Island Analytics & Cooling Simulation",
    category: "Data Science / Geospatial",
    badge: "Data Science",
    featured: false,
    valueProposition:
      "Interactive environmental analytics dashboard modeling surface temperatures, tree canopy density, and cooling scenarios.",
    description:
      "An analytics dashboard evaluating Urban Heat Island patterns across city zones using temperature datasets, surface reflectivity, and regression modeling to estimate cooling from green cover.",
    githubUrl: "https://github.com/VardhanReddy024/urban-heat-mitigation-dashboard",
    techStack: [
      "TypeScript",
      "Python",
      "Pandas",
      "NumPy",
      "Data Analytics",
      "Geospatial Modeling",
      "Tailwind CSS",
    ],
    architectureHighlights: [
      "Spatial grid aggregation for surface temperature anomalies",
      "Multivariate regression estimating cooling impact from tree canopy",
      "Interactive scenario charts for comparing mitigation options",
    ],
    problem:
      "Dense urban zones trap heat and drive up cooling energy use, yet planners often lack simple tools to test how tree planting or reflective roofs affect local temperatures.",
    whyItMatters:
      "Targeted tree cover and high-albedo surfaces can lower neighborhood ambient temperatures by 2–5°C when placed in the hottest zones.",
    solution:
      "The dashboard combines spatial temperature records with land-cover metrics so users can simulate cooling gains from added canopy and reflective surfaces.",
    systemArchitecture: [
      "Data Processing: Cleans and aligns environmental and temperature readings across geographic grid cells.",
      "Regression Pipeline: Measures correlation between building density, albedo, canopy cover, and surface temperature.",
      "Dashboard UI: Interactive charts comparing baseline heat zones with simulated cooling scenarios.",
    ],
    aiArchitecture: {
      title: "Geospatial Regression Modeling",
      description:
        "Uses multivariate regression to identify which land-cover factors contribute most to localized heat retention.",
      components: [
        "Spatial Features: Surface albedo, vegetation index, and building footprint density.",
        "Scenario Simulator: Estimates temperature change from green roof and tree-cover adjustments.",
      ],
    },
    keyDecisions: [
      {
        decision: "Grid-Based Spatial Aggregation",
        rationale:
          "Aggregating uneven sensor readings into uniform spatial cells makes zone-to-zone comparisons consistent.",
      },
    ],
    challenges: [
      {
        challenge: "Aligning mismatched coordinates from different environmental datasets.",
        solution:
          "Normalized coordinates onto a standard grid prior to regression fitting.",
      },
    ],
    results: [
      "Interactive dashboard visualizing neighborhood temperature risk factors.",
      "Clear comparison charts for green infrastructure scenarios.",
    ],
    futureImprovements: [
      "Direct satellite thermal layer ingestion via Google Earth Engine.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "OpenCV",
      "Pandas",
      "NumPy",
      "Feature Engineering",
    ],
  },
  {
    title: "LLMs & Agent Workflows",
    skills: [
      "Google Gemini",
      "Tool Calling",
      "Multi-Agent Systems",
      "RAG Pipelines",
      "Embeddings & Vector Search",
      "Prompt Design",
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      "FastAPI",
      "Node.js",
      "Flask",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    title: "Frontend",
    skills: ["Next.js", "React", "Tailwind CSS", "React Flow", "HTML5 / CSS3"],
  },
  {
    title: "Cloud & Tooling",
    skills: ["Docker", "Google Cloud / Vertex AI", "Git & GitHub", "Vercel", "Render"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Top 100 Builders — AI Agent Builder Series (National Finale)",
    issuer: "HiDevs × Google for Developers × AI House",
    date: "2026",
    isFlagship: true,
    badge: "2026 Recognition",
    description:
      "Selected among the top 100 builders nationwide and invited to the National Finale for building end-to-end autonomous agent workflows.",
    credentialUrl: "https://github.com/VardhanReddy024",
  },
  {
    title: "Top 30 Teams Selection",
    issuer: "Siddharth College National Hackathon",
    date: "2025",
    badge: "Hackathon Finalist",
    description:
      "Built a working prototype under hackathon time constraints and placed among the Top 30 teams.",
    credentialUrl: "/certificates/hackaton.jpg",
  },
  {
    title: "IgniteX-1.0 Innovation Program",
    issuer: "Wadhwani Foundation",
    date: "2025",
    badge: "Innovation Program",
    description:
      "Completed 42 hours of training in product ideation, rapid prototyping, business modeling, and financial planning.",
    credentialUrl: "/certificates/wadwaniinternship.pdf",
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "2024",
    badge: "Certification",
    description:
      "Covered statistical analysis, data cleaning, and exploratory data visualization.",
    credentialUrl: "/certificates/vardhan-datascience-cert.pdf",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "AI & Data Science Intern",
    organization: "2 Months",
    period: "2 Months",
    type: "Internship",
    location: "India",
    description:
      "Built ML pipelines, ran exploratory data analysis, and trained predictive models on structured tabular datasets.",
    highlights: [
      "Trained and evaluated regression and classification models with Scikit-learn and Pandas.",
      "Handled missing values, outliers, and class imbalance during feature preprocessing.",
      "Wrote reusable Python scripts for automated data checks.",
    ],
    credentialUrl: "/certificates/datascienceintern.pdf",
  },
  {
    role: "Software Engineering Job Simulation",
    organization: "JPMorgan Chase & Co.",
    period: "Job Simulation",
    type: "Simulation",
    location: "Remote",
    description:
      "Worked through financial data feed integration, system architecture exercises, and unit testing.",
    highlights: [
      "Integrated live financial feed logic to compute stock price ratios.",
      "Wrote unit tests to verify calculation accuracy and edge cases.",
      "Practiced Git branch workflows and code review tasks.",
    ],
    credentialUrl: "/certificates/vardhanjpmorgan.pdf",
  },
  {
    role: "Technology Job Simulation",
    organization: "Deloitte",
    period: "Job Simulation",
    type: "Simulation",
    location: "Remote",
    description:
      "Completed consulting case tasks covering system architecture, cybersecurity reviews, and cloud migration planning.",
    highlights: [
      "Reviewed software security gaps and documented practical mitigations.",
      "Evaluated cloud infrastructure trade-offs for enterprise workloads.",
    ],
    credentialUrl: "/certificates/vardhandeloitte.pdf",
  },
  {
    role: "Data Visualisation & Analytics Simulation",
    organization: "Tata Group",
    period: "Job Simulation",
    type: "Simulation",
    location: "Remote",
    description:
      "Designed executive dashboards and translated business metrics into clear visual reports.",
    highlights: [
      "Built metric views highlighting revenue trends and operational bottlenecks.",
      "Prepared concise visual summaries for stakeholder decisions.",
    ],
    credentialUrl: "/certificates/vardhantata.pdf",
  },
  {
    role: "Core Team Member — Logistics & Outreach",
    organization: "CodeHub Student Developer Community",
    period: "Campus",
    type: "Leadership",
    location: "Campus",
    description:
      "Organized campus hackathons, coding workshops, and technical sessions for student developers.",
    highlights: [
      "Coordinated coding contests and peer workshops for 200+ students.",
      "Managed event logistics and outreach with mentors and speakers.",
    ],
  },
];

export const HOW_I_BUILD_AI = [
  {
    step: 1,
    name: "Problem Definition",
    desc: "Decide whether the task actually needs an LLM, a multi-step agent, or standard code and classical ML. Avoid calling LLMs where deterministic logic is faster and cheaper.",
    tag: "Scope",
  },
  {
    step: 2,
    name: "Input Cleanup & Schemas",
    desc: "Normalize payloads, validate types, and parse messy PDFs or images into clean fields before anything reaches a model.",
    tag: "Data",
  },
  {
    step: 3,
    name: "Model Selection",
    desc: "Pick the right tool for the latency budget—such as fast Scikit-learn classifiers for real-time scoring and Gemini for readable explanations.",
    tag: "Models",
  },
  {
    step: 4,
    name: "Retrieval & Grounding",
    desc: "Chunk documents with overlap, retrieve matching passages via embeddings, and require answers to cite the source excerpts.",
    tag: "RAG",
  },
  {
    step: 5,
    name: "Explicit Tool Use",
    desc: "Keep agent loops small and inspectable: log every tool call, input, and observation so failures are easy to debug.",
    tag: "Agents",
  },
  {
    step: 6,
    name: "Backend APIs & Auth",
    desc: "Wrap workflows in FastAPI or Node.js services with HMAC webhook checks, rate limits, and cookie-based JWT sessions.",
    tag: "Backend",
  },
  {
    step: 7,
    name: "Idempotent Storage",
    desc: "Use PostgreSQL or MySQL constraints and atomic locks so retried webhooks or concurrent requests never create duplicate records.",
    tag: "Database",
  },
  {
    step: 8,
    name: "Clear Interfaces",
    desc: "Build Next.js and React views that show entity graphs, risk signals, and decision steps instead of hiding everything behind a chat box.",
    tag: "Frontend",
  },
  {
    step: 9,
    name: "Deployment & Logs",
    desc: "Containerize with Docker and ship to Vercel or Render with structured error logging and latency checks.",
    tag: "Deploy",
  },
];
