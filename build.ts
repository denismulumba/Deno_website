// Static site generator with no dependencies. Needs Node 23.6+ (runs TypeScript directly).
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { awards, education, experience, highlights, press, profile, projects, skills, talks, type Figure, type Link } from "./src/content.ts";

const here = import.meta.dirname;
const out = `${here}/dist`;

const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const map = <T>(items: T[], render: (item: T) => string): string => items.map(render).join("\n");
const link = (l: Link, cls = ""): string => `<a${cls && ` class="${cls}"`} href="${esc(l.href)}">${esc(l.label)}</a>`;

// A curved interface on a Cartesian grid: the idea behind the immersed interface method.
function interfaceFigure(): string {
  const n = 12, size = 120, h = size / n;
  const inside = (x: number, y: number): boolean => {
    const dx = x - 60, dy = y - 60;
    return Math.hypot(dx, dy) < 34 + 8 * Math.cos(3 * Math.atan2(dy, dx));
  };
  const dots: string[] = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const x = i * h, y = j * h;
      dots.push(`<circle cx="${x}" cy="${y}" r="1.6" fill="var(${inside(x, y) ? "--accent" : "--muted"})"/>`);
    }
  const curve = Array.from({ length: 121 }, (_, k) => {
    const t = (k / 120) * 2 * Math.PI, r = 34 + 8 * Math.cos(3 * t);
    return `${(60 + r * Math.cos(t)).toFixed(1)},${(60 + r * Math.sin(t)).toFixed(1)}`;
  }).join(" ");
  return `<svg viewBox="-4 -4 128 128" role="img" aria-label="A curved material interface crossing a computational grid">${dots.join("")}<polyline points="${curve}" fill="none" stroke="var(--warm)" stroke-width="2"/></svg>`;
}

// Schematic artwork for the project cards (illustrative, not research data).
function projectFigure(kind: Figure): string {
  const dot = (x: number, y: number, r: number, c: string, o = 1): string =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
  const art: Record<Figure, () => string> = {
    interface: () =>
      range(21).flatMap((i) => range(6).map((j) => {
        const x = 10 + i * 15, y = 10 + j * 16;
        return dot(x, y, 2, Math.hypot((x - 160) / 1.8, y - 50) < 34 ? "#8aa6ff" : "#56627c");
      })).join("") + '<ellipse cx="160" cy="50" rx="62" ry="35" fill="none" stroke="#ffb45c" stroke-width="2.5"/>',
    solvation: () =>
      range(4).map((i) => `<ellipse cx="160" cy="50" rx="${55 + i * 28}" ry="${24 + i * 9}" fill="none" stroke="#8aa6ff" opacity="${0.8 - i * 0.2}"/>`).join("") +
      dot(146, 50, 17, "#ffb45c") + dot(174, 40, 11, "#e9edf6") + dot(176, 62, 11, "#e9edf6"),
    catalyst: () =>
      range(3).flatMap((row) => range(11).map((i) => {
        const x = 40 + i * 24 + (row % 2) * 12, y = 28 + row * 22;
        const vacancy = row === 1 && (i === 4 || i === 5);
        return vacancy
          ? `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#ffb45c" stroke-dasharray="3 3" stroke-width="1.5"/>`
          : dot(x, y, 8, row === 1 ? "#8aa6ff" : "#56627c");
      })).join(""),
    mapping: () =>
      range(5).map((k) => {
        const pts = range(33).map((i) => `${i * 10},${(18 + k * 16 + 11 * Math.sin(i / 3 + k * 0.6) * Math.sin(i / 11)).toFixed(1)}`).join(" ");
        return `<polyline points="${pts}" fill="none" stroke="${k === 2 ? "#ffb45c" : "#8aa6ff"}" stroke-width="1.8"/>`;
      }).join(""),
  };
  return `<svg class="art" viewBox="0 0 320 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[kind]()}</svg>`;
}

const description = `${profile.name}: ${profile.role}. ${profile.headline}`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(profile.name)} | ${esc(profile.role)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(profile.name)} | ${esc(profile.role)}">
<meta property="og:description" content="${esc(profile.headline)}">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
  <strong><a href="#main">${esc(profile.name)}</a></strong>
  <nav aria-label="Main">
    <a href="#research">Research</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#talks">Talks</a><a href="#contact">Contact</a>
  </nav>
</div></header>

<main id="main">
<div class="band"><div class="wrap hero">
  <div>
    <p class="status">${esc(profile.status)}</p>
    <h1>${esc(profile.name)}</h1>
    <p class="role">${esc(profile.role)} · ${esc(profile.location)}</p>
    <p class="headline">${esc(profile.headline)}</p>
    <div class="actions">
      <a class="btn primary" href="${profile.resume}">View resume (PDF)</a>
      <a class="btn" href="mailto:${profile.email}">Email me</a>
      ${map(profile.links, (l) => link(l))}
    </div>
  </div>
  <div class="portrait">
    <img src="portrait.jpg" width="800" height="1000" alt="Portrait of ${esc(profile.name)}">
    ${interfaceFigure()}
  </div>
</div></div>

<div class="wrap">

<ul class="highlights">
${map(highlights, ([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`)}
</ul>

<section id="research">
<h2>Research projects</h2>
<div class="grid">
${map(projects, (p) => `<article class="card">
  ${projectFigure(p.figure)}
  <p class="badge">${esc(p.status)}</p>
  <h3>${esc(p.title)}</h3>
  <p class="muted">${esc(p.problem)}</p>
  <p>${esc(p.work)}</p>
  ${p.link ? `<p>${link(p.link)}</p>` : ""}
  <ul class="tags">${map(p.tags, (t) => `<li>${esc(t)}</li>`)}</ul>
</article>`)}
</div>
</section>

<section id="experience">
<h2>Experience</h2>
<div class="rows">
${map(experience, (r) => `<div><p class="muted">${esc(r.dates)}</p><div><h3>${esc(r.title)}</h3><p class="muted">${esc(r.org)}</p><ul>${map(r.points, (p) => `<li>${esc(p)}</li>`)}</ul></div></div>`)}
</div>
</section>

<section id="education">
<h2>Education</h2>
<div class="rows">
${map(education, ([d, s, y]) => `<div><p class="muted">${esc(y)}</p><div><h3>${esc(d)}</h3><p class="muted">${esc(s)}</p></div></div>`)}
</div>
</section>

<section id="skills">
<h2>Skills</h2>
<div class="grid">
${map(skills, ([g, items]) => `<div class="card"><h3>${esc(g)}</h3><ul class="tags">${map(items, (i) => `<li>${esc(i)}</li>`)}</ul></div>`)}
</div>
</section>

<section id="talks">
<h2>Talks</h2>
<div class="rows">
${map(talks, (t) => `<div><p class="muted">${esc(t.date)}</p><div><h3>${esc(t.title)}</h3><p class="muted">${esc(t.venue)}</p>${t.award ? `<p class="badge">${esc(t.award)}</p>` : ""}</div></div>`)}
</div>
</section>

<section id="awards">
<h2>Awards and funding</h2>
<ul class="awards">${map(awards, ([n, d]) => `<li><b>${esc(n)}</b><span class="muted">${esc(d)}</span></li>`)}</ul>
</section>

<section id="news">
<h2>In the news</h2>
<ul>${map(press, (l) => `<li>${link(l)}</li>`)}</ul>
</section>
</div>
</main>

<footer id="contact"><div class="wrap">
  <h2>Let's talk</h2>
  <p>I am open to research collaborations, speaking invitations and computational science roles.</p>
  <div class="actions">
    <a class="btn primary" href="mailto:${profile.email}">${profile.email}</a>
    ${map(profile.links, (l) => link(l))}
  </div>
  <p class="muted">© 2027 ${esc(profile.name)}. Built by Esdras Fleury.</p>
</div></footer>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/index.html`, html);
mkdirSync(`${out}/pages`, { recursive: true });
copyFileSync(`${here}/src/styles.css`, `${out}/styles.css`);
copyFileSync(`${here}/src/portrait.jpg`, `${out}/portrait.jpg`);
copyFileSync(`${here}/src/Denis_resume_CS.pdf`, `${out}/${profile.resume}`);
// Addresses from the previous site keep working by redirecting to the matching section.
const moved: [page: string, section: string][] = [
  ["CV", "experience"], ["Publications", "research"], ["Contributed_Talks", "talks"], ["Newsletter", "news"],
];
for (const [page, section] of moved) {
  const to = `../index.html#${section}`;
  writeFileSync(`${out}/pages/${page}.html`,
    `<!doctype html><meta charset="utf-8"><title>Page moved</title><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">This page has moved.</a>\n`);
}

console.log(`Built ${out}/index.html`);
