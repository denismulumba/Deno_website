// Builds the site into dist/. No dependencies; needs Node 23.6+ (runs TypeScript directly).
// The text is in src/content.ts.
// @ts-ignore Node built-ins are available in the Node 23+ runtime.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
// @ts-ignore Node built-ins are available in the Node 23+ runtime.
import { stripTypeScriptTypes } from "node:module";
// @ts-ignore Node built-ins are available in the Node 23+ runtime.
import { dirname } from "node:path";
// @ts-ignore Node built-ins are available in the Node 23+ runtime.
import { fileURLToPath } from "node:url";
import { awards, education, experience, intros, press, profile, projects, skills, talks, type Link } from "./src/content.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = `${here}/dist`;

const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const map = <T>(items: T[], render: (item: T, index: number) => string): string => items.map(render).join("\n");
const link = (l: Link): string => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;

// Inlined as one plain script, so no page needs a separate script file.
const bundle = (...files: string[]): string => "<script>(() => {\n" + files
  .map((f) => stripTypeScriptTypes(readFileSync(`${here}/src/${f}`, "utf8")).replace(/^import .*$/gm, "").replace(/^export /gm, ""))
  .join("\n") + "})();</script>";

// Start and end of each bar in years since January 2014, in the same order as src/content.ts.
const jobSpans: [number, number][] = [[8.6, 13], [8.6, 12.4], [7.75, 8.1]];
const studySpans: [number, number][] = [[8.6, 13.4], [6, 8], [0, 5]];
if (jobSpans.length !== experience.length || studySpans.length !== education.length)
  throw new Error("Career chart: add a span for every entry in experience and education.");
const bar = ([from, to]: [number, number]): string => `<div class="bar" style="--from:${from};--to:${to}"></div>`;

interface Page { file: string; nav: string; title: string; description: string; body: string; script?: string }

const heading = (text: string, intro: string): string => `<h1 class="title">${text}</h1>
<p class="intro">${esc(intro)}</p>`;

const pages: Page[] = [
  {
    file: "index.html", nav: "Home", title: profile.role, description: profile.headline, script: bundle("solver.ts", "demo.ts"),
    body: `<div class="hero">
  <div>
    <h1>${esc(profile.name)}</h1>
    <p class="role">${esc(profile.role)}</p>
    <p class="headline">${esc(profile.headline)}</p>
    <div class="actions">
      <a class="btn" href="${profile.resume}">View resume</a>
      <a href="mailto:${profile.email}">Email me</a>
      ${map(profile.links, link)}
    </div>
  </div>
  <figure>
    <canvas id="field" width="640" height="640" tabindex="0" role="img" aria-label="Heat map of a square plate with a second material inside a curved outline. Use the arrow keys to move the outline."></canvas>
    <div class="control">
      <label for="ratio">Inside conducts heat</label>
      <input id="ratio" type="range" min="-1" max="1" step="0.05" value="-0.8">
      <output id="ratio-text" for="ratio"></output>
    </div>
    <figcaption>Drag the outline to move it. Your browser is solving for the temperature of a heated plate made of two materials. It is a simple 2D example made for this page, not my research code, which handles boundaries like this in 3D.</figcaption>
  </figure>
</div>

<div class="brief">
  <img src="portrait.jpg" width="800" height="1000" alt="Portrait of ${esc(profile.name)}">
  <dl>
    <dt>Now</dt><dd>Ph.D. candidate, Boise State University</dd>
    <dt>Graduating</dt><dd>May 2027 (expected)</dd>
    <dt>Based in</dt><dd>${esc(profile.location)}</dd>
    <dt>Works with</dt><dd>Python, MATLAB, Quantum ESPRESSO, HPC and clusters</dd>
    <dt>Recognition</dt><dd>Best Oral Presentation, ACS Fall 2024 catalysis symposium</dd>
    <dt>Published in</dt><dd>Journal of Chemical Information and Modeling, 2025 (co-author)</dd>
  </dl>
</div>`,
  },
  {
    file: "research.html", nav: "Research", title: "Research", description: "Numerical solvers, solvation models and catalyst simulations.",
    body: `${heading("Research", intros.research)}
${map(projects, (p) => `<article class="project">
  <div><h2>${esc(p.title)}</h2><p class="muted">${esc(p.status)}</p></div>
  <div><p class="problem">${esc(p.problem)}</p><p>${esc(p.work)}</p><p class="muted">${esc(p.tags.join(", "))}</p>${p.link ? `<p>${link(p.link)}</p>` : ""}</div>
</article>`)}`,
  },
  {
    file: "career.html", nav: "Career", title: "Career and education", description: "Research, teaching and data roles, and degrees.",
    body: `${heading("Career and education", intros.career)}
<div class="chart">
  <div class="years" aria-hidden="true">${map([2014, 2016, 2018, 2020, 2022, 2024, 2026], (y) => `<span>${y}</span>`)}</div>
  <ul>
  ${map(experience, (r, i) => `<li>${bar(jobSpans[i]!)}<div class="job"><div><h2>${esc(r.title)}</h2><p class="muted">${esc(r.org)}, ${esc(r.dates)}</p></div><div>${map(r.points, (p) => `<p>${esc(p)}</p>`)}</div></div></li>`)}
  ${map(education, ([degree, school, dates], i) => `<li class="study">${bar(studySpans[i]!)}<div class="job"><h2>${esc(degree)}</h2><p class="muted">${esc(school)}, ${esc(dates)}</p></div></li>`)}
  </ul>
</div>`,
  },
  {
    file: "skills.html", nav: "Skills", title: "Skills", description: "Methods, programming languages, tools and spoken languages.",
    body: `${heading("Skills", intros.skills)}
<dl class="skills">${map(skills, ([group, items]) => `<dt>${esc(group)}</dt><dd>${esc(items.join(", "))}</dd>`)}</dl>`,
  },
  {
    file: "talks.html", nav: "Talks", title: "Talks and awards", description: "Conference talks, awards, funding and news.",
    body: `${heading("Talks and awards", intros.talks)}
<div class="columns">
<section><h2>Talks</h2><ul>
${map(talks, (t) => `<li><b>${esc(t.title)}</b><span class="muted">${esc(t.venue)}, ${esc(t.date)}</span>${t.award ? `<span>${esc(t.award)}</span>` : ""}</li>`)}
</ul></section>
<section><h2>Awards and funding</h2><ul>
${map(awards, ([name, detail]) => `<li><b>${esc(name)}</b><span class="muted">${esc(detail)}</span></li>`)}
</ul></section>
</div>
<section><h2>In the news</h2><ul>${map(press, (l) => `<li>${link(l)}</li>`)}</ul></section>`,
  },
  {
    file: "contact.html", nav: "Contact", title: "Contact", description: `How to reach ${profile.name}.`,
    body: `${heading("Let's talk", intros.contact)}
<a class="mail" href="mailto:${profile.email}">${profile.email}</a>
<div class="actions"><a class="btn" href="${profile.resume}">View resume (PDF)</a>${map(profile.links, link)}</div>`,
  },
];

// Links leave out ".html": GitHub Pages serves skills.html at /skills. Opening dist/ straight from
// disk therefore shows single pages only; following links needs a server that does the same.
const address = (p: Page): string => p.file === "index.html" ? "./" : p.file.replace(/\.html$/, "");

const nav = (label: string, current: Page): string =>
  `<nav aria-label="${label}">${pages.map((p) => `<a href="${address(p)}"${p === current ? ' aria-current="page"' : ""}>${p.nav}</a>`).join("")}</nav>`;

const render = (page: Page): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(profile.name)} | ${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${bundle("address.ts", "theme.ts")}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap">
  <a href="./"><b>${esc(profile.name)}</b></a>
  ${nav("Main", page)}
  <button id="theme" type="button" hidden></button>
</header>
<main id="main" class="wrap">
${page.body}
</main>
<footer><div class="wrap">
  ${nav("Footer", page)}
  <div class="actions"><a href="${profile.resume}">Resume (PDF)</a><a href="mailto:${profile.email}">Email</a>${map(profile.links, link)}</div>
  <small>© 2027 ${esc(profile.name)}. Built by Esdras Solutions.</small>
</div></footer>
${page.script ?? ""}
</body>
</html>
`;

mkdirSync(`${out}/pages`, { recursive: true });
for (const page of pages) writeFileSync(`${out}/${page.file}`, render(page));
copyFileSync(`${here}/src/styles.css`, `${out}/styles.css`);
copyFileSync(`${here}/src/portrait.jpg`, `${out}/portrait.jpg`);
copyFileSync(`${here}/src/favicon.svg`, `${out}/favicon.svg`);
copyFileSync(`${here}/src/apple-touch-icon.png`, `${out}/apple-touch-icon.png`);
copyFileSync(`${here}/src/Denis_resume_CS.pdf`, `${out}/${profile.resume}`);
// Addresses from the original site redirect to the page that now holds their content.
const moved: [from: string, to: string][] = [
  ["CV", "career"], ["Publications", "research"], ["Contributed_Talks", "talks"], ["Newsletter", "talks"],
];
for (const [from, to] of moved) {
  const url = `../${to}`;
  writeFileSync(`${out}/pages/${from}.html`,
    `<!doctype html><meta charset="utf-8"><title>Page moved</title><meta http-equiv="refresh" content="0; url=${url}"><a href="${url}">This page has moved.</a>\n`);
}

console.log(`Built ${pages.length} pages in ${out}`);
