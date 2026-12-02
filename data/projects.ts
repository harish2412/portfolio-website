export type Project = {
  slug: string;
  title: string;
  domain: string;
  accent: string;
  outlook: string;
  result: string;
  credit: string;
  tech: string[];
  // Shows a small label on the card. Delete the line once the project is done.
  status?: string;
  // Hand-placed spot on the hero project map, in percent, and the side its label opens to.
  // Related projects sit close together, and the sides are picked so no two labels overlap.
  map: { x: number; y: number; side: "left" | "right" };
};

export const repoUrl = (slug: string) => `https://github.com/harish2412/${slug}`;

// Skills that a project uses under a different tech name, so the skills filter can find it.
const skillAliases: Record<string, string[]> = {
  "Hugging Face": ["Diffusers"],
  "Hugging Face Transformers": ["T5", "CLIP"],
  RAG: ["FAISS"],
  "Google Cloud": ["BigQuery", "GCS"],
  SQL: ["SQLite", "BigQuery"],
  "K-Means": ["k-means"],
};

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// A skill counts when it is one of the card's tech chips, or when the card's own outlook names it.
export function usesSkill(project: Project, skill: string) {
  const names = [skill, ...(skillAliases[skill] ?? [])];
  return names.some(
    (name) => project.tech.includes(name) || new RegExp(`\\b${escape(name)}\\b`).test(project.outlook),
  );
}

export type Role = { id: string; label: string; domains?: string[]; skills?: string[] };

// Branches of the hiring decision tree. Each one is a plain rule on a card's domain or tech.
export const roles: Role[] = [
  { id: "ml", label: "ML engineer", domains: ["Agentic AI", "MLOps", "NLP"] },
  { id: "data-eng", label: "Data engineer", skills: ["Airflow", "BigQuery", "SQL"] },
  { id: "data-sci", label: "Data scientist", skills: ["SciPy", "pandas", "K-Means", "XGBoost"] },
  { id: "cv", label: "Computer vision", domains: ["Computer Vision", "Generative AI"] },
];

export function fitsRole(project: Project, role: Role) {
  return (
    (role.domains ?? []).includes(project.domain) || (role.skills ?? []).some((skill) => usesSkill(project, skill))
  );
}

export const projects: Project[] = [
  {
    slug: "multi-agent-metabolic-system",
    map: { x: 19, y: 30, side: "right" },
    title: "Multi-Agent Metabolic System",
    domain: "Agentic AI",
    accent: "#A78BFA",
    outlook:
      "LangGraph agents answer plain questions about a person's glucose, meal, lab, and gut data. Every number is computed in code, and the LLM only explains results that already exist.",
    result: "Every answer passes rule-based guardrails and a critic model before it is shown",
    credit: "Solo project, started at the Sundai hackathon",
    tech: ["LangGraph", "Cerebras", "Streamlit", "SciPy", "pandas"],
  },
  {
    slug: "boston311",
    map: { x: 9, y: 70, side: "right" },
    title: "Boston 311",
    domain: "MLOps",
    accent: "#FBBF24",
    outlook:
      "Airflow and BigQuery pipelines load the city's 311 cases, and an XGBoost model ranks open cases by priority. A RAG chatbot answers plain English questions about the data, using FAISS to find the right tables and a SQL generation model fine-tuned on Vertex AI to write the query.",
    result: "2nd place at the Google MLOps Expo 2025",
    credit: "Team project at Northeastern",
    tech: ["Airflow", "BigQuery", "Vertex AI", "FAISS", "RAG", "Cloud Run"],
  },
  {
    slug: "text2sql",
    map: { x: 30, y: 72, side: "right" },
    title: "Text2SQL",
    domain: "NLP",
    accent: "#22D3EE",
    outlook:
      "Turns a plain English question into SQL, even when the user does not say which database it is about. FAISS retrieval finds the right schema and a fine-tuned T5-base model writes the query.",
    result: "44.96% execution accuracy on the Spider test set",
    credit: "Two-person project for DS 5983",
    tech: ["T5", "FAISS", "PyTorch", "Flask", "SQLite"],
  },
  {
    slug: "text-to-image-diffusion",
    map: { x: 63, y: 70, side: "left" },
    title: "Text-to-Image Diffusion",
    domain: "Generative AI",
    accent: "#F472B6",
    outlook:
      "Compares three Stable Diffusion v1.5 setups on COCO captions. One is the base model, one adds a negative prompt, and one has its attention layers fine-tuned on COCO.",
    result: "Best FID of 72.32, from the base model",
    credit: "Group project for IE 7615",
    tech: ["Diffusers", "Stable Diffusion", "CLIP", "PyTorch"],
  },
  {
    slug: "celeba-face-identification",
    map: { x: 76, y: 28, side: "right" },
    title: "CelebA Face Identification",
    domain: "Computer Vision",
    accent: "#34D399",
    outlook:
      "Identifies which of 5,000 CelebA celebrities is in a face photo. Several pretrained CNN backbones are fine-tuned with an ArcFace head and compared.",
    result: "92.36% top 1 test accuracy with ConvNeXt-Base",
    credit: "Group project for IE 7615, phase 1",
    tech: ["PyTorch", "timm", "ArcFace"],
  },
  {
    slug: "celeba-multi-face-detection",
    map: { x: 86, y: 68, side: "left" },
    title: "CelebA Multi-Face Detection",
    domain: "Computer Vision",
    accent: "#34D399",
    outlook:
      "Finds and names several celebrities in one image. A YOLOv8m model trains on 10,000 synthetic grid images of 44 celebrities, and tiled inference handles large group photos.",
    result: "Named 33 of 44 celebrities in one group image",
    credit: "Group project for IE 7615, phase 2",
    tech: ["YOLOv8", "OpenCV", "PyTorch"],
  },
  {
    slug: "workforce-taxonomy-engine",
    map: { x: 47, y: 34, side: "right" },
    title: "Workforce Taxonomy Engine",
    domain: "Skill Taxonomy",
    accent: "#FB923C",
    outlook:
      "Builds a skill taxonomy from job postings and checks it against ESCO. Skill statements pulled from the postings are embedded with Qwen3-Embedding-8B, clustered with k-means, and named as topics in a hierarchy.",
    result: "Every topic is scored against ESCO for coverage and purity",
    credit: "Capstone team project",
    tech: ["Qwen3 embeddings", "spaCy", "k-means", "Streamlit"],
    status: "In progress",
  },
];
