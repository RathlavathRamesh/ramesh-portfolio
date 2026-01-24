import {
    SiPython, SiPytorch, SiHuggingface, SiOpenai, SiLangchain,
    SiPandas, SiNumpy, SiScikitlearn, SiFastapi, SiDocker,
    SiGit, SiGithub, SiPostman, SiAmazon, SiLinux
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const skills = {
    "Core AI/ML": [
        { name: "Python", icon: SiPython },
        { name: "PyTorch", icon: SiPytorch },
        { name: "Transformers", icon: SiHuggingface }, // Using HF icon as proxy
        { name: "Scikit-learn", icon: SiScikitlearn },
        { name: "NumPy", icon: SiNumpy },
        { name: "Pandas", icon: SiPandas },
    ],
    "GenAI & LLMs": [
        { name: "OpenAI API", icon: SiOpenai },
        { name: "LangChain", icon: SiLangchain },
        { name: "Hugging Face", icon: SiHuggingface },
        { name: "RAG Systems", image: "/Assets/rag-icon.png" },
        { name: "Vector DBs", image: "/Assets/vector-icon.png" },
        { name: "LLM Fine-tuning", image: "/Assets/project-ai.jpg" }, // Placeholder
    ],
    "Deployment & Tools": [
        { name: "FastAPI", icon: SiFastapi },
        { name: "Docker", icon: SiDocker },
        { name: "AWS", icon: SiAmazon },
        { name: "Git", icon: SiGit },
        { name: "Linux", icon: SiLinux },
        { name: "VS Code", icon: VscVscode },
    ],
};
