export const profile = {
  name: 'Briva Puri',
  initials: 'BP',
  email: '', // Add a professional email address before publishing.
  github: 'https://github.com/buildsbybriva',
  linkedin: 'https://www.linkedin.com/in/briva-puri/',
  photo: '/briva-portrait.png',
  college: 'St. Francis Institute of Technology',
  location: 'Mumbai, India',
  education: 'ECS · B.Tech 2028',
  about: 'Backend engineering and intelligent automation. I enjoy building systems, exploring new technologies, and turning ideas into working products.',
};

export const projects = [
  {
    id: 'archer', name: 'ARCHER', subtitle: 'Enterprise AI Knowledge Assistant', status: 'In development',
    description: 'A secure knowledge assistant that makes internal organisational information searchable through permission-aware retrieval.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Sentence Transformers', 'JWT'],
    detail: 'ARCHER brings document ingestion, semantic retrieval and access-aware responses into one backend system. Its current foundation includes authentication and authorisation, document processing and retrieval components.',
    flow: ['Documents', 'Processing', 'Embeddings', 'Vector search', 'Access check', 'Response'],
    next: ['OCR ingestion', 'Redis integration', 'Dockerisation', 'Cloud deployment'],
  },
  {
    id: 'eigen', name: 'EIGEN', subtitle: 'Business Automation', status: 'Under progress',
    description: 'An initiative exploring how APIs, business logic and AI can connect everyday operations into reliable workflows.',
    tags: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'LLM APIs'],
    detail: 'EIGEN is being shaped around modular business workflows: receive an event, process information, apply business rules, connect tools and verify the outcome. It is an ongoing initiative, not a finished automation platform.',
    flow: ['Trigger', 'Process', 'Business logic', 'Tool execution', 'Verification'],
    next: ['Email automation', 'Information extraction', 'Approval workflows', 'Event-driven orchestration'],
  },
  {
    id: 'forge', name: 'FORGE', subtitle: 'AI Workflow Execution Engine', status: 'Under progress',
    description: 'A proposed execution engine for turning natural-language objectives into structured, verifiable workflows.',
    tags: ['Python', 'FastAPI', 'LLM APIs', 'Tool calling', 'Agent orchestration'],
    detail: 'FORGE explores a planner-and-executor architecture: break an objective into tasks, route work to specialised agents, execute tools and validate the result. The concept is still being developed.',
    flow: ['Objective', 'Planner', 'Task graph', 'Execution', 'Validation'],
    next: ['Persistent task state', 'Retry policies', 'Agent observability', 'Human-in-the-loop review'],
  },
];
