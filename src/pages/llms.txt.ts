import type { APIRoute } from "astro";
import { profile, experience, education, skills } from "../data/profile";
import { projects } from "../data/projects";
import { services, engagements, faqs } from "../data/site";
import { projectHref } from "../lib/links";

// llms.txt: a plain-text summary written for AI assistants and answer engines.
export const GET: APIRoute = ({ site }) => {
  const url = new URL(import.meta.env.BASE_URL, site).href;
  const links = Object.entries(profile.socials).filter(([, href]) => href);
  const shown = projects.filter((p) => !p.draft);
  const proofTitle = (slug?: string) => shown.find((p) => p.slug === slug)?.title;

  const body = [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    ...profile.about.flatMap((p) => [p, ""]),
    "## Profile",
    "",
    `- Role: ${profile.jobTitle} (${profile.headline})`,
    `- Location: ${profile.location}, works remotely`,
    `- Experience: ${profile.yearsExperience} years`,
    `- Working hours: ${profile.workingHours}`,
    `- Availability: taking on client projects${profile.openToRoles ? "; open to full-time remote roles" : ""}`,
    `- Portfolio: ${url}`,
    `- Email: ${profile.email}`,
    ...(profile.bookingUrl ? [`- Book a call: ${profile.bookingUrl}`] : []),
    ...links.map(([name, href]) => `- ${name[0].toUpperCase()}${name.slice(1)}: ${href}`),
    "",
    "## Services",
    "",
    ...services.map((s) => {
      const proof = proofTitle(s.proof);
      return `- **${s.title}**: ${s.outcome} Tools: ${s.tools.join(", ")}.${proof ? ` Example: ${proof}.` : ""}`;
    }),
    "",
    "Ways to work together (fixed quote after a free 15-minute call):",
    ...engagements.map((e) => `- ${e.title}: ${e.body} ${e.typical}.`),
    "",
    "## Case studies",
    "",
    ...shown.flatMap((p) => [
      `### [${p.title}](${new URL(projectHref(p.slug), site).href}) (${p.kind}, ${p.industry}, ${p.year}, built in ${p.timeline})`,
      "",
      p.summary,
      "",
      `- Problem: ${p.problem}`,
      `- Solution: ${p.solution}`,
      `- Results: ${p.results.join("; ")}.`,
      `- Stack: ${p.stack.join(", ")}`,
      "",
    ]),
    "## Experience",
    "",
    ...experience.flatMap((job) => [
      `### ${job.title} (${job.type}) – ${job.company} (${job.start} – ${job.end}, ${job.location})`,
      "",
      job.summary,
      "",
      ...job.description.map((item) => `- ${item}`),
      `- Stack: ${job.stack.join(", ")}`,
      "",
    ]),
    "## Education",
    "",
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.start} – ${e.end})`),
    "",
    "## Skills",
    "",
    ...Object.entries(skills).map(([group, list]) => `- ${group}: ${list.join(", ")}`),
    "",
    "## FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
