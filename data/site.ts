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
};

export const description =
  "Harish Padmanabhan is an AI and ML engineer in Boston. He builds ML and LLM systems end to end, from data pipelines to agents that check their own answers.";

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const experience = [
  {
    title: "Research Assistant",
    org: "Movement Neuroscience Lab, Northeastern University",
    when: "Now",
    text: "Researching few-shot deep learning for EMG gesture recognition.",
  },
  {
    title: "Teaching Assistant",
    org: "IE 7615 Deep Learning for AI, Northeastern University",
    when: "Now",
  },
];

export const skills = [
  {
    group: "ML and Deep Learning",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn", "XGBoost", "OpenCV"],
  },
  { group: "LLMs and Agents", items: ["LangGraph", "FAISS", "Streamlit"] },
  {
    group: "Data Engineering",
    items: ["Python", "SQL", "Airflow", "BigQuery", "Databricks", "dbt", "Snowflake", "MongoDB"],
  },
  {
    group: "Cloud and MLOps",
    items: ["Google Cloud", "Docker", "Terraform", "FastAPI", "GitHub Actions"],
  },
];

export const education = [
  {
    school: "Northeastern University",
    degree: "MS in Data Analytics Engineering",
    when: "Graduating December 2026",
  },
];

export const awards = [
  { title: "2nd place, Google MLOps Expo 2025", detail: "Northeastern and Google Cloud, for Boston 311" },
  { title: "Google Cloud Digital Leader", detail: "Certified in 2023" },
];

export const currently = [
  "Working toward the Databricks Data Engineer Associate certification",
  "Building data platforms with Databricks, dbt, and Snowflake",
];
