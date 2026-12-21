// Services, ways to work together, production principles, process and FAQ.
import type { ServiceId } from "./projects";

export interface Service {
  id: ServiceId;
  title: string;
  outcome: string;
  includes: string[];
  tools: string[];
  /** Project slug that proves this service (hidden if the project isn't built). */
  proof?: string;
  icon: "agent" | "rag" | "flow" | "scrape" | "app";
}

export const services: Service[] = [
  {
    id: "ai-agents",
    title: "AI Agents & In-App Assistants",
    outcome: "AI that does real tasks inside your product. A person approves the important steps.",
    includes: ["Agents that use tools", "Assistants inside your app", "Voice and file input", "Human review before changes"],
    tools: ["OpenAI", "Claude", "Gemini", "Next.js", "TypeScript"],
    proof: "scopenote",
    icon: "agent",
  },
  {
    id: "rag",
    title: "Chatbots That Know Your Data (RAG)",
    outcome: "Chatbots and search that answer only from your own documents or database, so answers stay correct.",
    includes: ["Chat with your documents", "Search by meaning", "Automatic data updates", "Collect leads in chat"],
    tools: ["Supabase pgvector", "PostgreSQL", "Embeddings", "n8n"],
    proof: "haven-estates",
    icon: "rag",
  },
  {
    id: "automation",
    title: "AI Workflow Automation",
    outcome: "Connect your CRM, email, sheets and Slack. AI handles the repeated steps in between.",
    includes: ["n8n workflows", "Connections between your apps", "Tasks that run on a schedule", "Alerts when something fails"],
    tools: ["n8n", "REST & GraphQL", "Google Workspace", "Slack"],
    proof: "haven-estates",
    icon: "flow",
  },
  {
    id: "scraping",
    title: "Scraping & Data Pipelines",
    outcome: "Collect data from websites and APIs on a schedule. It arrives clean, in a database your team can use.",
    includes: ["Scrapers that run on a schedule", "Cleaning and removing duplicates", "Saving to your database", "Reports and alerts"],
    tools: ["Python", "Playwright", "Selenium", "n8n", "PostgreSQL"],
    proof: "data-pipeline",
    icon: "scrape",
  },
  {
    id: "web",
    title: "Full-Stack AI Web Apps",
    outcome: "Dashboards, portals and full AI products, from the first version to a live, fast app.",
    includes: ["First versions for founders", "Internal tools and dashboards", "Client portals", "Websites built for search"],
    tools: ["React", "Next.js", "Ruby on Rails", "NestJS", "Tailwind CSS"],
    proof: "architect-ai",
    icon: "app",
  },
];

export const engagements = [
  {
    title: "Automation Sprint",
    body: "I automate one workflow from start to finish, then test it and write the docs.",
    typical: "Typically 1–2 weeks",
  },
  {
    title: "Custom Build",
    body: "I build an AI agent, assistant or full app for you, and launch it.",
    typical: "Typically 2–6 weeks",
  },
  {
    title: "Monthly Retainer",
    body: "Each month, I check, fix and improve your automations and AI features.",
    typical: "Ongoing, cancel anytime",
  },
];

/** Trust signals: how systems are built to survive production. */
export const principles = [
  { title: "Answers from your data", body: "The AI only answers from your data, so it does not make up prices or facts.", seen: "haven-estates" },
  { title: "A person approves big changes", body: "The AI suggests changes. A person accepts them before anything important changes.", seen: "scopenote" },
  { title: "A backup when AI is slow", body: "If an AI service is slow or down, a backup model or a retry keeps things working.", seen: "scopenote" },
  { title: "Checked on the server", body: "The server checks every change before it saves it.", seen: "architect-ai" },
  { title: "Keys and data stay private", body: "Secret keys never reach the browser. Each account only sees its own data.", seen: "scopenote" },
  { title: "Tested and documented", body: "Tests cover the risky parts. You also get written docs, so your team can take over.", seen: "scopenote" },
];

export const process = [
  { title: "15-min call", body: "You tell me which task takes your team the most time. No preparation needed." },
  { title: "Plan & fixed price", body: "I study the task, pick the right tools and send you a fixed price." },
  { title: "Build with weekly demos", body: "You see working software every week, so there are no surprises." },
  { title: "Launch & handoff", body: "I launch it, watch it and write the docs. A monthly plan is optional." },
];

export const faqs = [
  {
    q: "What kind of AI systems do you build?",
    a: "I build AI agents that do real tasks, assistants inside your app and chatbots that answer from your own data (RAG). I also build n8n automations, web scrapers, data pipelines and full web apps.",
  },
  {
    q: "How long does a project take?",
    a: "A focused automation usually takes 1–2 weeks. A custom AI app or agent usually takes 2–6 weeks. For reference, Scopenote shipped in 1 week and Haven Estates and Architect.ai in 3 weeks each.",
  },
  {
    q: "How much does it cost?",
    a: "Every project gets a fixed price after a free 15-minute call. You know the full cost before any work starts.",
  },
  {
    q: "How do you stop the AI from making things up?",
    a: "The AI only answers from your own data (this is called RAG). It can only do what it is allowed to do, a person approves important changes, and the risky parts are tested. In Haven Estates, every property the assistant shows is read from the database.",
  },
  {
    q: "Can you work with the tools we already use?",
    a: "Yes. I can connect your CRM, database, email, Google Workspace, Slack and most other tools. I usually use n8n or a small custom service.",
  },
  {
    q: "Is our data secure?",
    a: "API keys stay on the server, each account only sees its own data, and systems can run on your own infrastructure. I'm happy to sign an NDA before we start.",
  },
  {
    q: "What happens after launch?",
    a: "You get the code, documentation and a handoff session. If you want ongoing help, a monthly retainer covers monitoring, fixes and new automations.",
  },
  {
    q: "What time zone do you work in?",
    a: "I'm based in Pakistan and have worked with clients in the US and the UK. I work during my clients' business hours, US first and then UK. Calls happen during your day, and you get a written update every evening.",
  },
  {
    q: "Are you open to full-time roles?",
    a: "Yes. Alongside client work, I'm open to full-time remote roles as a full-stack or AI engineer.",
  },
];
