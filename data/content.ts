// Central content file — edit this to update the site.
// All descriptions are placeholder text for the initial draft.

export const personal = {
  name: "Jahnavi Gundakaram",
  role: "AI Engineer & Researcher",
  tagline:
    "Building intelligent systems at the intersection of GenAI, data engineering, and applied research.",
  // Landing-page hook lines
  headline: "I have a thing for data ;)",
  hook: "I have a story to tell —",
  quote: "The future belongs to those who believe in the beauty of their dreams.",
  bio: "AI Engineer at Yellow.ai, building enterprise conversational AI. I turn messy, real-world data into models and products that actually ship — spanning GenAI, data engineering, and applied research.",
  location: "Bengaluru, India",
  email: "hello@example.com",
  photo: "/profile.jpg",
  resumeUrl: "#",
  social: {
    github: "https://github.com/jahnavig03",
    linkedin: "https://www.linkedin.com/",
    medium: "https://medium.com/",
    scholar: "https://scholar.google.com/",
  },
}

export const education = [
  {
    degree: "M.Tech (Integrated) in Computer Science and Engineering",
    institution: "Vellore Institute of Technology (VIT)",
    period: "2020 – 2025",
    coursework: [
      "Software Engineering Principles",
      "Data Structures",
      "Database Management",
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
      "Natural Language Processing",
      "Computer Vision",
    ],
  },
]

export const experience = [
  {
    title: "AI Engineer",
    company: "Yellow.ai",
    period: "Jan 2026 – Present",
    location: "Bengaluru, India",
    summary:
      "Placeholder — one or two lines describing your role building enterprise conversational AI systems.",
    highlights: [
      "Placeholder highlight — a key project or system you built and its impact.",
      "Placeholder highlight — a metric-backed achievement (latency, accuracy, adoption).",
      "Placeholder highlight — collaboration, ownership, or leadership within the team.",
    ],
    skills: ["LLMs", "Conversational AI", "Python", "Prompt Engineering"],
  },
  {
    title: "Research Intern",
    company: "IIT Roorkee",
    period: "Oct 2025 – Nov 2025",
    location: "Remote",
    summary:
      "Placeholder — describe the research area, the lab or professor you worked with, and your contribution.",
    highlights: [
      "Placeholder highlight — the problem you investigated and your approach.",
      "Placeholder highlight — experiments, datasets, or models you worked with.",
    ],
    skills: ["Research", "Machine Learning", "Python"],
  },
  {
    title: "Data Engineer Intern",
    company: "Stryker",
    period: "Jul 2024 – Jun 2025",
    location: "Bengaluru, India",
    summary:
      "Placeholder — describe the data pipelines, platforms, or analytics work you contributed to.",
    highlights: [
      "Placeholder highlight — a pipeline or ETL workflow you designed or optimized.",
      "Placeholder highlight — tooling, scale, or reliability improvements you delivered.",
    ],
    skills: ["SQL", "ETL", "Data Pipelines", "Cloud"],
  },
  {
    title: "Data Science (GenAI) Intern",
    company: "Violavizn Technologies (Startup)",
    period: "Jun 2024 – Jul 2024",
    location: "",
    summary:
      "Placeholder — describe the GenAI products or prototypes you built and the problems they solved.",
    highlights: [
      "Placeholder highlight — a GenAI feature or model you shipped.",
      "Placeholder highlight — evaluation, fine-tuning, or RAG work you performed.",
    ],
    skills: ["GenAI", "NLP", "RAG", "Python"],
  },
  {
    title: "Research Assistant",
    company: "Vellore Institute of Technology (VIT)",
    period: "Jan 2024 – Jun 2024",
    location: "Vellore, India",
    summary:
      "Placeholder — describe the faculty research you supported and your responsibilities.",
    highlights: [
      "Placeholder highlight — data collection, modeling, or paper contributions.",
      "Placeholder highlight — tools and methods you used day to day.",
    ],
    skills: ["Research", "Data Analysis", "Machine Learning"],
  },
]

// Ordered latest-first. `certificate`: image path in public/certificates/ ("#" = none yet).
export const extracurricular = [
  {
    role: "Team Manager",
    organization: "VIT Riviera '24",
    period: "2024",
    description:
      "Placeholder — scale of the fest, team coordinated, logistics owned, and what you learned managing it.",
    icon: "flag",
    certificate: "#",
  },
  {
    role: "Strategic Head",
    organization: "IEEE Computer Society (IEEE-CS), VIT",
    period: "2023",
    description:
      "Placeholder — events organized, team size led, initiatives launched, and outcomes achieved.",
    icon: "users",
    certificate: "/certificates/ieee-cs.png",
  },
  {
    role: "Microsoft Learn Student Ambassador",
    organization: "Microsoft",
    period: "2023",
    description:
      "Placeholder — workshops delivered, communities mentored, technologies evangelized, and learners reached.",
    icon: "sparkles",
    certificate: "/certificates/mlsa.png",
  },
  {
    role: "Core Committee Member",
    organization: "Ayuda NGO",
    period: "2021 – 2023",
    description:
      "Placeholder — community programs supported, causes championed, and impact created on the ground.",
    icon: "heart",
    certificate: "/certificates/ayuda.png",
  },
]

// Ordered latest-first. Optional `certificate`: image path in public/certificates/.
export const publications = [
  {
    slug: "prism_prompt_reliability",
    title:
      "PRISM: Prompt Reliability via Iterative Simulation and Monitoring for Enterprise Conversational AI",
    venue: "arXiv",
    year: "2026",
    type: "Preprint",
    description:
      "Placeholder abstract — one or two lines on prompt reliability, the simulation framework, and evaluation.",
    link: "https://arxiv.org/abs/2605.15665",
  },
  {
    slug: "markerless_ar_cpr",
    title:
      "Future Directions of CPR Training: Synergy between Markerless AR and Medical Education",
    venue: "IConSCEPT 2025 · NIT Puducherry",
    year: "2025",
    type: "Conference",
    description:
      "Placeholder abstract — one or two lines on markerless AR, the training methodology, and findings.",
    link: "https://ieeexplore.ieee.org/document/11436597",
    certificate: "/certificates/iconscept.png",
  },
  {
    slug: "rural_women_ai_platform",
    title:
      "A Multilingual Platform Facilitating Product Promotion and Legal Advocacy for Rural Women Entrepreneurs Using AI",
    venue: "Journal of Emerging Technology and Innovative Research",
    year: "2024",
    type: "Journal",
    description:
      "Placeholder abstract — one or two lines summarizing the platform, the AI techniques used, and its impact.",
    link: "https://www.researchgate.net/publication/394162436_A_Multilingual_Platform_Facilitating_Product_Promotion_and_Legal_Advocacy_for_Rural_Women_Entrepreneurs_Using_AI",
  },
  {
    slug: "crypto_prediction",
    title: "Real-Time Data Extraction and Prediction of Cryptocurrency",
    venue: "IEEE Access",
    year: "2024",
    type: "Journal",
    description:
      "Placeholder abstract — one or two lines summarizing the problem, method, and key results of the paper.",
    link: "https://ieeexplore.ieee.org/document/10781336",
  },
]

// Skills rendered as a code-editor file tree. `dir: null` files sit at the root.
export const skillGroups = [
  {
    dir: "web",
    accent: "blue",
    files: [
      {
        name: "frontend.tsx",
        label: "Frontend",
        comment: "// responsive, accessible interfaces",
        skills: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Angular"],
      },
      {
        name: "backend.ts",
        label: "Backend",
        comment: "// APIs & server-side logic",
        skills: ["Node.js", "Java", "Flask", "Streamlit", "REST APIs"],
      },
    ],
  },
  {
    dir: "data",
    accent: "green",
    files: [
      {
        name: "engineering.sql",
        label: "Data Engineering",
        comment: "-- streaming pipelines & storage",
        skills: ["Apache Kafka", "Confluent", "Apache Flink", "MariaDB", "Snowflake"],
      },
      {
        name: "analytics.sql",
        label: "Data Analytics",
        comment: "-- dashboards & insight",
        skills: ["SQL", "Power BI", "Tableau", "Snowflake"],
      },
    ],
  },
  {
    dir: "ai",
    accent: "amber",
    files: [
      {
        name: "ml_core.py",
        label: "AI / ML",
        comment: "# core machine learning stack",
        skills: ["Python", "TensorFlow", "PyTorch", "OpenCV", "NLTK"],
      },
      {
        name: "genai.py",
        label: "GenAI",
        comment: "# agents, RAG & LLM tooling",
        skills: [
          "LLMs",
          "LangChain",
          "LangGraph",
          "Agentic RAG",
          "ReAct",
          "Tool Calling",
          "Groq",
          "Ollama",
          "Cursor",
          "Claude Code",
        ],
      },
    ],
  },
  {
    dir: null,
    accent: "muted",
    files: [
      {
        name: "languages.c",
        label: "Languages",
        comment: "/* core programming languages */",
        skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript"],
      },
      {
        name: "practices.md",
        label: "Engineering Practices",
        comment: "<!-- how I ship reliable software -->",
        skills: [
          "DSA",
          "OOP",
          "Git",
          "Unit Testing",
          "Regression Testing",
          "API Testing",
          "UAT",
          "Debugging",
          "SDLC",
          "Agile/Scrum",
        ],
      },
      {
        name: "toolchain.json",
        label: "Developer Tools",
        comment: "// daily drivers & platforms",
        skills: [
          "VS Code",
          "IntelliJ",
          "Eclipse",
          "Anaconda",
          "Docker",
          "Jenkins",
          "AWS",
          "Azure",
          "GitHub",
          "Jira",
        ],
      },
    ],
  },
]

// Ordered latest-first. `certificate`: image path in public/certificates/ ("#" = none yet).
export const achievements = [
  {
    title: "PromptThon",
    result: "Top 3",
    organizer: "Textify.ai · Jun 2023",
    description:
      "Placed in the top 3 of 50+ teams at Textify.ai's AI PromptThon — a prompt-engineering challenge testing how precisely and creatively you can steer LLMs.",
    certificate: "/certificates/prompthon.png",
  },
  {
    title: "Smart India Hackathon",
    result: "Top 5%",
    organizer: "Conducted by VIT",
    description:
      "Finished in the top 5% of 500+ competing teams at the Smart India Hackathon, taking a real-world problem statement from idea to working solution.",
    certificate: "#",
  },
  {
    title: "WEPitch Ideathon",
    result: "Top 3",
    organizer: "IEEE Women in Engineering, VIT · May 2022",
    description:
      "Secured a top-3 finish out of 30+ teams at WEPitch with team KnockBrains, recognized for a standout, well-argued product pitch.",
    certificate: "/certificates/wepitch.png",
  },
]
