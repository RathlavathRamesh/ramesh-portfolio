export type Project = {
  id: "radar" | "voice" | "ego" | "raksha";
  name: string;
  area: string;
  intro: string;
  tools: string[];
  context: string;
  work: string;
  result: string;
  flow: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "radar",
    name: "Frontier AI Radar",
    area: "Multi-agent research",
    intro:
      "I led a three-person team building a 12-agent research platform. It won Centific’s hackathon and went into internal use.",
    tools: ["LangGraph", "FastAPI", "Next.js", "PostgreSQL"],
    context:
      "A new model announcement can contain dozens of claims. Our team needed a way to follow releases and check the evidence without reading every release note.",
    work: "I led a three-person team building a 12-agent pipeline with over 25 tools. I built the verification agent using semantic search, and added persistent state so the pipeline can remember earlier runs and continue when a tool fails.",
    result:
      "We took first place among 20 teams in Centific’s AI Data Factory hackathon. I led the internal rollout, with briefings delivered by email and PDF, a web dashboard and voice follow-ups.",
    flow: ["Research feeds", "Agent orchestration", "Evidence check", "Daily digest"],
    repo: "https://github.com/DevaAgulla/Frontier-AI-Radar",
  },
  {
    id: "voice",
    name: "Real-time AI Counselor",
    area: "Conversational AI",
    intro:
      "A voice-enabled avatar that answers questions using retrieved context. I cut response time from 4–5 seconds to under 2.",
    tools: ["Pipecat", "LiveKit", "Azure Speech", "Unreal Engine"],
    context:
      "Four to five seconds of silence after each question made talking to the counselor feel unnatural. The avatar also needed to keep its speech, gestures and lip movements in sync.",
    work: "At Centific I worked on the path from speech recognition to a spoken answer. I optimized retrieval and model inference, using LangGraph to coordinate responses based on the relevant documents.",
    result:
      "I brought end-to-end response time below two seconds. The avatar speaks answers with synchronized lip movements and gestures.",
    flow: ["Live audio", "Speech to text", "Retrieval + GPT", "Voice + avatar"],
  },
  {
    id: "ego",
    name: "Ego-45M",
    area: "Language modeling",
    intro:
      "A 45-million-parameter language model built from scratch in PyTorch, from the tokenizer to a hosted inference demo.",
    tools: ["PyTorch", "FlashAttention 2", "Hugging Face"],
    context:
      "I wanted to understand what happens between a text sample and the next token a language model predicts. Building the training stack let me follow that path directly.",
    work: "I implemented byte-pair tokenization, causal multi-head attention, feed-forward blocks and the training loop. I used FineWeb-Edu for training and FlashAttention 2 on NVIDIA H200 GPUs.",
    result:
      "I wrote the weight mapping needed to convert checkpoints and deployed an inference demo on Hugging Face Spaces. The training code is available on GitHub.",
    flow: ["FineWeb-Edu", "BPE tokens", "Transformer", "Next token"],
    repo: "https://github.com/Prayanshuthakur/EGO1",
  },
  {
    id: "raksha",
    name: "Raksha Setu",
    area: "Applied AI",
    intro:
      "A disaster response prototype that flags questionable reports and retrieves relevant guidance for review.",
    tools: ["Python", "Flask", "Gemini", "RAG"],
    context:
      "During an emergency, incoming reports can be incomplete or contradictory. The challenge was to organize those reports and surface useful reference material together.",
    work: "I worked on report assessment with Gemini, incident triage and a retrieval pipeline for safety protocols. The prototype puts the report and supporting information in one workflow.",
    result:
      "We built the prototype for the OpenAI Buildathon. Its outputs are intended for human review.",
    flow: ["Incident report", "Claim assessment", "Protocol search", "Review"],
    repo: "https://github.com/RathlavathRamesh/OPENAI-NXTWAE-BUILDATHON",
  },
];
