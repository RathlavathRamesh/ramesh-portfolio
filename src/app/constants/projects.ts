export const projects = [
    {
        title: "Ego-45M: Custom LLM from Scratch",
        description:
            "Architected, trained, and deployed a 45M parameter GPT-2 style language model. Implemented custom Transformer modules (Pre-LN, Fused Attention) in PyTorch, trained on FineWeb-Edu, and deployed to Hugging Face Spaces.",
        tech: ["PyTorch", "Hugging Face", "CUDA", "Transformers"],
        live: "https://huggingface.co/spaces/RameshRathod/ego-45m-model",
        github: "https://github.com/Prayanshuthakur/EGO1",
        image: "/Assets/GptModel.png", // Custom architecture diagram
    },
    {
        title: "AI-Powered Personalized Learning Path Generator (MCP)",
        description:
            "Developed a personalized roadmap generator using Python & Streamlit, leveraging OpenAI's GPT API to build tailored learning journeys based on user skill goals.",
        tech: ["Python", "Streamlit", "OpenAI", "LangChain"],
        live: "https://mcp-personal-ai.vercel.app/",
        github: "https://github.com/RathlavathRamesh/MCP-PIDREAM-STREAMLITE-APP",
        image: "/Assets/project-ai.jpg",
    },
    {
        title: "Raksha Setu: AI Disaster Response System",
        description:
            "A Smart Disaster Management Platform featuring an AI Veracity Judge (Gemini 2.5) to detect fake news, a RAG pipeline for retrieval of safety protocols, and automated incident triage. Built for the OpenAI Buildathon.",
        tech: ["GenAI", "RAG", "Flask", "Gemini 2.5"],
        live: "https://openai-nxtwae-buildathon.vercel.app/",
        github: "https://github.com/RathlavathRamesh/OPENAI-NXTWAE-BUILDATHON",
        image: "/Assets/raksha_setu_image.png",
    },

];


//  {
//         title: "Stock Trend Analyzer with RAG (LangChain)",
//         description:
//             "A RAG-based stock analysis tool that retrieves relevant financial articles and provides LLM-powered insights. Built using LangChain & Vector DB. Deployment in progress.",
//         tech: ["LangChain", "Pandas", "OpenAI", "Vector DB"],
//         live: "",
//         github: "https://github.com/RathlavathRamesh/StockTrendAnalyzer",
//         image: "/Assets/project-rag.jpg",
//     },
//  {
//         title: "Book Hub (Goodreads Clone)",
//         description:
//             "A feature-rich book library app with secure login, bookshelf filters, book ratings, and REST API integration. Designed to match Figma mockups.",
//         tech: ["React", "JavaScript", "CSS", "API"],
//         live: "",
//         github: "",
//         image: "/Assets/project-bookhub.jpg",
//     },