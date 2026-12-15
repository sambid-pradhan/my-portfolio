import { readFile, readdir } from "node:fs/promises";

const baseUrl = process.env.PORTFOLIO_BASE_URL ?? "http://localhost:3000";
const postsDir = new URL("../src/app/blog/posts/", import.meta.url);
const postFiles = (await readdir(postsDir)).filter((name) => name.endsWith(".mdx"));
const portfolioCss = await readFile(
  new URL("../src/components/portfolio/portfolio.css", import.meta.url),
  "utf8",
);
const customCss = await readFile(new URL("../src/resources/custom.css", import.meta.url), "utf8");
const onceUiConfig = await readFile(
  new URL("../src/resources/once-ui.config.ts", import.meta.url),
  "utf8",
);
const homeContent = await readFile(
  new URL("../src/components/portfolio/HomeContent.tsx", import.meta.url),
  "utf8",
);
const aboutContent = await readFile(
  new URL("../src/components/portfolio/AboutContent.tsx", import.meta.url),
  "utf8",
);
const siteContent = await readFile(
  new URL("../src/components/portfolio/siteContent.ts", import.meta.url),
  "utf8",
);
const routes = [
  "/",
  "/about",
  "/work",
  "/blog",
  ...postFiles.map((name) => `/blog/${name.replace(/\.mdx$/, "")}`),
];

const failures = [];
let homepage = "";

if (!portfolioCss.includes(".workshop-hero a.hero-resume-link")) {
  failures.push("CSS: resume link does not outrank Once UI's global anchor selector");
}

for (const selector of ["a.home-section-link", "a.home-proof-link"]) {
  if (!portfolioCss.includes(selector)) {
    failures.push(`CSS: ${selector} does not outrank Once UI's global anchor selector`);
  }
}

if (/brand:\s*["']green["']/.test(onceUiConfig) || /#80ff8a/i.test(customCss)) {
  failures.push("Theme: legacy green brand colors remain in the portfolio UI");
}

if (!homeContent.includes('className="hero-actions') || !homeContent.includes("Résumé PDF")) {
  failures.push("Homepage: resume download is not separated as a tertiary utility action");
}

for (const evidence of [
  "Led a 50-person data science team",
  "300+ VDIs",
  "8,000 planograms",
  "Aug 2024 - Present",
  "Aug 2023 - Aug 2024",
  "May 2021 - Aug 2023",
]) {
  if (!siteContent.includes(evidence)) failures.push(`About: missing résumé evidence: ${evidence}`);
}

if (
  !siteContent.includes("Who Actually Said That? Testing AI Meeting Transcripts When People Talk Over Each Other") ||
  !siteContent.includes('badgeText: "In Progress"')
) {
  failures.push("Work: missing the in-progress overlapping-speech transcript project");
}

if (!siteContent.includes("Guide on Evaluating & Tuning GPT-Live Conversations with Audio Understanding")) {
  failures.push("Work: missing the in-progress GPT-Live audio evaluation guide");
}

if (!aboutContent.includes("clientProjects.slice(0, 4)") || !aboutContent.includes("Leadership & Scale")) {
  failures.push("About: page does not use the approved evidence-led structure");
}

for (const route of routes) {
  try {
    const response = await fetch(new URL(route, baseUrl), { redirect: "follow" });
    if (!response.ok) failures.push(`${route}: HTTP ${response.status}`);
    if (route === "/" && response.ok) homepage = await response.text();
  } catch (error) {
    failures.push(`${route}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

for (const href of [
  "/blog",
  "/work",
  "/about",
  "/resume/Sambid_Pradhan_Resume.pdf",
  "mailto:sambid9988@gmail.com",
  "https://www.linkedin.com/in/sambid-pradhan/",
]) {
  if (!homepage.includes(`href="${href}"`)) failures.push(`/: missing link to ${href}`);
}

try {
  const resume = await fetch(new URL("/resume/Sambid_Pradhan_Resume.pdf", baseUrl));
  if (!resume.ok) failures.push(`/resume/Sambid_Pradhan_Resume.pdf: HTTP ${resume.status}`);
} catch (error) {
  failures.push(`resume download: ${error instanceof Error ? error.message : String(error)}`);
}

for (const text of [
  "Hey, I&#x27;m Sambid.",
  "GenAI Architect",
  "Explore the blog",
  "View my work",
  "Résumé PDF",
]) {
  if (!homepage.includes(text)) failures.push(`/: missing expected content: ${text}`);
}

if (failures.length) {
  console.error(`Portfolio route verification failed:\n${failures.join("\n")}`);
  process.exit(1);
}

console.log(`Verified ${routes.length} portfolio routes at ${baseUrl}`);
