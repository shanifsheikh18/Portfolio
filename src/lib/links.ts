import { profile } from "../data/profile";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a site path with the deploy base (e.g. /Portfolio). */
export const withBase = (path: string) => `${base}/${path.replace(/^\//, "")}`;

export const mailto = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

/** Google Calendar booking page, or an email fallback until one is set. */
export const bookingHref = profile.bookingUrl || mailto("15-min discovery call");
export const bookingIsExternal = Boolean(profile.bookingUrl);

export const resumeHref = profile.resumeUrl ? withBase(profile.resumeUrl) : mailto("Resume request");
/** Open the PDF in a new tab; the email fallback stays in the same one. */
export const resumeAttrs = profile.resumeUrl ? { target: "_blank", rel: "noopener" } : {};

export const projectHref = (slug: string) => withBase(`projects/${slug}/`);
export const videoSrc = (slug: string, name: string) => withBase(`projects/${slug}/${name}.mp4`);
export const posterSrc = (slug: string, name: string) => withBase(`projects/${slug}/${name}.jpg`);
