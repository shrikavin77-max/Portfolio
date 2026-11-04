export const PERSONAL_INFO = {
  name: "SHRI KAVIN D K",
  title: "AI & Data Science Student",
  focus: "Intelligent Systems & Trustworthy AI",
  institution: "Sri Krishna College of Engineering and Technology (SKCET)",
  degree: "B.Tech — Artificial Intelligence and Data Science",
  batch: "2025–2029",
  cgpa: "8.40 / 10.0",
  location: "Coimbatore, Tamil Nadu",
  coordinates: "11.0168° N, 76.9558° E",
  email: "shri.dk.kavin@gmail.com",
  linkedin: "https://www.linkedin.com/in/shri-kavin-d-k-1a02343a4/",
  linkedinHandle: "shri-kavin-d-k-1a02343a4",
  github: "https://github.com/shrikavin77-max",
  githubHandle: "shrikavin77-max",
  headlineIntro: "HELLO, I'M",
  headlineName: "SHRI KAVIN D K",
  headlineRole: "AI & DATA SCIENCE STUDENT",
  supportingStatement: "Exploring intelligent systems. Building ideas into reality.",
  mission: "Exploring intelligent systems, trustworthy AI architectures, and practical engineering solutions.",
};

export const ABOUT_DATA = {
  narrative: [
    "I'm Shri Kavin D K, a B.Tech Artificial Intelligence and Data Science student at Sri Krishna College of Engineering and Technology.",
    "I'm interested in exploring Artificial Intelligence, Machine Learning, Data Science and modern software development.",
    "I enjoy learning emerging technologies and developing practical solutions through experimentation, collaboration and continuous improvement."
  ],
  pillars: [
    {
      title: "Trustworthy & Safety AI",
      description: "Developing defense-in-depth prompt firewalls, jailbreak mitigation heuristics, and verifiable guardrails for frontier LLMs."
    },
    {
      title: "Data Science & Predictive Modeling",
      description: "End-to-end data wrangling, exploratory statistical analysis, feature engineering, and high-confidence classification pipelines."
    },
    {
      title: "Deterministic Agent Architectures",
      description: "Building database agents with Abstract Syntax Tree (AST) query validation and strict transaction boundaries."
    },
    {
      title: "Applied Computer Vision",
      description: "Exploring non-invasive health screening modalities through specialized mucosal tissue segmentation and colorimetric analysis."
    }
  ]
};

export const FEATURED_PROJECTS = [
  {
    id: "promptshield",
    number: "01",
    title: "PromptShield AI",
    subtitle: "AI Privacy Firewall & Real-Time Prompt Safety Copilot",
    badge: "AI PRIVACY / FIREWALL",
    badgeColor: "blue",
    description: "A privacy-focused AI concept designed to identify sensitive information, assess prompt risks and support privacy-aware prompt handling before dispatching context to frontier LLM APIs.",
    longDescription: "PromptShield AI acts as an inline defensive gateway. It performs semantic vulnerability scanning, sensitive entity tokenization/masking, and jailbreak heuristic scoring. Users receive continuous telemetry on prompt risk metrics alongside automated compliance-ready PDF audit reports.",
    stack: ["Python", "Streamlit", "SQLite", "SQLAlchemy", "Groq API", "Plotly"],
    colorHex: "#2857F5",
    accentGlow: "rgba(40, 87, 245, 0.4)",
    metrics: [
      { label: "Architecture", value: "Client Guardrail Filter" },
      { label: "Detection Scope", value: "PII & Injection Heuristics" },
      { label: "Audit Engine", value: "SQLite / PDF Compliance" },
    ],
    features: [
      "Dynamic PII and credential entity masking with deterministic token mapping",
      "Real-time adversarial jailbreak risk scoring and injection detection heuristics",
      "Cryptographically indexed prompt audit history using SQLite and SQLAlchemy",
      "Automated enterprise-grade PDF compliance vulnerability reporting",
      "Interactive risk distribution analytics powered by Plotly"
    ],
    architecture: "Client Web UI (Streamlit) -> Defensive Pipeline (Regex + Groq Embedding Classifier) -> Masking Core -> SQLite Audit Store -> Export Engine",
    githubUrl: "https://github.com/shrikavin77-max/PromptShield-AI",
    repoStatus: "Public Repository",
    isAuthorRepo: true,
  },
  {
    id: "thermobloom",
    number: "02",
    title: "THERMO-BLOOM AI",
    subtitle: "Data-Center Waste-Heat & Microalgae Cultivation Twin",
    badge: "GREEN AI / THERMAL SIMULATION",
    badgeColor: "emerald",
    description: "AI decision-support platform connecting data-center waste heat recovery with microalgae cultivation. Engineered with the core safety principle: server cooling always takes priority over heat recovery.",
    longDescription: "Modern hyperscale compute produces gigawatts of low-grade thermal waste. THERMO-BLOOM AI models thermodynamic heat exchangers transferring server cooling jacket exhaust into photobioreactors, simulating biological growth kinetics and greenhouse gas sequestration in real time. Crucially, the platform enforces fail-safe thermal boundaries prioritizing compute server cooling integrity above all biological reclamation.",
    stack: ["Thermal Modeling", "Numerical Simulation", "Python", "NumPy", "Green AI"],
    colorHex: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.4)",
    metrics: [
      { label: "Safety Priority", value: "Server Cooling First" },
      { label: "Kinetic Model", value: "Microalgae Photobioreactor" },
      { label: "Simulation Mode", value: "Real-time Numerical Twin" },
    ],
    features: [
      "Thermodynamic fluid and heat dissipation differential equation models",
      "Strict fail-safe boundary guaranteeing server cooling always overrides heat recovery",
      "Monod photosynthetic kinetics simulating microalgae biomass doubling rates",
      "Water-risk screening and microalgae image monitoring telemetry",
      "Carbon credit offset calculator based on verified sequestration equations"
    ],
    architecture: "Thermal Source Model -> Fail-Safe Cooling Priority Gate -> Bioreactor Solver -> Growth Kinetics Engine -> Interactive Dashboard",
    githubUrl: "https://github.com/shrikavin77-max/Thermo_Bloom",
    repoStatus: "Public Repository",
    isAuthorRepo: true,
  },
  {
    id: "trustdb",
    number: "03",
    title: "TRUSTDB-AI",
    subtitle: "Trusted AI Database Assistant",
    badge: "DATABASE AGENT / ACADEMIC",
    badgeColor: "orange",
    description: "Trusted AI Database Assistant that validates database-derived answers before presenting them. Collaborative academic project with teammate Nikhil Sanjay.",
    longDescription: "Developed as a collaborative academic project with teammate Nikhil Sanjay, TRUSTDB-AI introduces a multi-stage verification layer that grounds generated SQL statements against the relational schema and validates read-only transaction parameters before query dispatch to eliminate hallucinations.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQL", "LLM Integration", "Pydantic"],
    colorHex: "#F47721",
    accentGlow: "rgba(244, 119, 33, 0.4)",
    metrics: [
      { label: "Validation Layer", value: "AST Schema Grounding" },
      { label: "Access Policy", value: "Strict Read-Only Guard" },
      { label: "Collaboration", value: "With Nikhil Sanjay" },
    ],
    features: [
      "Natural language inquiry translation to dialect-safe SQL syntax",
      "AST-based query parser enforcing read-only safety constraints",
      "Schema-grounding verification against live database catalogs",
      "FastAPI asynchronous backend with robust Pydantic data schemas",
      "Auditable execution timeline validating answers before presentation"
    ],
    architecture: "Natural Language Input -> LLM Semantic Parser -> AST Validator & Schema Cross-Check -> Sandboxed Execution -> Validated Response",
    githubUrl: "https://github.com/shrikavin77-max",
    repoStatus: "Collaborative Academic Project",
    isAuthorRepo: false,
    repoNote: "Collaborative academic project with teammate Nikhil Sanjay. Codebase and documentation available upon inquiry."
  },
  {
    id: "hemovision",
    number: "04",
    title: "HemoVision",
    subtitle: "Healthcare Computer Vision Screening",
    badge: "COMPUTER VISION / RESEARCH",
    badgeColor: "red",
    description: "Collaborative research project associated with Yadunath H exploring non-invasive palpebral conjunctiva computer vision health screening.",
    longDescription: "Conducted as an exploratory collaborative research project associated with Yadunath H, HemoVision addresses diagnostic accessibility bottlenecks. By leveraging specialized computer vision preprocessing and colorimetric segmentation on mucosal tissue photographs, the system investigates preliminary blood health indicator detection non-invasively.",
    stack: ["Python", "Computer Vision", "ML Classification", "OpenCV", "Scikit-Learn"],
    colorHex: "#E83232",
    accentGlow: "rgba(232, 50, 50, 0.4)",
    metrics: [
      { label: "Modality", value: "Palpebral Conjunctiva CV" },
      { label: "Color Analysis", value: "LAB/YCrCb Pallor Profile" },
      { label: "Collaboration", value: "With Yadunath H" },
    ],
    features: [
      "Region-of-Interest (ROI) segmentation for conjunctival tissue localization",
      "Color-space conversion (RGB to LAB/YCrCb) for vascular erythema profiling",
      "Erythrocyte and pallor index statistical feature extraction",
      "Supervised ML classification pipeline trained with clinical boundary checks",
      "Lightweight model footprint ideal for edge and rural tele-health kiosks"
    ],
    architecture: "Optical Capture -> Conjunctival Tissue Segmentation -> LAB Chrominance Normalization -> ML Feature Classifier -> Diagnostic Confidence Score",
    githubUrl: "https://github.com/shrikavin77-max",
    repoStatus: "Collaborative Research Project",
    isAuthorRepo: false,
    repoNote: "Collaborative research project associated with Yadunath H. Project overview and findings available upon inquiry."
  }
];

export const TECHNICAL_SKILLS = {
  programming: [
    { name: "Python", tier: "Primary Language", focus: "AI, Data Pipelines & Scripting" },
    { name: "C++", tier: "Core Systems", focus: "Data Structures & Algorithmic Problem Solving" },
    { name: "SQL", tier: "Data Querying", focus: "Relational Queries, Joins & Schema Design" },
    { name: "JavaScript / ES6+", tier: "Modern Web", focus: "Interactive Frontends & WebGL" },
  ],
  aiDataScience: [
    { name: "Trustworthy AI", tier: "Core Research", focus: "Defensive Architectures & Safety Guardrails" },
    { name: "Prompt Safety & Guardrails", tier: "Core Research", focus: "PII Masking & Injection Mitigation" },
    { name: "LLM Evaluation & Red Teaming", tier: "Applied Research", focus: "Adversarial Testing & Benchmarking" },
    { name: "Computer Vision", tier: "Applied AI", focus: "OpenCV, Segmentation & Feature Extraction" },
    { name: "Responsible AI Governance", tier: "Core Research", focus: "Transparency, Fairness & Compliance" },
    { name: "Machine Learning Foundations", tier: "Core Applied", focus: "Supervised Classification & Regression" },
  ],
  webDev: [
    { name: "FastAPI", tier: "Backend Framework", focus: "Asynchronous RESTful APIs & Pydantic" },
    { name: "Streamlit", tier: "Rapid UI", focus: "Interactive AI Application Prototypes" },
    { name: "React 19 & Tailwind CSS", tier: "Frontend Engineering", focus: "Component Architecture & Responsive UI" },
    { name: "Three.js & WebGL", tier: "Creative Web", focus: "3D Scrollytelling, Shaders & Canvas FX" },
    { name: "REST APIs & Data Schemas", tier: "API Design", focus: "JSON Schema Validation & Endpoint Contracts" },
  ],
  toolsPlatforms: [
    { name: "Git & GitHub", tier: "Version Control", focus: "Collaborative Workflows & Version Tracking" },
    { name: "SQLite & SQLAlchemy", tier: "Persistence", focus: "Relational ORM & Structured Query Execution" },
    { name: "Pandas & NumPy", tier: "Data Engineering", focus: "Vectorized Operations, Data Wrangling & Cleaning" },
    { name: "Matplotlib & Seaborn", tier: "Data Visualization", focus: "Exploratory & Statistical Visuals" },
    { name: "Plotly", tier: "Interactive Viz", focus: "Dynamic Dashboards & Telemetry Charts" },
    { name: "Docker & Linux", tier: "DevOps & OS", focus: "Containerization & Shell Environments" },
  ]
};

export const INTERNSHIPS = [
  {
    role: "Data Science Intern",
    company: "Thirenex",
    period: "Completed Internship",
    badge: "COMPLETED INTERNSHIP",
    badgeColor: "emerald",
    contributions: [
      "Engineered automated exploratory data analysis workflows and data preprocessing pipelines for enterprise datasets.",
      "Developed predictive feature extraction scripts and evaluated machine learning model validation protocols.",
      "Collaborated with engineering teams to optimize pipeline throughput and document model performance benchmarks."
    ]
  },
  {
    role: "Engineering Intern",
    company: "KRG Power Solar Limited",
    period: "Completed Internship",
    badge: "COMPLETED INTERNSHIP",
    badgeColor: "orange",
    contributions: [
      "Assisted in technical data collection, sensor data tracking, and performance monitoring routines for solar energy systems.",
      "Conducted statistical analysis on energy generation variance and contributed to operational telemetry documentation.",
      "Collaborated on evaluating digital monitoring tools to improve data reliability across energy logging systems."
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: "NPTEL Python for Data Science — Elite Credential",
    issuer: "IIT Madras / NPTEL (National Programme on Technology Enhanced Learning)",
    badge: "NPTEL ELITE CREDENTIAL",
    academicCredits: "2 University Academic Credits",
    description: "Awarded Elite credential in Python for Data Science covering vectorized computation, statistical data analysis with Pandas, and algorithmic data modeling.",
    color: "#F47721"
  }
];

export const ACHIEVEMENTS = [
  {
    id: "hackzen-26",
    title: "HackZen '26 — 2nd Runner-Up",
    event: "HackZen National Hackathon Sprint",
    role: "Team Member & AI Solution Contributor",
    date: "2026",
    badge: "2ND RUNNER-UP",
    isUpcoming: false,
    color: "#F47721",
    description: "Collaborated as a core team member contributing to AI solution architecture and defensive prompt engineering during an intensive 36-hour sprint. The team was awarded 2nd Runner-Up by the jury for architectural safety, execution speed, and defense against prompt vulnerabilities.",
    highlights: [
      { label: "36-Hour Sprint Execution", iconType: "zap", color: "text-[#F47721]" },
      { label: "Team Member & AI Solution", iconType: "users", color: "text-[#10B981]" },
      { label: "Defensive AI Architecture", iconType: "award", color: "text-[#2857F5]" }
    ]
  },
  {
    id: "hack-with-amypo",
    title: "Hack With AmyPo — Finalist",
    event: "Hack With AmyPo",
    recognition: "Finalist",
    status: "Finals Upcoming",
    badge: "FINALIST — FINALS UPCOMING",
    isUpcoming: true,
    color: "#E83232",
    description: "Selected as a finalist in Hack With AmyPo and advanced to the final round. The finals have not yet been conducted.",
    highlights: [
      { label: "Finalist Recognition", iconType: "sparkles", color: "text-[#E83232]" },
      { label: "Advanced to Final Round", iconType: "zap", color: "text-[#F47721]" },
      { label: "Finals Upcoming / Pending Conduct", iconType: "clock", color: "text-[#17130F]" }
    ]
  }
];

export const TERMINAL_COMMANDS = {
  help: [
    "AVAILABLE COMMANDS:",
    "  • whoami     - Display candidate dossier and academic credentials",
    "  • about      - Display background narrative and research interests",
    "  • projects   - Enumerate key research initiatives and safety systems",
    "  • skills     - Print technical inventory across programming, AI and tools",
    "  • exp        - List completed industry internships (Thirenex, KRG Power Solar)",
    "  • certs      - Display verified certifications (NPTEL Elite)",
    "  • awards     - Display competitive awards & upcoming finals",
    "  • contact    - Display secure communications channels",
    "  • uplink     - Launch direct email transmission to shri.dk.kavin@gmail.com",
    "  • clear      - Clear terminal telemetry buffer"
  ],
  whoami: [
    "NAME:        SHRI KAVIN D K",
    "ROLE:        AI & Data Science Student",
    "INSTITUTION: Sri Krishna College of Engineering and Technology (SKCET)",
    "DEGREE:      B.Tech — Artificial Intelligence and Data Science",
    "CGPA:        8.40 / 10.0",
    "LOCATION:    Coimbatore, Tamil Nadu",
    "STATEMENT:   Exploring intelligent systems. Building ideas into reality."
  ],
  about: [
    "BIOGRAPHICAL PROFILE:",
    "  I'm Shri Kavin D K, a B.Tech Artificial Intelligence and Data Science student at SKCET.",
    "  Interested in Artificial Intelligence, Machine Learning, Data Science & modern web.",
    "  Completed internships at Thirenex and KRG Power Solar Limited.",
    "  NPTEL Elite Credential in Python for Data Science (IIT Madras)."
  ],
  projects: [
    "FEATURED RESEARCH INITIATIVES:",
    "  [01] PromptShield AI   :: AI Privacy Firewall & Prompt Safety Copilot (Public Repo)",
    "  [02] THERMO-BLOOM AI   :: Data-Center Waste-Heat & Microalgae Twin (Public Repo)",
    "  [03] TRUSTDB-AI        :: Trusted AI Database Assistant (With Nikhil Sanjay)",
    "  [04] HemoVision        :: Non-Invasive Healthcare CV Screening (With Yadunath H)",
    "",
    "Click any project card or 3D crystal shard to inspect full blueprints."
  ],
  skills: [
    "TECHNICAL INVENTORY SUMMARY:",
    "  • Programming:     Python, C++, SQL, JavaScript / ES6+",
    "  • AI & Data Sci:   Trustworthy AI, Prompt Safety, LLM Red Teaming, Computer Vision",
    "  • Web Dev:         FastAPI, Streamlit, React 19, Three.js & WebGL, REST APIs",
    "  • Tools & Stack:   Git, SQLite, SQLAlchemy, Docker, Pandas, NumPy, Plotly"
  ],
  exp: [
    "COMPLETED INTERNSHIPS:",
    "  ★ Thirenex                - Data Science Intern (Completed Internship)",
    "  ★ KRG Power Solar Limited - Engineering Intern (Completed Internship)"
  ],
  certs: [
    "ACCREDITED CREDENTIALS:",
    "  ★ NPTEL Python for Data Science: Elite Credential (2 Credits, IIT Madras)"
  ],
  awards: [
    "COMPETITIVE HONORS & HACKATHONS:",
    "  ★ HackZen '26: 2nd Runner-Up (Team Member & AI Solution Contributor)",
    "  ★ Hack With AmyPo: Finalist (Finals Upcoming)"
  ],
  contact: [
    "COMMUNICATIONS CHANNELS:",
    "  • EMAIL:     shri.dk.kavin@gmail.com",
    "  • LINKEDIN:  https://www.linkedin.com/in/shri-kavin-d-k-1a02343a4/",
    "  • GITHUB:    https://github.com/shrikavin77-max",
    "  • LOCATION:  Coimbatore, Tamil Nadu",
    "",
    "Execute 'uplink' to launch direct email transmission."
  ]
};
