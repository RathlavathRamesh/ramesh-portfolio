// constants/experiences.ts
import { SiCentos, SiNextdotjs, SiMongodb } from "react-icons/si";
import { IconType } from "react-icons";

export interface Experience {
  iconUrl: string;
  title: string;
  institution: string;
  duration: string;
  description: string[];
}

export const experiences: Experience[] = [
  {
    iconUrl: "/Assets/Centific_logo.jpeg",
    title: "Associate AI Engineer – Full-time",
    institution: "Centific (Formerly PacteraEDGE), Chennai",
    duration: "Oct 2024 – Present",
    description: [
      "Training and optimizing LLMs, VLMs, and Deep Learning models using on-premise GPU infrastructure.",
      "Developed offline LLM inference pipelines using Ollama and Hugging Face for secure environments.",
      "Integrated MLflow for model fine-tuning, real-time metric logging, and experiment tracking.",
      "Developed execution monitoring tools with structured logs and AI pipeline flow tracking.",
      "Designed and built backend APIs to manage deployment triggers, model execution, and logging flows.",
    ]
  },
  {
    iconUrl: "/Assets/nexocide_logo.png",
    title: "Software Engineer Intern",
    institution: "NEXOCIDE PRIVATE LIMITED, Remote",
    duration: "Mar 13, 2024 – Jun 29, 2024",
    description: [
      "Engaged in core software development cycles, focusing on scalable backend architecture and API design.",
      "Optimized database queries and data flow for real-time applications using Node.js and MongoDB.",
      "Collaborated on system deployment pipelines and participated in rigorous code reviews.",
      "Integrated secure authentication protocols and managed cloud-based data storage solutions.",
    ]
  },
  {
    iconUrl: "/Assets/nxtwave_logo.png",
    title: "AI & Machine Learning Trainee",
    institution: "NxtWave CCBP 4.0 (Parallel to RGUKT Basar)",
    duration: "June 2021 – Present",
    description: [
      "Specialized track focused on Data Science, Machine Learning, and Deep Learning foundations.",
      "Mastered Python for Data Analysis (Pandas, NumPy) and built predictive models using Scikit-learn.",
      "Gained deep theoretical and practical knowledge of Neural Networks and Backpropagation logic.",
      "Solved 500+ algorithmic problems on coding platforms to strengthen Data Structures & Algorithms proficiency.",
      "Continuously exploring advanced Generative AI architectures and Agentic Systems.",
    ]
  },
];
