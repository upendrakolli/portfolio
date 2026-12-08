// All site content lives here. Edit this file to update the portfolio;
// the components only handle layout.

export const profile = {
  name: "Kolli Upendra",
  role: "Machine Learning Engineer",
  company: "CodeRythm Technologies",
  summary:
    "I build RAG pipelines, voice assistants and evaluation systems for AI products, from retrieval and embeddings to real-time speech.",
  about:
    "Machine Learning Engineer with hands-on experience developing AI-powered applications: RAG pipelines, personalized learning systems, AI interview platforms, voice-enabled and multimodal solutions, and RAGAS-based evaluation. I care about applying AI/ML to real problems and shipping practical end-to-end systems.",
  email: "upendrakolli15@gmail.com",
  linkedin: "https://www.linkedin.com/in/kolli-upendra-a2624b24a",
  github: "", // add your GitHub profile URL to show the link
  resume: "/resume.pdf",
  // Formspree (or similar) endpoint, e.g. "https://formspree.io/f/xxxxabcd".
  // Leave empty to hide the contact form and show email + LinkedIn only.
  formEndpoint: "",
};

export type Art = "channels" | "interview" | "journey" | "charge";

export const projects: {
  id: string;
  name: string;
  tagline: string;
  kind: string;
  problem: string;
  built: string[];
  tech: string[];
  art: Art;
}[] = [
  {
    id: "dotai",
    name: "DotAI",
    tagline: "One AI assistant for Web, WhatsApp, Telegram and Messenger.",
    kind: "AI assistant platform",
    problem:
      "Lets businesses talk to their customers across Web, WhatsApp, Telegram and Messenger through one AI assistant.",
    built: [
      "Implemented voice support (STT/TTS) for the assistant.",
      "Developed a multimodal embedding pipeline to process diverse data types.",
      "Implemented RAGAS-based evaluation to monitor and improve RAG pipeline performance.",
    ],
    tech: ["RAG", "Multimodal embeddings", "RAGAS", "STT", "TTS"],
    art: "channels",
  },
  {
    id: "intervyoo",
    name: "Intervyoo",
    tagline: "AI-run interviews that evaluate candidates automatically.",
    kind: "AI-powered interview platform",
    problem:
      "Conducts interactive interviews and automates candidate evaluation.",
    built: [
      "Engineered AI interview room creation using LiveKit.",
      "Integrated dynamic interview question retrieval from Supabase.",
      "Implemented real-time voice using speech-to-text and text-to-speech.",
    ],
    tech: ["LiveKit", "Supabase", "STT", "TTS"],
    art: "interview",
  },
  {
    id: "evolution-u",
    name: "Evolution U",
    tagline: "Personalized learning journeys powered by RAG.",
    kind: "AI-powered learning platform",
    problem:
      "Generates personalized learning journeys from each learner's question interactions and evaluation scores.",
    built: [
      "Built and integrated the RAG pipeline that retrieves relevant learning content and tailors each journey to learner performance.",
    ],
    tech: ["RAG", "Embeddings", "LLMs"],
    art: "journey",
  },
  {
    id: "chargemeter",
    name: "ChargeMeter",
    tagline: "A voice and text assistant for EV drivers.",
    kind: "AI-powered EV assistant",
    problem:
      "Helps EV drivers find vehicle and charging information by text or voice.",
    built: [
      "Developed the core RAG pipeline behind the chatbot for accurate retrieval.",
      "Integrated STT and TTS for hands-free interaction.",
    ],
    tech: ["RAG", "STT", "TTS"],
    art: "charge",
  },
];

export const timeline = [
  {
    when: "2025 – now",
    title: "Machine Learning Engineer",
    place: "CodeRythm Technologies",
    detail:
      "Building AI products end to end: RAG pipelines, multimodal embeddings, RAGAS evaluation, and real-time voice with LiveKit, STT and TTS across DotAI, Intervyoo, Evolution U and ChargeMeter.",
  },
  {
    when: "2022 – 2024",
    title: "MCA, Data Science",
    place: "KL Deemed to be University, Guntur",
    detail: "CGPA 9.45",
  },
  {
    when: "2019 – 2022",
    title: "B.Sc. Computer Science",
    place: "Andhra Loyola College, Vijayawada",
    detail: "CGPA 7.57",
  },
];

export const skills = [
  { group: "AI / ML", items: ["Machine Learning", "RAG", "LLMs", "Embeddings", "Multimodal AI", "RAGAS"] },
  { group: "AI & voice", items: ["Gemini", "STT", "TTS", "LiveKit"] },
  { group: "Frameworks", items: ["LangChain", "TensorFlow", "Scikit-learn", "OpenCV"] },
  { group: "Languages", items: ["Python", "SQL"] },
  { group: "Backend & APIs", items: ["FastAPI", "REST APIs"] },
  { group: "Databases", items: ["Qdrant", "Supabase", "MongoDB", "Redis"] },
  { group: "Cloud & DevOps", items: ["GCP", "Vertex AI", "Docker", "Jenkins"] },
  { group: "Version control", items: ["Git", "GitHub", "GitLab"] },
];

// Stations on the hero pipeline graphic.
export const pipeline = [
  { name: "Query", sub: "Voice or text" },
  { name: "Speech to text", sub: "STT" },
  { name: "Embed", sub: "Multimodal vectors" },
  { name: "Retrieve", sub: "Qdrant" },
  { name: "Generate", sub: "Gemini + LangChain" },
  { name: "Text to speech", sub: "TTS" },
  { name: "Answer", sub: "Web, WhatsApp, Telegram" },
];

// Chatbot widget settings.
export const chat = {
  name: "Ask about Upendra",
  greeting:
    "Hi! Ask me anything about Upendra. I'll open the right part of the page for you and explain it here.",
  suggestions: [
    "What projects did he do?",
    "Tell me about Intervyoo",
    "What's his tech stack?",
    "How do I contact him?",
  ],
};

// Sections the chatbot can scroll to (must match section ids on the page).
export const sections = ["top", "projects", "pipeline", "experience", "skills", "contact"] as const;
