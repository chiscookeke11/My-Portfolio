export const services = [
    {
        id: "landing-page",
        name: "Landing Page Development",
        summary: "A focused, responsive single-page website for a product, service, or campaign.",
        deliverables: ["Responsive single-page layout", "Contact or call-to-action section", "Basic on-page SEO"],
        price: 100,
    },
    {
        id: "business-website",
        name: "Business Website",
        summary: "A professional website for a business, with up to five pages.",
        deliverables: ["Up to 5 responsive pages", "Contact form or contact links", "Basic on-page SEO"],
        price: 250,
    },
    {
        id: "full-stack-app",
        name: "Full-stack Web Application",
        summary: "A defined MVP with a frontend and backend working together.",
        deliverables: ["Frontend application", "Backend and API integration", "One agreed core workflow"],
        price: 600,
    },
    {
        id: "backend-api",
        name: "Backend / API Development",
        summary: "A backend service with REST endpoints for one clearly scoped use case.",
        deliverables: ["REST API implementation", "Input validation and error handling", "Endpoint documentation"],
        price: 200,
    },
    {
        id: "ai-ml-integration",
        name: "AI / ML Integration",
        summary: "One AI or machine-learning feature integrated into an existing application.",
        deliverables: ["One agreed AI/ML feature", "Application integration", "Basic usage documentation"],
        price: 250,
    },
    {
        id: "rag-app",
        name: "RAG Application",
        summary: "A document-based question-answering application with retrieval and chat.",
        deliverables: ["Document ingestion", "Retrieval and answer generation", "Basic chat interface"],
        price: 500,
    },
    {
        id: "ai-agent",
        name: "AI Agent Development",
        summary: "A task-focused AI agent with a defined workflow and tools.",
        deliverables: ["One task-focused agent", "Agreed tool integrations", "Basic testing and handover notes"],
        price: 400,
    },
    {
        id: "consultation",
        name: "Technical Consultation",
        summary: "A 60-minute session to discuss a technical challenge, architecture, or project direction.",
        deliverables: ["One 60-minute online session", "Discussion of one main topic", "Brief action points"],
        price: 30,
    },
] as const;

export type ServiceId = (typeof services)[number]["id"];
