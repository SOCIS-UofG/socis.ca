/** Links to other places. Admins can change them, and these are what they start as. */
export const DEFAULT_LINKS = {
  discord: "https://discord.com/invite/vhryqfkQ3u",
  instagram: "https://www.instagram.com/socis.uog/",
  linktree: "https://linktr.ee/socis",
  github: "https://github.com/SOCIS-UofG",
  apply:
    "https://docs.google.com/forms/d/e/1FAIpQLScORGBgbaR2bTcIz7-1jPkMrTReXvOUCAp3_gj9jj16NfKjBQ/viewform?usp=sf_link",
  updates:
    "https://docs.google.com/forms/d/e/1FAIpQLSezhrgnDqxv39uXXcdy-ebuYh6_QIsQDwNwfDZXXtUJ75xcSQ/viewform?usp=sf_link",
  suggest:
    "https://docs.google.com/forms/d/e/1FAIpQLSfSPXRG02mReQ0XXx82Qyl2hubR32LiGUrgOu848EB-jwiCQg/viewform?usp=sf_link",
  calendar:
    "https://calendar.google.com/calendar/embed?src=2bd0bc6f74589224539f10fb141b809e2b2ae0863e500225868e3e67620cf677%40group.calendar.google.com&ctz=America%2FToronto",
  questionnaire:
    "https://docs.google.com/document/d/1zb9WZz7pkL1VQTCu8zDnfy_aiTfIhHf-O8C7oViRAwk/edit?usp=sharing",
  steps:
    "https://docs.google.com/document/d/1khMBhGCGauBC-xTITrf6jLMCGWaHFQsn4T-1nGtOoBY/edit?usp=sharing",
};

export type LinkName = keyof typeof DEFAULT_LINKS;
export type SiteLinks = Record<LinkName, string>;

export const LINK_NAMES = Object.keys(DEFAULT_LINKS) as LinkName[];
