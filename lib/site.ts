/** Names and address used in page titles, meta tags, robots.txt and the sitemap. */
export const SITE_NAME = "Sprint Board";
export const SITE_DESCRIPTION = "Sprint Board is a free, open source sprint planning app for projects, sprints, tasks and teams, with a Kanban board, task assignment and version history. From the Sprint Pilot family, by Raj Barmaiya (meetraj.online).";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
/** Set SITE_URL for a custom domain; on Vercel the production domain is picked up automatically. */
export const SITE_URL = process.env.SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000");
