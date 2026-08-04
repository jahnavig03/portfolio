// Central content file — edit this to update the site.

export const personal = {
  name: "Jahnavi Gundakaram",
  role: "AI Engineer & Researcher",
  tagline:
    "Building intelligent systems at the intersection of GenAI, data engineering, and applied research.",
  // Landing-page hook lines
  headline: "I have a thing for data ;)",
  hook: "The thought that drives my work —",
  quote: "The future belongs to those who believe in the beauty of their dreams.",
  bio: "I'm an AI Engineer at Yellow.ai, building enterprise conversational AI. I enjoy working end to end, combining AI and scalable engineering to ship products that are reliable at scale.",
  location: "Bengaluru, India",
  email: "jahnavigundakaram1407@gmail.com",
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
      "I build and run enterprise conversational AI at Yellow.ai, where I own the Royal Enfield EX chat agents — the platform's largest ARR account — from prompt architecture through production reliability.",
    highlights: [
      "Lead end-to-end delivery of Royal Enfield's chat agents, a relationship that has earned consistently strong client satisfaction on Yellow.ai's biggest account.",
      "Redesigned the agents around structured prompt architectures with explicit state handling — cutting hallucinations and bringing response latency down by 86%.",
      "Created PRISM, a closed-loop framework that auto-generates test suites and repairs failing prompts, so production drift gets caught before customers ever see it.",
      "Introduced automated regression testing across the agent suite, which now catches breakages early and has meaningfully reduced downtime.",
      "Built a real-time voicebot on ElevenLabs and Gemini APIs, enabling natural, live speech-to-speech conversation.",
    ],
    skills: ["LLMs", "Prompt Engineering", "Conversational AI", "Python"],
  },
  {
    title: "Research Intern",
    company: "IIT Roorkee",
    period: "Oct 2025 – Nov 2025",
    location: "Remote",
    summary:
      "A research internship applying computer vision to environmental monitoring, working with faculty on sustainable waterway management.",
    highlights: [
      "Developed a camera-based video pipeline that monitors river waters and detects floating debris, giving researchers a practical tool for keeping waterways clean.",
    ],
    skills: ["Computer Vision", "Research", "Python"],
  },
  {
    title: "Analytics Intern",
    company: "Stryker",
    period: "Jul 2024 – Jun 2025",
    location: "Bengaluru, India",
    summary:
      "A year at a global medical-technology company, working across the stack of a healthcare analytics platform — from the dashboard UI down to the streaming pipelines that feed it.",
    highlights: [
      "Built reusable UI components and new frontend features for the healthcare dashboard, making it noticeably easier for enterprise users to work with.",
      "Designed RESTful APIs over temporal data in Snowflake, cutting the time it took to retrieve and process analytics data.",
      "Strengthened the platform's multi-tenancy with finer-grained role-based access control and permission management for enterprise tenants.",
      "Turned raw product data into interactive Power BI reports that put the key metrics in front of stakeholders.",
      "Stood up an ETL pipeline on Confluent to transform streaming data into analytics-ready form.",
    ],
    skills: ["React", "REST APIs", "Snowflake", "Power BI", "ETL"],
  },
  {
    title: "GenAI Intern",
    company: "Violavizn Technologies (Startup)",
    period: "Jun 2024 – Jul 2024",
    location: "Chennai, India",
    summary:
      "An early-stage startup internship turning generative-AI audio research into working product pipelines.",
    highlights: [
      "Shipped audio and speech processing for video content using Hugging Face models, making the pipeline 40% more efficient.",
      "Automated the surrounding data pipelines with FastAPI, streamlining the workflow and lifting inference accuracy by 95%.",
    ],
    skills: ["GenAI", "Hugging Face", "FastAPI", "NLP"],
  },
  {
    title: "Research Assistant",
    company: "Vellore Institute of Technology (VIT)",
    period: "Jan 2024 – Jun 2024",
    location: "Vellore, India",
    summary:
      "Faculty-led research during my integrated M.Tech, sitting at the intersection of neuroscience and deep learning.",
    highlights: [
      "Worked hands-on with the MindWave FP1 EEG dataset, extracting the spatial and temporal features hidden in raw brain-signal readings.",
      "Designed a hybrid LSTM-CNN architecture that predicts EEG signals linked to digit combinations with 98% accuracy.",
    ],
    skills: ["Machine Learning", "Deep Learning", "EEG Analysis"],
  },
]

// Ordered latest-first. `certificate`: image path in public/certificates/ ("#" = none yet).
export const extracurricular = [
  {
    role: "Team Manager",
    organization: "VIT Riviera '24",
    period: "2024",
    description:
      "Served on the Guest Care team for one of India's largest international collegiate cultural festivals — coordinating participant registrations, accommodation logistics, and check-ins, and resolving on-ground queries so students from multiple institutions had a seamless experience.",
    icon: "flag",
    certificate: "/certificates/team-manager.jpg",
    label: "photo",
  },
  {
    role: "Strategic Head",
    organization: "IEEE Computer Society (IEEE-CS), VIT",
    period: "2023",
    description:
      "Led a chapter of over 500+ members, formulating strategic roadmaps and driving industry partnerships to advance the chapter's technical and community objectives. Directed the sponsorship strategy for ARCS'23, the chapter's flagship event, which drew more than 900+ participants, and organised over 25 technical workshops, three hackathons, and two community projects.",
    icon: "users",
    certificate: "/certificates/ieee-cs.png",
  },
  {
    role: "Microsoft Learn Student Ambassador",
    organization: "Microsoft",
    period: "2023",
    description:
      "Championed cloud and developer technologies — hosted an Azure Cloud Skills Challenge and ran sessions on GitHub, VS Code, and Azure DevOps for students across colleges. Led a team of five at the Microsoft Imagine Cup, building an AI-powered dietary and health recommendation app on Azure.",
    icon: "sparkles",
    certificate: "/certificates/mlsa.png",
  },
  {
    role: "Core Committee Member",
    organization: "Ayuda NGO",
    period: "2021 – 2023",
    description:
      "Planned and ran educational outreach for underprivileged children from Rainbow Schools — interactive learning sessions, creative activities, and mentorship. Also organized student awareness campaigns on sustainability, mental health, cyber safety, gender equality, and road safety.",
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
    venue: "Yellow.ai · arXiv",
    year: "2026",
    type: "Preprint",
    description:
      "A framework that hardens LLM prompts for enterprise chat assistants by simulating diverse user interactions and continuously monitoring for failures. It surfaces unreliable prompt behavior before it reaches production, improving consistency and trust in conversational AI.",
    link: "https://arxiv.org/abs/2605.15665",
    blog: "https://view.yellow.ai/blog/prism-prompt-reliability-ai-agent-drift/",
  },
  {
    slug: "markerless_ar_cpr",
    title:
      "Future Directions of CPR Training: Synergy between Markerless AR and Medical Education",
    venue: "IConSCEPT 2025 · NIT Puducherry",
    year: "2025",
    type: "Conference",
    description:
      "Explores how markerless augmented reality can modernize CPR training by overlaying real-time guidance without physical markers or manikins. Outlines a roadmap for blending immersive AR with medical education to make life-saving skills more accessible and engaging.",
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
      "An AI-powered, multilingual platform that helps rural women entrepreneurs promote their products and access legal advocacy in their native languages. Combines natural language processing with accessible design to bridge digital and linguistic barriers for underserved communities.",
    link: "https://www.researchgate.net/publication/394162436_A_Multilingual_Platform_Facilitating_Product_Promotion_and_Legal_Advocacy_for_Rural_Women_Entrepreneurs_Using_AI",
  },
  {
    slug: "crypto_prediction",
    title: "Real-Time Data Extraction and Prediction of Cryptocurrency",
    venue: "IEEE Access",
    year: "2024",
    type: "Journal",
    description:
      "A pipeline that continuously extracts live market data and forecasts cryptocurrency price movements using machine learning. Focuses on low-latency, real-time prediction to support timely, data-driven trading decisions.",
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
        skills: [
          "HTML/CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Vue.js",
          "Angular",
          "Tailwind CSS",
        ],
      },
      {
        name: "backend.ts",
        label: "Backend",
        comment: "// APIs & server-side logic",
        skills: [
          "Node.js",
          "Java",
          "Flask",
          "Django",
          "FastAPI",
          "Spring Boot",
          "Express.js",
          "Streamlit",
          "REST APIs",
          "Webhooks",
          "JWT Authentication",
          "OAuth",
          "RBAC",
        ],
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
        skills: [
          "Apache Kafka",
          "Confluent",
          "Apache Flink",
          "Microsoft Data Factory",
          "ETL Pipelines",
          "Snowflake",
          "MariaDB",
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Redis",
        ],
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
        skills: [
          "Python",
          "TensorFlow",
          "PyTorch",
          "Keras",
          "scikit-learn",
          "NumPy",
          "Pandas",
          "spaCy",
          "NLTK",
          "OpenCV",
          "CNNs",
          "RNNs",
          "LSTMs",
          "Transformers",
          "Transfer Learning",
          "Image Processing",
          "Word Cloud",
        ],
      },
      {
        name: "genai.py",
        label: "GenAI",
        comment: "# agents, RAG & LLM tooling",
        skills: [
          "LLMs",
          "GPT Models",
          "LLaMA",
          "Prompt Engineering",
          "RAG",
          "Agentic RAG",
          "Agentic AI",
          "Context Management",
          "ReAct",
          "Tool Calling",
          "LangChain",
          "LangGraph",
          "DSPy",
          "Hugging Face Transformers",
          "Gemini SDK",
          "OpenAI SDK",
          "Groq",
          "Ollama",
          "Google AI Studio",
          "Antigravity",
          "Cursor",
          "Claude Code",
          "GitHub Copilot",
        ],
      },
      {
        name: "voice.py",
        label: "Voice & Speech AI",
        comment: "# audio pipelines for conversational agents",
        skills: [
          "Speech Processing",
          "Audio Processing",
          "STT",
          "TTS",
          "Whisper",
          "ElevenLabs",
          "LiveKit",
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
        skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL", "Scala"],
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
          "Load Testing",
          "Automation Testing",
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
          "Kubernetes",
          "Jenkins",
          "AWS",
          "Azure",
          "GCP",
          "GitHub",
          "BitBucket",
          "Jira",
          "Confluence",
          "Playwright",
          "Selenium",
          "Jest",
          "Postman",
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
