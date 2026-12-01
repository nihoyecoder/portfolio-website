// Professional positioning: who Manoj is, in one place. The hero, Journey
// intro and page metadata read from here.
//
// The role is the title under the name in the homepage hero and on the home
// link-preview image. The current title and company come from the newest
// entry in data/experience.js, so the two can't drift apart.
import { experience } from "@/data/experience";

const [current] = experience;

export const profile = {
  role: "AI Product Designer",
  // What Manoj delivers, not the tools (those are in Journey): the domains
  // come from the case studies, the rest from the Journey intro.
  statement:
    "I design 0→1 products for healthcare, AI and mobility — from ambiguous requirements to production-ready interfaces, prototyped in code.",
  current: {
    title: current.role,
    company: current.company,
  },
};

// "Manoj Rawat — AI Product Designer" and its one-line summary: page titles,
// search previews and link cards.
export const seo = {
  title: "Manoj Rawat — AI Product Designer",
  description:
    "Manoj Rawat is an AI Product Designer focused on 0→1 digital products, complex UX systems and AI-assisted product design.",
  // No custom domain yet; set one here when it exists.
  url: "https://manojrawatportfolio.vercel.app",
};
