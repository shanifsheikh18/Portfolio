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
      "An AI agent for independent property adjusters. It turns an inspection's voice memos, photos and carrier assignment into a claim report written in the adjuster's own words, and every later AI change waits for their accept.",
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
      { value: "0", label: "AI edits applied without the adjuster's accept" },
      { value: "6", label: "Report sections drafted from the adjuster's evidence" },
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
      note: "A backup model takes over when the main one is overloaded or slow, and a scripted mode replays prepared conversations with no outside calls for demos.",
    },
    production: [
      { title: "Human approval by design", body: "In the workspace, the agent's only way to touch the report is to propose a tracked change. Nothing lands until the adjuster accepts it." },
      { title: "Model fallback", body: "If the main model is overloaded or slow, a backup model takes over so the adjuster isn't left waiting mid-report." },
      { title: "Guardrails on wording", body: "The agent describes what the evidence shows and never says covered, denied or payable. Wording that reads like a coverage decision is flagged." },
      { title: "Export gate", body: "Export waits until every suggestion is resolved, so a half-reviewed report can't leave the desk." },
      { title: "Scoped data", body: "Each account sees only its own claims, with every claim's files stored beside it." },
      { title: "Tested", body: "182 automated tests cover the agent, the editor and both export formats." },
    ],
    sections: [
      {
        id: "studio",
        label: "AI Studio",
        headline: "Drop in the inspection. The agent files it by area.",
        body: "A new claim opens in the AI Studio, a chat beside a live preview of the report. The adjuster drops in everything from the site visit. The agent reads the carrier assignment, transcribes the memos with timestamps, describes each photo, and files every item into a folder per area of the house. As it picks up the claim details, the preview's missing fields fill in one by one.",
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
        body: "Most questions arrive as answer cards the adjuster clicks or picks with keys 1 to 4. In this claim it asked one question, which part of the roof sits above the bedroom ceiling stain, and the report plan updated as soon as it was answered. Create report only turns on once the plan and claim details are complete.",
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
        body: "The report is written section by section: claim summary, loss description, cause of loss, damage by area, recommendations and adjuster notes. The counts spoken on the roof (11 hits on the front slope, 14 on the rear) arrive as sentences in the Roof section.",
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
        body: "Ask AI takes requests by typing or by voice. Each change shows up struck and underlined, like a colleague's tracked suggestion, and in a review list beside it. The adjuster accepts or rejects each one, or all at once, and can undo.",
        video: "06-review-every-change",
        images: [
          { src: sTracked, alt: "A suggested change struck and underlined, with Accept and Reject" },
          { src: sSuggestion, alt: "A recommendation waiting in the review list" },
        ],
      },
      {
        id: "export",
        label: "Export",
        headline: "A file the carrier can open today.",
        body: "Export makes Word and PDF files with every photo placed under the area it documents.",
        video: "07-export",
        images: [
          { src: sExport, alt: "The Export menu: Word document or PDF" },
          { src: sReportPage, alt: "Exported PDF page with the roof photo under the Roof section", layout: "doc" },
        ],
      },
      {
        id: "product",
        label: "Claims list, themes & site",
        headline: "Calm for a long night of reports.",
        body: "Adjusters search and filter every claim in one quiet list. The app has light, dark and system themes, and the marketing site, built around a storm-slate ground and one hail-amber accent, reads as well on a phone as on a desk.",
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
      "A property website where visitors search in plain language and ask an AI assistant about real listings, with one n8n workflow running ingestion, embedding sync, search and chat behind it.",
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
      { value: "52", label: "Nodes in one n8n workflow, in 5 sections" },
      { value: "15 min", label: "Automatic embedding sync" },
      { value: "1", label: "Embedding call per search, no LLM" },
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
      note: "Every 15 minutes, new and changed listings are embedded in batches of 50, paced for the free Gemini tier, and swapped into Supabase in one transaction.",
    },
    production: [
      { title: "Grounded answers", body: "The assistant can only show listings read from the database, so it never invents prices or details." },
      { title: "One source of truth", body: "PostgreSQL holds the listings; Supabase holds only vectors, swapped in a single transaction so search never sees half an update." },
      { title: "Cost control", body: "Embedding calls are batched and paced to stay inside the free Gemini quota, and search runs without a chat model." },
      { title: "Lead capture", body: "When a visitor wants an agent, the assistant collects their contact details in the chat." },
    ],
    sections: [
      {
        id: "smart-search",
        label: "Smart search",
        headline: "Type “villa riyadh” and the matching homes appear.",
        body: "The hero search sends the text to an n8n webhook. Known words become filters (city, district, type, rent or sale, “3 bed”, “under 60k”), then one Gemini embedding call ranks the matches in Supabase. No chat model is involved, so it's fast and cheap.",
        video: "03-smart-search",
        images: [
          { src: hSearch, alt: "Search modal showing villas in Riyadh" },
          { src: hN8nSearch, alt: "n8n section E: website property search" },
        ],
      },
      {
        id: "assistant",
        label: "AI assistant",
        headline: "Ask in your own words. Get real property cards back.",
        body: "The assistant is an n8n AI agent on Gemini. It decides when to search, writes a query plus filters, and calls a listing-search sub-workflow backed by pgvector. It can also search near a place using OpenStreetMap geocoding. Conversation memory lives in Postgres.",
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
        body: "An ingest webhook upserts listings into PostgreSQL. A scheduled sync embeds new and changed listings and swaps them into Supabase. A chat webhook runs the agent, a sub-workflow serves its search tool, and a search webhook powers the hero search.",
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
        body: "City, district, type, price, area and bedrooms all filter in one bar, and the URL updates so a search can be shared. Results sit beside a clustered map with price pins, and every listing has its own page.",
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
      "A floor-plan editor in the browser: draw walls and measured rooms appear. Change the plan by dragging it, by asking in plain words, or by uploading a drawing for AI to read.",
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
      { value: "~80 B", label: "Sent per edit, not the whole plan" },
      { value: "3", label: "Ways in: draw, generate or upload" },
      { value: "1", label: "Geometry engine shared by browser, server and AI" },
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
      note: "The canvas sends a small operation, about 80 bytes, instead of the whole document. The server replays it through the same functions, validates it and saves it, so browser, server and chat never disagree about where a wall is.",
    },
    production: [
      { title: "Validated on the server", body: "Every edit is replayed through the same geometry code on the server before it's saved." },
      { title: "AI with limits", body: "The AI gathers requirements and reads drawings; a deterministic layout solver draws the walls, so plans stay exact." },
      { title: "Cheap to change your mind", body: "A whole chat edit is one undo step, and dragging a wall resizes the rooms on both sides without breaking the drawing." },
    ],
    sections: [
      {
        id: "draw",
        label: "Draw",
        headline: "Click, move, click. Rooms appear, measured.",
        body: "Walls snap and join, and a room appears with its area. Drag a shared wall and the rooms on either side resize with it. Add a furnished room and drag it into place; doors are cut where it joins.",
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
        body: "Ask for a change in plain words. The assistant edits the real plan through the same engine as the canvas, and one undo takes the whole change back.",
        video: "edit-by-chat",
        images: [
          { src: aSplitChat, alt: "Chat panel editing the plan" },
          { src: aAlder, alt: "The Alder after a chat edit" },
        ],
      },
      {
        id: "generate",
        label: "Generate a plan",
        headline: "Say how many bedrooms. Get a measured floor.",
        body: "Pick a shape and confirm the rooms, and a layout solver draws the floor, measured and furnished. The AI gathers the requirements; it never draws the walls.",
        video: "generate-plan",
        images: [{ src: aGenerate, alt: "A generated, furnished floor plan" }],
      },
      {
        id: "upload",
        label: "Upload a plan",
        headline: "A photo of a drawing becomes an editable plan.",
        body: "Drop in a PDF or photo. Gemini reads the rooms, doors and printed sizes and works out the scale.",
        video: "upload-plan",
        images: [
          { src: aUploadSource, alt: "The drawing that was uploaded", layout: "doc" },
          { src: aSplitUpload, alt: "The editable plan it became" },
        ],
      },
      {
        id: "export",
        label: "Export & share",
        headline: "A sheet a builder can use.",
        body: "Every floor exports as a PDF at true architectural scale, with a title block and scale bar. A view-only link opens the live plan without an account.",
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
        headline: "Three ways in, one engine underneath.",
        body: "“What are you drawing?” offers generate, draw or upload. The marketing site is built like an architect's title block: hairline rules, dimension labels and one surveyor's orange.",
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
