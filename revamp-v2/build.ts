// Design 2: editorial two-column layout. Text is shared with design 1 (src/content.ts).
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { awards, education, experience, highlights, press, profile, projects, skills, talks, type Link } from "../src/content.ts";

const here = import.meta.dirname;
const out = `${here}/dist`;

const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const map = <T>(items: T[], render: (item: T) => string): string => items.map(render).join("\n");
const link = (l: Link): string => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;
const entry = (when: string, body: string): string => `<div class="entry"><p class="when">${esc(when)}</p><div>${body}</div></div>`;
const section = (id: string, title: string, body: string): string => `<section id="${id}"><h2>${title}</h2>${body}</section>`;

const sections: [id: string, title: string, body: string][] = [
  ["research", "Research", map(projects, (p) => entry(p.status,
    `<h3>${esc(p.title)}</h3><p class="muted">${esc(p.problem)}</p><p>${esc(p.work)}</p><p class="when">${esc(p.tags.join(" · "))}</p>${p.link ? `<p>${link(p.link)}</p>` : ""}`))],
  ["experience", "Experience", map(experience, (r) => entry(r.dates,
    `<h3>${esc(r.title)}</h3><p class="muted">${esc(r.org)}</p><ul>${map(r.points, (p) => `<li>${esc(p)}</li>`)}</ul>`))],
  ["education", "Education", map(education, ([d, s, y]) => entry(y, `<h3>${esc(d)}</h3><p class="muted">${esc(s)}</p>`))],
  ["skills", "Skills", `<dl>${map(skills, ([g, items]) => `<dt>${esc(g)}</dt><dd>${esc(items.join(", "))}</dd>`)}</dl>`],
  ["talks", "Talks", map(talks, (t) => entry(t.date,
    `<h3>${esc(t.title)}</h3><p class="muted">${esc(t.venue)}${t.award ? ` · <strong>${esc(t.award)}</strong>` : ""}</p>`))],
  ["awards", "Awards and funding", `<dl>${map(awards, ([n, d]) => `<dt>${esc(n)}</dt><dd>${esc(d)}</dd>`)}</dl>`],
  ["news", "In the news", map(press, (l) => `<div class="entry"><span></span><p>${link(l)}</p></div>`)],
];

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(profile.name)} | ${esc(profile.role)}</title>
<meta name="description" content="${esc(profile.headline)}">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="layout">
<aside>
  <img src="portrait.jpg" alt="Portrait of ${esc(profile.name)}">
  <h1>${esc(profile.name)}</h1>
  <p class="role">${esc(profile.role)}</p>
  <p class="small">${esc(profile.status)}<br>${esc(profile.location)}</p>
  <a class="resume" href="${profile.resume}">View resume (PDF)</a>
  <ul>
    <li><a href="mailto:${profile.email}">Email me</a></li>
    ${map(profile.links, (l) => `<li>${link(l)}</li>`)}
  </ul>
  <nav aria-label="Sections"><ul>${map(sections, ([id, title]) => `<li><a href="#${id}">${title}</a></li>`)}</ul></nav>
</aside>
<main>
  <p class="lead">${esc(profile.headline)}</p>
  <ul class="facts">${map(highlights, ([v, l]) => `<li><b>${esc(v)}</b><span class="muted">${esc(l)}</span></li>`)}</ul>
  ${map(sections, ([id, title, body]) => section(id, title, body))}
  <footer>© 2027 ${esc(profile.name)}. Built by Esdras Fleury.</footer>
</main>
</div>
</body>
</html>
`;

mkdirSync(`${out}/pages`, { recursive: true });
writeFileSync(`${out}/index.html`, html);
copyFileSync(`${here}/styles.css`, `${out}/styles.css`);
copyFileSync(`${here}/../src/portrait.jpg`, `${out}/portrait.jpg`);
copyFileSync(`${here}/../src/Denis_resume_CS.pdf`, `${out}/${profile.resume}`);
console.log(`Built ${out}/index.html`);
