export const SITE_URL = "https://harishpadmanabhan.netlify.app";

export const profile = {
  name: "Harish Padmanabhan",
  role: "AI and ML Engineer",
  location: "Boston, MA",
  email: "harishpadmanabhan24@gmail.com",
  github: "https://github.com/harish2412",
  linkedin: "https://www.linkedin.com/in/hp24",
  summary:
    "I build ML and LLM systems end to end, from data pipelines to agents that check their own answers.",
  focus:
    "My work covers agentic AI, computer vision, and applied deep learning, with a background in data engineering and mechanical engineering.",
  status: "MS in Data Analytics Engineering at Northeastern, graduating December 2026.",
  availability: "Available from January 2027 and open to relocating.",
  seeking: "Open to full time AI, ML, and data roles",
};

export const tagline = "AI, ML, and Data";

export const description =
  "Harish Padmanabhan works in AI, ML, and data in Boston. He builds ML and LLM systems end to end, from data pipelines to agents that check their own answers.";

export const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const experience = [
  {
    title: "Graduate Research Assistant",
    org: "Movement Neuroscience Lab, Northeastern University",
    when: "Jun 2026 to present",
    points: [
      "Developing few-shot deep learning models for EMG gesture recognition, training 1D CNN and EEGNet encoders on raw 8 channel sEMG and composing class prototypes to recognize unseen combination gestures.",
      "Benchmarking LDA, SVM, and Riemannian classifiers against deep models across 11 subjects with leave one subject out evaluation, run as SLURM GPU jobs on the Explorer HPC cluster.",
    ],
  },
  {
    title: "Graduate Teaching Assistant",
    org: "IE 7615 Deep Learning for AI, Northeastern University",
    when: "Sep 2026 to present",
    points: [
      "Mentoring 75 students across 19 teams on image classification, object detection, and image to text projects.",
      "Wrote Python quality checks that screen the class dataset of 7,343 images across 73 classes for blur and duplicates, and trained a reference YOLOv8 detector on the Explorer HPC cluster.",
    ],
  },
  {
    title: "AI Engineer Intern",
    org: "Liquidity Ai Capital Corp, Boston (remote)",
    when: "Jan 2026 to Apr 2026",
    points: [
      "Designed the LLM orchestration layer for Donna AI, a multimodal AI platform, routing text, image, document, and voice queries across five models from Google, OpenAI, and Anthropic.",
      "Built a voice conversation pipeline chaining OpenAI Whisper, Gemini 2.0 Flash, and ElevenLabs speech synthesis, and added GPT-4o vision for images shared during conversations.",
    ],
  },
  {
    title: "Systems Engineer",
    org: "Infosys, Chennai",
    when: "Aug 2022 to Aug 2024",
    points: [
      "Rebuilt SQL and Python ETL pipelines for lease, asset, and payment data, replacing manual Excel steps with automated validation and reducing data latency by 70%.",
      "Built Tableau dashboards and automated reconciliation workflows that reduced manual reporting effort by 50% and sped up lease and asset reconciliation by 20%.",
    ],
  },
];

export const volunteering = [
  {
    title: "Uniforms Volunteer",
    org: "FIFA World Cup 2026, Boston Uniforms Distribution and Accreditation Center",
    when: "Jun 2026 to Jul 2026",
  },
];

export const skills = [
  {
    key: "harish.skills.ml",
    group: "ML and Deep Learning",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn", "OpenCV"],
  },
  {
    key: "harish.skills.models",
    group: "Classic ML Models",
    items: [
      "Logistic regression",
      "Decision trees",
      "Random forests",
      "XGBoost",
      "k-nearest neighbors",
      "SVM",
      "K-Means",
      "LDA",
    ],
  },
  {
    key: "harish.skills.llm",
    group: "LLMs and Agents",
    items: ["LangGraph", "RAG", "MCP", "Hugging Face Transformers", "FAISS", "Vertex AI", "Streamlit"],
  },
  {
    key: "harish.skills.data",
    group: "Data Engineering",
    items: ["Python", "SQL", "Airflow", "BigQuery", "Databricks", "dbt", "Snowflake", "MongoDB"],
  },
  {
    key: "harish.skills.cloud",
    group: "Cloud and MLOps",
    items: ["Google Cloud", "AWS", "Cloud Run", "Docker", "Terraform", "FastAPI", "GitHub Actions"],
  },
];

export const education = [
  {
    school: "Northeastern University",
    degree: "MS in Data Analytics Engineering",
    when: "Graduating December 2026",
  },
  {
    school: "Anna University",
    degree: "BE in Mechanical Engineering",
    when: "2018 to 2022",
  },
];

export const awards = [
  { title: "2nd place, Google MLOps Expo 2025", detail: "Northeastern and Google Cloud, for Boston 311" },
  { title: "Google Cloud Digital Leader", detail: "Certified in 2023" },
];

export const now = {
  query: "SELECT focus, detail FROM harish.profile.now WHERE status = 'active';",
  rows: [
    { focus: "research", detail: "Few-shot EMG gesture recognition" },
    { focus: "teaching", detail: "TA, Deep Learning for AI" },
    { focus: "learning", detail: "Databricks Data Engineer Associate" },
  ],
};
