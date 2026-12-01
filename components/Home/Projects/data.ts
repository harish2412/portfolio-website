import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "nl2sql-rag",
    title: "NL2SQL with Retrieval-Augmented Generation",
    blurb: "Fine-tuned T5 with schema-aware RAG for SQL query generation.",
    description:
      "Developed a natural language to SQL pipeline using T5-small fine-tuned on Spider dataset, enhanced with schema retrieval via FAISS and SentenceTransformers to reduce hallucinations and improve execution accuracy.",
    tags: ["NLP", "Machine Learning", "RAG"],
    stack: ["PyTorch", "Hugging Face Transformers", "T5", "RAG", "FAISS", "SentenceTransformers"],
    highlights: [
      "Achieved 44.96% execution match accuracy and 31.13% exact match accuracy on Spider test set.",
      "Improved simple query execution match accuracy to 63.34% using RAG for schema retrieval.",
      "Validated generated SQL against SQLite3 database for syntactic and execution correctness.",
    ],
    repo: "https://github.com/harish2412/text2sql",
    images: ["/images/NL2SQL.png", "/images/NL2SQL2.png"],
  },
  {
    id: "stroke-risk",
    title: "Predicting Stroke Risk from Health Data",
    blurb: "ML models to detect early stroke risk with visualized insights.",
    description:
      "Built classification models using Scikit-learn to identify early indicators of stroke risk from health datasets, with feature engineering, scaling, and dimensionality reduction.",
    tags: ["Machine Learning", "Healthcare", "Analytics"],
    stack: ["Python", "Scikit-learn", "Pandas", "Tableau"],
    highlights: [
      "Performed preprocessing including handling missing values, scaling, and PCA.",
      "Visualized key features influencing predictions via interactive Tableau dashboards.",
    ],
    repo: "https://github.com/harish2412/stroke-risk-prediction",
    images: ["/images/StrokeRisk.png"],
  },
  {
    id: "ev-charging",
    title: "EV Charging Database",
    blurb: "MySQL and MongoDB database design for an e-bike charging service.",
    description:
      "Designed a database for an e-bike charging service at metro stations, built as both a relational MySQL schema and MongoDB collections. Covers users, bookings, chargers, charging sessions, payments, subscriptions, and technicians.",
    tags: ["Database Design", "Data Engineering"],
    stack: ["MySQL", "MongoDB", "Python", "SQLAlchemy", "PyMongo", "Pandas", "Matplotlib"],
    highlights: [
      "Modeled 11 related tables in MySQL Workbench and exported the ER diagram and schema.",
      "Wrote ten SQL queries covering joins, aggregates, nested and correlated subqueries, EXISTS, ALL, and UNION.",
      "Mirrored the model as 11 MongoDB collections and queried both databases from Python notebooks.",
    ],
    repo: "https://github.com/harish2412/ev-charging-database",
    images: ["/images/EVCharging.png"],
  }
];
