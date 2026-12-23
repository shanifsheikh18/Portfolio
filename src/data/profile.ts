// Single source of truth for portfolio content.
// The page, the structured data (JSON-LD) and llms.txt all read from here,
// so update your details in this one file.
import profileImg from "../assets/shanif-sheikh.png";

export const profile = {
  name: "Shanif Nadeem",
  jobTitle: "AI & Full-Stack Engineer",
  headline: "AI agents, automation and full-stack web apps",
  /** Canonical one-line bio: reused in structured data and llms.txt. */
  description:
    "Shanif Nadeem is an AI and full-stack engineer with 5 years of experience building AI agents, RAG assistants, n8n automations, data pipelines and full-stack web apps for teams in the US and UK.",
  /** Short version for Google results and link previews. Keep it under 125 characters. */
  metaDescription:
    "Shanif Nadeem builds AI agents, chatbots, automations and web apps for teams in the US and UK. 5 years of experience.",
  image: profileImg,
  email: "shanifsheikh.18@gmail.com",
  location: "Pakistan",
  yearsExperience: 5,
  workingHours: "Hours set around US clients first, then UK clients",
  /** Google Calendar booking page. Leave "" to fall back to an email link. */
  bookingUrl: "",
  /** Resume PDF in public/ (path without the deploy base). Leave "" to fall back to an email request. */
  resumeUrl: "Shanif-Nadeem-Resume.pdf",
  openToRoles: true,
  about: [
    "Hi, I'm Shanif. I'm an AI engineer from Pakistan with 5 years of experience building websites and apps.",
    "I started coding at university, and I have been building things ever since. Today, I mostly build AI tools for businesses. For example, I built a chatbot that helps hospital staff find answers in their own guidelines. I also build tools that write reports and move data between apps automatically.",
    "Working with me is simple. We talk first, and I explain everything in plain words. You see real progress every week. I have worked with clients in the US and the UK. I work during their business hours.",
    "I am also open to full-time remote roles as an AI Engineer. I enjoy work that tries new ideas and connects new tools.",
    "Outside work, I like gaming and exploring, whether it's a new piece of tech or a new place.",
  ],
  /** Short facts shown under the About text, for people who skim. */
  quickFacts: ["Based in Pakistan", "5 years of experience", "US & UK clients", "Open to AI Engineer roles"],
  // Leave url empty ("") to hide a link until you have it.
  socials: {
    x: "",
    github: "https://github.com/shanifsheikh18",
    linkedin: "https://www.linkedin.com/in/shanif-nadeem-62096b228",
    instagram: "",
  },
};

export interface Role {
  title: string;
  /** e.g. "Contract" or "Self-employed" */
  type: string;
  company: string;
  location: string;
  start: string;
  end: string;
  /** One line: what the company or practice does and the scope of the role. */
  summary: string;
  /** Outcome first, then how, then the tools. */
  description: string[];
  stack: string[];
  /** Case-study slugs to link from this role. */
  projects?: string[];
  /** Independent work isn't an employer in structured data. */
  independent?: boolean;
}

export const experience: Role[] = [
  {
    title: "Senior Software Engineer",
    type: "Contract",
    company: "DeltaLabs",
    location: "Remote",
    start: "Sep 2023",
    end: "Present",
    summary:
      "Contract engineer on a clinical decision-support platform used by hospital systems (healthcare SaaS, HIPAA-regulated). The client is under NDA.",
    description: [
      "Built a RAG assistant that answers clinicians' questions from their hospital's own guidelines. It links to the exact section it used and never sends patient identifiers to the AI.",
      "Designed the indexing pipeline behind it. Content is split into chunks, embedded and re-indexed automatically when it changes. Switching AI providers takes one config change.",
      "Built an AI content studio where a Claude agent drafts full clinical pathways and documents, showing its plan as it works.",
      "Redesigned how AI jobs run, with separate queues, streamed responses and limited retries. Long AI tasks no longer slow down the rest of the app.",
      "Automated antibiogram imports, using AI to turn hospitals' CSV files into structured antibiotic-sensitivity data.",
      "Built features across the Ruby on Rails and GraphQL backend and the React frontends, including authentication with Devise and JWT.",
    ],
    stack: ["Ruby on Rails", "GraphQL", "React", "Claude", "Embeddings", "Sidekiq", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "AI & Full-Stack Engineer",
    type: "Self-employed",
    company: "Independent",
    location: "Remote",
    start: "Jan 2022",
    end: "Present",
    summary: "I design and build AI agents, RAG assistants, automations and web apps for clients, and my own products.",
    description: [
      "Shipped Scopenote in 1 week, with 182 automated tests. It is an AI agent that writes insurance claim reports from voice notes and photos.",
      "Built Haven Estates, a property site with AI search and a RAG chatbot. A 52-node n8n workflow makes new listings searchable within 15 minutes.",
      "Built Architect.ai in 3 weeks. It is a browser floor-plan editor where you can edit by typing or upload a drawing for Gemini to read.",
      "Delivered client web apps in React and Ruby on Rails, from first requirements to launch on Render and Vercel. This included payments and real-time features.",
      "Reduced page load times by up to 40% on client apps.",
    ],
    stack: ["React", "Next.js", "Ruby on Rails", "n8n", "Gemini", "Supabase", "PostgreSQL"],
    projects: ["scopenote", "haven-estates", "architect-ai"],
    independent: true,
  },
];

export const education = [
  {
    degree: "BS Computer Science",
    school: "The University of Lahore",
    start: "Sep 2019",
    end: "June 2023",
  },
];

export const skills = {
  "Languages": ["TypeScript", "JavaScript", "Ruby", "Python", "SQL"],
  "AI & automation": ["AI agents & tool calling", "RAG", "Embeddings & vector search", "OpenAI", "Claude", "Gemini", "n8n", "Speech-to-text", "Data pipelines", "Web scraping (Playwright, Selenium)"],
  "Frontend": ["React", "Next.js", "Astro", "Tailwind CSS", "Vite", "Zustand"],
  "Backend & data": ["Ruby on Rails", "Node.js", "NestJS", "FastAPI", "GraphQL", "Sidekiq", "PostgreSQL", "Supabase", "MySQL", "SQLite", "Prisma", "Drizzle"],
  "Practices": ["System design", "Automated testing (Vitest)", "Data privacy & security", "Git"],
};

export const allSkills = Object.values(skills).flat();
