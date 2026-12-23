// Case studies shown on the home page and at /projects/<slug>/.
// Images live in src/assets/projects/<slug>/ (optimized at build time).
// Videos live in public/projects/<slug>/<name>.mp4 with a <name>.jpg poster.
import type { ImageMetadata } from "astro";

import aCover from "../assets/projects/architect-ai/cover.jpg";
import aEditor from "../assets/projects/architect-ai/full-01-editor-cedar-ridge.jpg";
import aLanding from "../assets/projects/architect-ai/full-02-landing-hero.jpg";
import aDrag from "../assets/projects/architect-ai/full-03-draw-drag-wall.jpg";
import aGenerate from "../assets/projects/architect-ai/full-04-generate-result.jpg";
import aShared from "../assets/projects/architect-ai/full-05-shared-view.jpg";
import aEngine from "../assets/projects/architect-ai/full-06-one-engine.jpg";
import aDashboard from "../assets/projects/architect-ai/full-07-dashboard.jpg";
import aAlder from "../assets/projects/architect-ai/full-08-editor-the-alder.jpg";
import aSplitChat from "../assets/projects/architect-ai/split-04-chat.jpg";
import aSplitUpload from "../assets/projects/architect-ai/split-05-upload.jpg";
import aSplitExport from "../assets/projects/architect-ai/split-06-export.jpg";
import aSplitMove from "../assets/projects/architect-ai/split-03-move-room.jpg";
import aUploadSource from "../assets/projects/architect-ai/the-alder-upload-source.png";
import aSheet from "../assets/projects/architect-ai/linden-house-plan-sheet.png";
import aPhone1 from "../assets/projects/architect-ai/phone-01-m-landing-1.png";
import aPhone2 from "../assets/projects/architect-ai/phone-02-m-how-it-works-1.png";
import aPhone3 from "../assets/projects/architect-ai/phone-05-m-who-its-for-1.png";

import hCover from "../assets/projects/haven-estates/cover.jpg";
import hCoverHover from "../assets/projects/haven-estates/cover-hover.jpg";
import hHome from "../assets/projects/haven-estates/desktop-home-hero.jpg";
import hFiltered from "../assets/projects/haven-estates/desktop-properties-filtered-riyadh.jpg";
import hDetail from "../assets/projects/haven-estates/desktop-property-detail.jpg";
import hSearch from "../assets/projects/haven-estates/desktop-hero-search-results.jpg";
import hChat from "../assets/projects/haven-estates/chat-scroll-0.jpg";
import hChatContact from "../assets/projects/haven-estates/chat-contact-filled.jpg";
import hN8n from "../assets/projects/haven-estates/n8n-workflow-overview.png";
import hN8nSync from "../assets/projects/haven-estates/n8n-section-b-embedding-sync.png";
import hN8nAgent from "../assets/projects/haven-estates/n8n-section-c-chat-agent.png";
import hN8nSearch from "../assets/projects/haven-estates/n8n-section-e-hero-search.png";
import hMobile1 from "../assets/projects/haven-estates/mobile-home-hero.jpg";
import hMobile2 from "../assets/projects/haven-estates/mobile-properties-filtered-riyadh.jpg";
import hMobile3 from "../assets/projects/haven-estates/mobile-property-detail.jpg";

import sCover from "../assets/projects/scopenote/cover.jpg";
import sCoverHover from "../assets/projects/scopenote/cover-hover.jpg";
import sDesk from "../assets/projects/scopenote/desktop-desk.jpg";
import sSafeguards from "../assets/projects/scopenote/desktop-safeguards.jpg";
import sClaims from "../assets/projects/scopenote/claims-list.jpg";
import sFiles from "../assets/projects/scopenote/studio-files-attached.jpg";
import sReading from "../assets/projects/scopenote/studio-reading-files.jpg";
import sAnswer from "../assets/projects/scopenote/studio-answer-card.jpg";
import sPlan from "../assets/projects/scopenote/studio-plan-ready.jpg";
import sWriting from "../assets/projects/scopenote/studio-writing-report.jpg";
import sWorkspace from "../assets/projects/scopenote/workspace-new-report.jpg";
import sTracked from "../assets/projects/scopenote/tracked-change-inline.jpg";
import sSuggestion from "../assets/projects/scopenote/ask-ai-suggestion.jpg";
import sExport from "../assets/projects/scopenote/export-menu.jpg";
import sReportPage from "../assets/projects/scopenote/report-page-2.jpg";
import sDark from "../assets/projects/scopenote/tracked-change-inline-dark.jpg";
import sClaimsDark from "../assets/projects/scopenote/claims-list-dark.jpg";
import sMobile1 from "../assets/projects/scopenote/mobile-home-hero.jpg";
import sMobile2 from "../assets/projects/scopenote/mobile-how-it-works.jpg";
import sMobile3 from "../assets/projects/scopenote/mobile-safeguards.jpg";

export type ServiceId = "ai-agents" | "rag" | "automation" | "scraping" | "web";

export interface Media {
  src: ImageMetadata;
  alt: string;
  /** wide: 16:10 screenshot · phone: tall phone screen · doc: page/sheet */
  layout?: "wide" | "phone" | "doc";
}

export interface ProjectSection {
  id: string;
  label: string;
  headline: string;
  body: string;
  /** Video name in public/projects/<slug>/ (no extension). */
  video?: string;
  images?: Media[];
}

export interface FlowStep {
  label: string;
  detail: string;
  kind: "input" | "ui" | "api" | "ai" | "automation" | "data" | "output" | "human";
}

export interface Project {
  slug: string;
  title: string;
  /** Short promise, shown in serif italic. */
  tagline: string;
  summary: string;
  kind: "Client project" | "Product I designed and built" | "Placeholder";
  year: string;
  industry: string;
  timeline: string;
  role: string;
  /** Product accent, used only in the case-study hero. */
  accent: string;
  cover?: ImageMetadata;
  coverHover?: ImageMetadata;
  coverAlt: string;
  /** Silent loop for the hero and card hover. */
  heroVideo?: string;
  film?: { name: string; seconds: number; uploadDate: string };
  problem: string;
  solution: string;
  results: string[];
  highlights: { value: string; label: string }[];
  services: ServiceId[];
  stack: string[];
  architecture: { steps: FlowStep[]; note: string };
  production: { title: string; body: string }[];
  sections: ProjectSection[];
  /** Drafts show in `astro dev` only and are never built for production. */
  draft?: boolean;
}

const allProjects: Project[] = [
  {
    slug: "scopenote",
    title: "Scopenote",
    tagline: "Walk the roof. The agent writes it up.",
    summary:
      "An AI agent for people who inspect property damage for insurance companies. It turns their voice notes and photos into a claim report in their own words. After that, every AI change waits for their approval.",
    kind: "Client project",
    year: "2026",
    industry: "Insurance · Property claims",
    timeline: "1 week",
    role: "Product design, AI agent, full-stack build, brand and marketing site",
    accent: "oklch(0.83 0.13 80)",
    cover: sCover,
    coverHover: sCoverHover,
    coverAlt: "Scopenote claim report with an AI change waiting for the adjuster's accept",
    heroVideo: "hero-loop",
    film: { name: "film", seconds: 80, uploadDate: "2026-11-13" },
    problem:
      "Insurance adjusters spend late nights turning voice notes and photos into claim reports. In 2025, US homeowners filed 835,058 hail claims (Verisk, via Leader's Edge), and each one needs a report.",
    solution:
      "I built an AI agent that writes the report from the adjuster's own notes and photos. It asks when something is missing, and every later change waits for the adjuster's approval.",
    results: [
      "A full draft from one inspection and one answered question",
      "0 AI changes made without the adjuster's approval",
      "Word and PDF files, with each photo in the right place",
      "Built in 1 week, with 182 automated tests",
    ],
    highlights: [
      { value: "0", label: "AI edits made without the adjuster's approval" },
      { value: "6", label: "Report sections written from the adjuster's notes and photos" },
      { value: "2", label: "Export formats, Word and PDF" },
      { value: "182", label: "Automated tests across agent, editor and exports" },
    ],
    services: ["ai-agents", "web"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TipTap", "SQLite", "Drizzle ORM", "LLM tool calling", "Speech-to-text", "React-PDF", "docx", "Zod", "Vitest"],
    architecture: {
      steps: [
        { kind: "input", label: "Inspection evidence", detail: "Voice memos, photos, PDFs, notes" },
        { kind: "ai", label: "Speech-to-text & vision", detail: "Timestamped transcripts, photo descriptions" },
        { kind: "ai", label: "Tool-calling agent", detail: "Files evidence, fills claim details, asks questions" },
        { kind: "data", label: "Report plan + SQLite", detail: "Claims, evidence and reports per account" },
        { kind: "ui", label: "Draft in the editor", detail: "TipTap report, written section by section" },
        { kind: "human", label: "Adjuster accepts", detail: "Every AI change is a tracked suggestion" },
        { kind: "output", label: "Word & PDF export", detail: "Blocked until all suggestions are resolved" },
      ],
      note: "If the main AI model is busy or slow, a backup model takes over. There is also a demo mode that replays prepared chats without calling any outside service.",
    },
    production: [
      { title: "Human approval by design", body: "In the report editor, the AI can only suggest changes. Nothing in the report changes until the adjuster accepts it." },
      { title: "Model fallback", body: "If the main AI model is busy or slow, a backup model takes over, so the adjuster does not have to wait." },
      { title: "Guardrails on wording", body: "The AI only describes what the photos and notes show. It never says if a claim is covered, denied or payable. Any wording that sounds like that is flagged." },
      { title: "Export gate", body: "The report cannot be exported until every suggestion is accepted or rejected. This stops half-checked reports from going out." },
      { title: "Scoped data", body: "Each account can only see its own claims and files." },
      { title: "Tested", body: "182 automated tests check the AI agent, the editor and both export formats." },
    ],
    sections: [
      {
        id: "studio",
        label: "AI Studio",
        headline: "Add the inspection files. The AI sorts them by area.",
        body: "A new claim opens as a chat, with a live preview of the report beside it. The adjuster adds all the files from the site visit. The AI reads the assignment, turns voice notes into text and describes each photo. It then puts each file in a folder for that area of the house. The missing claim details fill in as it finds them.",
        video: "03-ai-studio",
        images: [
          { src: sFiles, alt: "Five inspection files attached in the AI Studio chat" },
          { src: sReading, alt: "The agent listening to the memos and looking at the photos" },
        ],
      },
      {
        id: "asks",
        label: "Asks like a colleague",
        headline: "When something's missing, it asks.",
        body: "Most questions appear as cards with answers to choose from. The adjuster can click one or press keys 1 to 4. In this claim, the AI asked one question: which part of the roof is above the stain on the bedroom ceiling? The report plan updated right after the answer. The report can only be created when the plan and claim details are complete.",
        video: "04-asks-like-a-colleague",
        images: [
          { src: sAnswer, alt: "Answer card asking which part of the roof is above the bedroom stain" },
          { src: sPlan, alt: "The complete report plan with Create report enabled" },
        ],
      },
      {
        id: "writing",
        label: "Report writing",
        headline: "The adjuster's own words become the report.",
        body: "The AI writes the report one section at a time: claim summary, loss description, cause of loss, damage by area, recommendations and notes. It uses what the adjuster said. For example, they counted 11 hail hits on the front of the roof and 14 on the rear, and both numbers appear in the Roof section.",
        video: "05-your-own-words",
        images: [
          { src: sWriting, alt: "The report being written section by section" },
          { src: sWorkspace, alt: "The finished draft in the workspace" },
        ],
      },
      {
        id: "review",
        label: "Ask AI & review",
        headline: "Every change waits for an accept.",
        body: "The adjuster can ask for a change by typing or speaking. The old text is crossed out and the new text is underlined, like tracked changes in Word. The adjuster can accept or reject each change, or all of them at once, and can undo.",
        video: "06-review-every-change",
        images: [
          { src: sTracked, alt: "A suggested change struck and underlined, with Accept and Reject" },
          { src: sSuggestion, alt: "A recommendation waiting in the review list" },
        ],
      },
      {
        id: "export",
        label: "Export",
        headline: "Reports in Word and PDF.",
        body: "The adjuster can export the report as a Word or PDF file. Each photo appears under the area it shows.",
        video: "07-export",
        images: [
          { src: sExport, alt: "The Export menu: Word document or PDF" },
          { src: sReportPage, alt: "Exported PDF page with the roof photo under the Roof section", layout: "doc" },
        ],
      },
      {
        id: "product",
        label: "Claims list, themes & site",
        headline: "A simple app that is easy to read at night.",
        body: "Adjusters can search and filter all their claims in one list. The app has light and dark themes, and can also follow the computer's setting. I also designed the marketing website, which works well on phones and computers.",
        video: "02-landing-page",
        images: [
          { src: sClaims, alt: "The claims list with search, filters and pages" },
          { src: sDark, alt: "A tracked change in the dark theme" },
          { src: sClaimsDark, alt: "The claims list in the dark theme" },
          { src: sDesk, alt: "Marketing site: every storm ends at a desk" },
          { src: sSafeguards, alt: "Marketing site: the six safeguards" },
          { src: sMobile1, alt: "Mobile home page", layout: "phone" },
          { src: sMobile2, alt: "Mobile: three steps from site visit to report", layout: "phone" },
          { src: sMobile3, alt: "Mobile: the safeguards", layout: "phone" },
        ],
      },
    ],
  },
  {
    slug: "haven-estates",
    title: "Haven Estates",
    tagline: "Property search in plain words, answered from real listings.",
    summary:
      "A property website where people search in plain words and ask an AI assistant about real listings. One n8n workflow adds new listings, keeps the search up to date and runs the chat.",
    kind: "Product I designed and built",
    year: "2026",
    industry: "Real estate",
    timeline: "3 weeks",
    role: "n8n automation, RAG assistant, semantic search, web app design and build",
    accent: "oklch(0.55 0.08 160)",
    cover: hCover,
    coverHover: hCoverHover,
    coverAlt: "Haven Estates property website on a laptop and a phone",
    heroVideo: "01-solution-intro",
    film: { name: "film", seconds: 60, uploadDate: "2026-09-30" },
    problem:
      "Finding a property online is slow. Search boxes need exact filters, and a simple question can take days to answer.",
    solution:
      "I built a property site where people search in plain words and ask an AI about real listings. One n8n workflow keeps the listings, search and chat in sync.",
    results: [
      "New listings become searchable within 15 minutes, with no manual work",
      "Each search uses one small AI call, so it is fast and cheap",
      "The AI only shows real listings, so prices are never made up",
      "Visitors can leave their contact details in the chat",
    ],
    highlights: [
      { value: "123", label: "Real listings across 6 Saudi cities" },
      { value: "52", label: "Steps in one n8n workflow" },
      { value: "15 min", label: "Longest wait before a new listing is searchable" },
      { value: "1", label: "Small AI call per search" },
    ],
    services: ["rag", "automation", "web"],
    stack: ["n8n", "Google Gemini", "Supabase pgvector", "PostgreSQL", "FastAPI", "React 19", "Vite", "Tailwind CSS 4", "Leaflet", "OpenStreetMap"],
    architecture: {
      steps: [
        { kind: "ui", label: "React website", detail: "Map, filters, search bar, chat" },
        { kind: "automation", label: "n8n webhooks", detail: "Ingest, search and chat endpoints" },
        { kind: "ai", label: "Gemini AI agent", detail: "Decides when to search, writes query + filters" },
        { kind: "automation", label: "Search sub-workflow", detail: "Embeds the query, ranks matches" },
        { kind: "data", label: "Supabase pgvector", detail: "Vectors only, synced every 15 min" },
        { kind: "data", label: "PostgreSQL", detail: "Single source of truth + chat memory" },
      ],
      note: "Every 15 minutes, new and changed listings are prepared for AI search in groups of 50. The timing keeps it within Gemini's free plan. The search data is then updated in one step.",
    },
    production: [
      { title: "Grounded answers", body: "The assistant can only show listings from the database, so it never makes up prices or details." },
      { title: "One source of truth", body: "All listings are stored in one main database. The search data is a copy that updates in one step, so visitors never see a half-finished update." },
      { title: "Cost control", body: "AI calls are grouped and timed to stay within Gemini's free plan. Search does not use a chat model, which keeps it cheap." },
      { title: "Lead capture", body: "When a visitor wants to talk to an agent, the assistant asks for their contact details in the chat." },
    ],
    sections: [
      {
        id: "smart-search",
        label: "Smart search",
        headline: "Type “villa riyadh” and the matching homes appear.",
        body: "Visitors type what they want in the search bar. Words the system knows become filters, such as the city, the type of home, “3 bed” or “under 60k”. One small AI call then puts the best matches first. It does not use a chat model, so it is fast and cheap.",
        video: "03-smart-search",
        images: [
          { src: hSearch, alt: "Search modal showing villas in Riyadh" },
          { src: hN8nSearch, alt: "n8n section E: website property search" },
        ],
      },
      {
        id: "assistant",
        label: "AI assistant",
        headline: "Ask in your own words. Get real listings back.",
        body: "The assistant is an AI agent built with n8n and Gemini. It decides when to search, chooses the right filters and shows matching homes from the database. It can also find homes near a place you name. It remembers the conversation, so visitors do not have to repeat themselves.",
        video: "04-ai-assistant",
        images: [
          { src: hChat, alt: "Chat reply with numbered property cards" },
          { src: hChatContact, alt: "Chat contact form for an agent follow-up" },
          { src: hN8nAgent, alt: "n8n section C: chat webhook and AI agent" },
        ],
      },
      {
        id: "automation",
        label: "Powered by n8n",
        headline: "One workflow, five jobs.",
        body: "One n8n workflow does all the work behind the site. It saves new listings to the database, keeps the AI search up to date, runs the chat assistant, finds listings for the assistant and answers searches from the home page.",
        video: "05-n8n-under-the-hood",
        images: [
          { src: hN8n, alt: "The whole n8n workflow, sections A to E" },
          { src: hN8nSync, alt: "n8n section B: batched embedding sync" },
        ],
      },
      {
        id: "browse",
        label: "Browse & map",
        headline: "Real listings, filtered in a click, next to a live map.",
        body: "Visitors can filter by city, district, type, price, area and bedrooms in one bar. The page link changes with the filters, so a search can be shared. Results appear next to a map with prices on it, and every listing has its own page.",
        video: "02-list-view",
        images: [
          { src: hHome, alt: "Haven Estates home page" },
          { src: hFiltered, alt: "Properties filtered to Riyadh with the map" },
          { src: hDetail, alt: "Property detail page" },
          { src: hMobile1, alt: "Mobile home page", layout: "phone" },
          { src: hMobile2, alt: "Mobile properties page with filters and map", layout: "phone" },
          { src: hMobile3, alt: "Mobile property detail", layout: "phone" },
        ],
      },
    ],
  },
  {
    slug: "architect-ai",
    title: "Architect.ai",
    tagline: "Every house starts as a line.",
    summary:
      "A floor-plan editor that runs in the browser. You draw walls, and rooms appear with their real sizes. You can change the plan by dragging, by typing what you want, or by uploading a drawing for AI to read.",
    kind: "Product I designed and built",
    year: "2026",
    industry: "PropTech · Architecture",
    timeline: "3 weeks",
    role: "Product design, geometry engine, full-stack build, AI integration, brand and site",
    accent: "oklch(0.705 0.181 43)",
    cover: aCover,
    coverAlt: "Architect.ai: a browser floor-plan editor with true dimensions",
    heroVideo: "hero-loop",
    film: { name: "film", seconds: 125, uploadDate: "2026-10-06" },
    problem:
      "Most homes start as a rough sketch. Turning it into a real floor plan needs software made for professionals.",
    solution:
      "I built a floor-plan editor that runs in the browser. You draw walls and the rooms appear with real sizes, and you can change the plan by typing what you want.",
    results: [
      "Every wall has exact, true measurements",
      "A change made by chat can be undone in one step",
      "Plans export as a PDF at true scale, with a share link",
      "Designed and built in 3 weeks",
    ],
    highlights: [
      { value: "3 wks", label: "From brief to working product" },
      { value: "~80 B", label: "Data sent per edit, not the whole plan" },
      { value: "3", label: "Ways to start: draw, generate or upload" },
      { value: "1", label: "Set of drawing rules shared by browser, server and AI" },
    ],
    services: ["ai-agents", "web"],
    stack: ["TypeScript", "React", "Vite", "Tailwind CSS 4", "Zustand", "NestJS", "Prisma", "PostgreSQL", "Google Gemini", "Zod", "pdfkit"],
    architecture: {
      steps: [
        { kind: "ui", label: "Canvas editor", detail: "React + Zustand, edits apply instantly" },
        { kind: "api", label: "Shared geometry engine", detail: "Same TypeScript in browser and server" },
        { kind: "ai", label: "Gemini", detail: "Chat edits, requirements, reading uploads" },
        { kind: "api", label: "NestJS API", detail: "Replays and validates each operation" },
        { kind: "data", label: "PostgreSQL", detail: "Plans and variations via Prisma" },
        { kind: "output", label: "PDF & share link", detail: "True-scale sheets, view-only links" },
      ],
      note: "When you edit a plan, the app sends only that small change (about 80 bytes), not the whole plan. The server runs the same change with the same code, checks it and saves it. This way the browser, the server and the AI chat always agree on where each wall is.",
    },
    production: [
      { title: "Validated on the server", body: "The server repeats every edit with the same code and checks it before saving." },
      { title: "AI with limits", body: "The AI asks what you need and reads your drawings. It never draws the walls itself. Fixed rules do that, so the sizes stay exact." },
      { title: "Cheap to change your mind", body: "One undo takes back a whole chat edit. When you drag a wall, the rooms on both sides change size and the plan stays correct." },
    ],
    sections: [
      {
        id: "draw",
        label: "Draw",
        headline: "Draw the walls. Rooms appear with their sizes.",
        body: "Walls join together as you draw, and each room shows its area. Drag a wall between two rooms and both change size. You can also add a room with furniture and drag it into place. Doors are added where it joins.",
        video: "draw-walls",
        images: [
          { src: aEditor, alt: "A furnished, measured family home in the editor" },
          { src: aDrag, alt: "Dragging a shared wall; both rooms resize" },
          { src: aSplitMove, alt: "Moving a furnished room into place" },
        ],
      },
      {
        id: "chat",
        label: "Edit by chat",
        headline: "“Turn the laundry into a second bathroom.”",
        body: "Ask for a change in plain words, and the assistant edits the real plan. One undo takes the whole change back.",
        video: "edit-by-chat",
        images: [
          { src: aSplitChat, alt: "Chat panel editing the plan" },
          { src: aAlder, alt: "The Alder after a chat edit" },
        ],
      },
      {
        id: "generate",
        label: "Generate a plan",
        headline: "Say how many bedrooms. Get a full floor plan.",
        body: "Choose a shape and confirm the rooms. The app then draws the floor plan with sizes and furniture. The AI only collects what you need. The walls are drawn by fixed rules, not by the AI.",
        video: "generate-plan",
        images: [{ src: aGenerate, alt: "A generated, furnished floor plan" }],
      },
      {
        id: "upload",
        label: "Upload a plan",
        headline: "A photo of a drawing becomes an editable plan.",
        body: "Upload a PDF or a photo of a drawing. Gemini reads the rooms, doors and printed sizes, and works out the scale.",
        video: "upload-plan",
        images: [
          { src: aUploadSource, alt: "The drawing that was uploaded", layout: "doc" },
          { src: aSplitUpload, alt: "The editable plan it became" },
        ],
      },
      {
        id: "export",
        label: "Export & share",
        headline: "A PDF plan that a builder can use.",
        body: "Every floor can be exported as a PDF at true scale, with a title block and a scale bar. You can also share a link, so others can view the plan without an account.",
        video: "export-and-share",
        images: [
          { src: aSheet, alt: "The exported PDF plan sheet", layout: "doc" },
          { src: aShared, alt: "The view-only shared page" },
          { src: aSplitExport, alt: "The export dialog" },
        ],
      },
      {
        id: "product",
        label: "Dashboard, engine & site",
        headline: "Three ways to start, all in one editor.",
        body: "You can start by generating a plan, drawing one or uploading one. All three use the same editor. I also designed the marketing website, which looks like an architect's drawing.",
        video: "marketing-site",
        images: [
          { src: aDashboard, alt: "The projects dashboard" },
          { src: aEngine, alt: "Diagram: one geometry engine shared by browser and server" },
          { src: aLanding, alt: "Landing page: Every house starts as a line" },
          { src: aPhone1, alt: "Mobile landing page", layout: "phone" },
          { src: aPhone2, alt: "Mobile: how it works", layout: "phone" },
          { src: aPhone3, alt: "Mobile: who it's for", layout: "phone" },
        ],
      },
    ],
  },
  {
    // PLACEHOLDER: replace with the real scraping / data-pipeline project.
    // `draft: true` keeps it out of production builds, the sitemap and llms.txt.
    slug: "data-pipeline",
    title: "Data Pipeline (placeholder)",
    tagline: "Replace this with your real scraping project.",
    summary:
      "Placeholder for an automated scraping and data-pipeline case study. Fill in the problem, solution, results and media, then remove `draft: true`.",
    kind: "Placeholder",
    year: "2026",
    industry: "TBD",
    timeline: "TBD",
    role: "Scraping, data pipeline, automation",
    accent: "oklch(0.55 0.2 275)",
    coverAlt: "Placeholder project",
    problem: "TBD: what manual data work did the client do before?",
    solution: "TBD: what did you build (sources, scheduler, cleaning, storage, delivery)?",
    results: ["TBD: a real, measurable result"],
    highlights: [],
    services: ["scraping", "automation"],
    stack: ["Python", "Playwright", "PostgreSQL", "n8n"],
    architecture: {
      steps: [
        { kind: "input", label: "Sources", detail: "Websites and APIs" },
        { kind: "automation", label: "Scheduled scrapers", detail: "TBD" },
        { kind: "data", label: "Clean & store", detail: "TBD" },
        { kind: "output", label: "Delivery", detail: "TBD" },
      ],
      note: "TBD",
    },
    production: [],
    sections: [],
    draft: true,
  },
];

/** Projects visible in this build (drafts only in dev). */
export const projects = allProjects.filter((p) => !p.draft || import.meta.env.DEV);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
