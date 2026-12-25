/* ============================================================
   BUILD SCRIPT  —  run:  node build.js

   Reads assets/data.js and writes real, static HTML files:
     index.html               the homepage
     pub/<slug>/index.html    one indexable page per publication
     sitemap.xml              the list of URLs for Google

   Why this exists: search engines and link previewers (LinkedIn, X,
   Slack) do not reliably run JavaScript. Pre-rendering means your
   name and your papers are in the HTML itself, so they get indexed.

   You edit assets/data.js, then run `node build.js`, then push.
   ============================================================ */

const fs = require("fs");
const path = require("path");

/* ---- CHANGE THIS if you buy a custom domain --------------- */
const SITE_URL = "https://mojtaba-ja.github.io";
/* e.g. "https://mojtabajafarian.com"  — no trailing slash     */

const ORCID = "https://orcid.org/0009-0006-0556-5520"; // paste your ORCID URL once you have one, e.g. "https://orcid.org/0000-0002-..."

/* ---- Search engine site verification ----------------------
   Google Search Console → Add property → URL prefix → HTML tag.
   It shows: <meta name="google-site-verification" content="XXXX" />
   Paste ONLY the XXXX part below, rebuild, push, then click Verify.
   Bing Webmaster Tools works the same way (or just import from Google). */
const GOOGLE_SITE_VERIFICATION = "B2QqojRW1LKfEUjStZuc9L0hT_cprjbRgYsFQrWjpzM";
const BING_SITE_VERIFICATION = "AF2042ABB00E720DFEB8D8479C84F0A4";

/* ---- Cache busting ----------------------------------------
   Browsers cache CSS and JS hard. Without this, editing style.css and
   pushing leaves visitors — and you — looking at the old design until the
   cache expires. Appending a hash of the file's own contents means the URL
   changes only when the file changes, so updates appear immediately and
   unchanged files stay cached. */
const crypto = require("crypto");
const assetHash = (rel) => {
  try {
    const buf = fs.readFileSync(path.join(__dirname, rel));
    return crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "0";
  }
};
const CSS_V = assetHash("assets/style.css");
const JS_V = assetHash("assets/site.js");
const ICON_V = assetHash("assets/favicon.png");

/* ---- Load data.js as the single source of truth ----------- */
const src = fs.readFileSync(path.join(__dirname, "assets", "data.js"), "utf8");
const load = new Function(
  src +
    "\nreturn {profile,links,interests,publications,pubSections,presentations,talkSections," +
    "research,code,showcase,news,experience,teaching,education,awards,funding,mentoring," +
    "affiliations,skills};"
);
const D = load();

/* ---- Helpers ---------------------------------------------- */
const stripTags = (s) => String(s).replace(/<[^>]*>/g, "");
// JSON-LD holds plain text, not HTML — turn &amp; back into & etc.
const unescapeHtml = (s) =>
  String(s)
    .replace(/&amp;/g, "&")
    .replace(/&mdash;/g, "—")
    .replace(/&middot;/g, "·")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const collapse = (s) => unescapeHtml(stripTags(s)).replace(/\s+/g, " ").trim();
// Same whitespace tidy-up, but for text that goes straight into the page and is
// allowed to carry its own <strong>/<em>. collapse() is for plain-text slots
// (JSON-LD, meta tags) and would strip that emphasis out.
const tidy = (s) => String(s).replace(/\s+/g, " ").trim();
const attr = (s) =>
  collapse(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const BADGE_LABEL = {
  published: "Published",
  review: "Under Review",
  revision: "In Revision",
  preprint: "Preprint",
  prep: "In Prep",
};

const badge = (status) =>
  status && BADGE_LABEL[status]
    ? `<span class="badge badge-${status}">${BADGE_LABEL[status]}</span>`
    : "";

const fmtDate = (iso) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  // US style abbreviates months with a period; May is a full word, so no dot.
  return d
    .toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    .replace(/^(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec) /, "$1. ");
};

const paragraphs = (text) =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .map((p) => `<p>${p}</p>`)
    .join("");

/* Link icons, inline so the page still has zero external requests. Keyed by the
   link's own name in data.js — a link with no matching icon just renders its
   label, so adding a link never breaks the row. Icons are decorative: the label
   is always there beside them, which is what keeps the row readable for anyone
   who does not recognise a given mark (Scholar and ORCID especially). */
const ICONS = {
  Email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>`,
  Scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V17c0 1.3 2.7 2.5 6 2.5s6-1.2 6-2.5v-5.5"/></svg>`,
  GitHub: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>`,
  LinkedIn: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.98h4.56V24H.22V8.98Zm7.9 0h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7V24h-4.56v-7.38c0-1.76-.03-4.02-2.45-4.02-2.45 0-2.83 1.92-2.83 3.9V24H8.12V8.98Z"/></svg>`,
  CV: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg>`,
};

/* ---- Section renderers ------------------------------------ */
/* The bar at the top of every page: the name, the few sections a visitor looks
   for, in the order they come on the page, and the theme button. Every item jumps
   to its section on the home page. `home` is "" there and the way back to it
   elsewhere. Items marked `wide` are left out on phones, where they would not fit:
   Research comes right after the masthead there, Education and Skills right after
   Experience. */
const MENU = [
  ["research", "Research", "wide"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["education", "Education", "wide"],
  ["skills", "Skills", "wide"],
  ["publications", "Publications"],
  ["contact", "Contact"],
];
const topbar = (home) =>
  `<div class="topbar"><div class="topbar-in">
      <a class="brand" href="${home || "#top"}">${D.profile.name}</a>
      <nav class="topnav" aria-label="Main">
        ${MENU.map(([id, label, cls]) => `<a${cls ? ` class="${cls}"` : ""} href="${home}#${id}">${label}</a>`).join("\n        ")}
      </nav>
      <button id="theme-toggle" type="button">
        <span class="when-dark">&#9728;&#65038;<span class="tw"> Light Mode</span></span>
        <span class="when-light">&#9789;<span class="tw"> Dark Mode</span></span>
      </button>
    </div></div>`;

/* The last thing on the page: what he is looking for and how to reach him. */
const contact = (base) => {
  const mail = D.links.find((l) => l.name === "Email").url;
  const li = D.links.find((l) => l.name === "LinkedIn").url;
  return `<p>${D.profile.contact}</p>
    <div class="linkrow"><a href="${mail}">${ICONS.Email}${mail.replace("mailto:", "")}</a><a href="${li}" target="_blank" rel="noopener noreferrer">${ICONS.LinkedIn}LinkedIn</a><a href="${base}assets/cv.pdf" target="_blank" rel="noopener noreferrer">${ICONS.CV}CV</a></div>`;
};

function masthead(base) {
  const linkHtml = D.links
    .map((l) => {
      const absolute = /^https?:/.test(l.url);
      const mail = l.url.startsWith("mailto:");
      const file = /\.(pdf|docx?)$/i.test(l.url);
      // Anything not absolute and not mail is ours, so it takes the page's base.
      const url = absolute || mail ? l.url : base + l.url;
      // A PDF opens in its own tab: clicking it should never cost someone the
      // page they were reading, and a browser's PDF viewer replacing the site
      // is exactly that.
      const attrs =
        absolute || file ? ` target="_blank" rel="noopener noreferrer"` : "";
      return `<a href="${url}"${attrs}>${ICONS[l.name] || ""}${l.name}</a>`;
    })
    .join("");

  return `
    <header class="masthead">
      <img class="avatar" src="${base}${D.profile.image}" alt="${attr(D.profile.name)}" width="250" height="375">
      <div class="identity">
        <h1>${D.profile.name}</h1>
        <div class="subtitle"><div class="parts"><span>${D.profile.title}</span>${
          D.profile.location ? ` <span>${D.profile.location}</span>` : ""
        }</div></div>
        ${D.profile.statement ? `<p class="statement">${D.profile.statement}</p>` : ""}
        <p>${D.profile.bio}</p>
        ${D.profile.research ? `<p>${D.profile.research}</p>` : ""}
        <div class="linkrow">${linkHtml}</div>
      </div>
    </header>`;
}

/* Each renderer below returns only what goes INSIDE a section. The section
   wrapper, its id and its <h2> are added once, in homeSections(), so the jump
   nav and the page can never drift apart. */
/* What he works on, one line per topic: the label, then what it is. */
const researchTable = () =>
  `<dl class="spec">${D.profile.researchPoints
    .map((p) => p.replace(/^<strong>(.*?):<\/strong>\s*/, "<dt>$1</dt><dd>") + "</dd>")
    .join("")}</dl>`;

/* Papers link out — DOI, IEEE Xplore, SSRN, Scholar. We used to mirror each
   abstract on a local /pub/<slug>/ page; that duplicated text the publisher
   already hosts at a canonical URL, which is the definition of thin content,
   and it asked a reader to take a detour to a copy instead of going to the
   source. The abstracts stay in data.js as a record; nothing renders them. */

function pubItem(p, base) {
  const parts = (p.links || []).map(
    (l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
  );
  if (p.bibtex) parts.push(`<button type="button" class="cite" data-cite="${p.bibtex.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">Cite</button>`);
  // Link the title to the paper itself, when there is somewhere to send them.
  const titleHtml =
    p.links && p.links.length
      ? `<a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">${p.title}</a>`
      : p.title;

  const note = p.note ? ` <span class="muted">(${p.note})</span>` : "";
  const linkLine = parts.length
    ? `<div class="pub-links">${parts.join(`<span class="sep"> &middot; </span>`)}</div>`
    : "";

  const statusBadge = p.group === "peer-reviewed" ? "" : badge(p.status);

  return `
        <li>
          <div class="pub-title">${titleHtml}${statusBadge}</div>
          <div class="pub-authors">${p.authors}</div>
          <div class="pub-venue">${p.venues.join(" &middot; ")}${note}</div>
          ${linkLine}
        </li>`;
}

/* One list per group, in the order pubSections gives them, so the page reads
   the way the CV does instead of as one undifferentiated pile. */
const pubList = (key, base) => {
  const items = D.publications.filter((p) => p.group === key);
  return items.length ? `<ol class="pubs">${items.map((p) => pubItem(p, base)).join("")}</ol>` : "";
};

/* Talks and posters. Same shape as the papers, minus links and badges —
   these are events, not artifacts anyone can download. */
const talkList = (key) => {
  const items = D.presentations.filter((t) => t.type === key);
  if (!items.length) return "";
  const li = items
    .map(
      (t) => `
        <li>
          <div class="pub-title">${t.title}</div>
          <div class="pub-authors">${t.authors}</div>
          <div class="pub-venue">${t.venue} &middot; ${t.date}${
            t.note ? ` <span class="muted">(${t.note})</span>` : ""
          }</div>
        </li>`
    )
    .join("");
  return `<ol class="pubs">${li}</ol>`;
};

const news = () => {
  const items = [...D.news]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(
      (n) =>
        `<li><span class="when">${fmtDate(n.date)}</span><span class="what">${n.text}</span></li>`
    )
    .join("");
  return `<ul class="news">${items}</ul>`;
};

/* Dated role blocks — Experience and Teaching are the same shape.
   compact: heading line only. The homepage wants the trajectory at a glance;
   the CV page wants the bullets. */
/* The city is shown once: skipped when the organization's name already has it. */
const orgPlace = (e) => {
  if (!e.location) return "";
  const city = e.location.split(",")[0].trim();
  return city && e.org.includes(city) ? "" : ` &middot; ${e.location}`;
};

const roles = (items, compact) =>
  items
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-role">${e.role}</span>
          <span class="entry-when">${e.dates}</span>
        </div>
        <div class="entry-org">${e.org}${orgPlace(e)}</div>
        ${compact ? "" : `<ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>`}
      </div>`
    )
    .join("");

const experience = (compact) => roles(D.experience, compact);
const teaching = () => roles(D.teaching);

const education = () =>
  D.education
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-role">${e.degree}</span>
          <span class="entry-when">${e.dates}</span>
        </div>
        <div class="entry-org">${e.school}${e.note ? " &middot; " + e.note : ""}</div>
      </div>`
    )
    .join("");

/* Mentees grouped under the program that funds them, so a reader can tell the
   NSF REU students from the VIP teams at a glance. */
const mentoring = () =>
  D.mentoring
    .map(
      (g) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-role">${g.program}</span>
          <span class="entry-when">${g.dates}</span>
        </div>
        <ul class="roster">${g.entries
          .map((m) => `<li><strong>${m.name}</strong> &middot; ${m.detail}</li>`)
          .join("")}</ul>
      </div>`
    )
    .join("");

const list = (arr) => `<ul>${arr.map((x) => `<li>${x}</li>`).join("")}</ul>`;

const skills = () =>
  D.skills
    .map(
      (s) =>
        `<div class="skill-row"><span class="skill-group">${s.group}:</span> ${s.items}</div>`
    )
    .join("");

/* Section ids come from the nav label, so the URL of an anchor reads the way
   the link does: #working-papers, not #working. */
const slugId = (label) =>
  collapse(label).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Selected research. Each entry is a figure (when the work is public), a short
   plain-language paragraph, and links. Entries with neither figure nor stats
   still read correctly — the figure block is simply absent. */
const researchLinks = (r, base) =>
  (r.links || []).length
    ? `<div class="pub-links">${r.links
        .map((l) => {
          const internal = !/^https?:/.test(l.url);
          const href = internal ? base + l.url : l.url;
          const attrs = internal ? "" : ` target="_blank" rel="noopener noreferrer"`;
          return `<a href="${href}"${attrs}>${l.label}</a>`;
        })
        .join(`<span class="sep"> &middot; </span>`)}</div>`
    : "";

/* Three headline numbers, for the project that has results but no public figure.
   Plain text in the page's own ink — a number is not a series, so it gets no
   color of its own. */
const statRow = (stats) =>
  `<div class="stats">${stats
    .map(
      (t) =>
        `<div class="stat"><div class="stat-value">${t.value}</div><div class="stat-label">${t.label}</div></div>`
    )
    .join("")}</div>`;

/* One film, one look, wherever it appears. The page's script starts it when it
   is on the screen and pauses it when it is not, so nothing downloads before a
   visitor gets there. The browser's own controls stay in the HTML for a
   visitor without JavaScript or with reduced motion. `small` names the card's
   version of the film (larger lettering), which the script uses on a phone. */
const demoVideo = (v, base) =>
  `<video class="demo" src="${base}${v.src}" poster="${base}${v.poster}"${
    v.small ? ` data-small="${base}assets/img/${v.small}-card.mp4" data-small-poster="${base}assets/img/thumbs/${v.small}.jpg"` : ""
  }
            width="${v.width}" height="${v.height}" aria-label="${attr(v.alt)}"
            controls muted loop playsinline preload="none"></video>`;

const researchList = (base) =>
  D.research
    .filter((r) => !r.hidden)
    .map((r) => {
      const film = r.video
        ? `<figure class="fig">
          ${demoVideo(r.video, base)}
          <figcaption>${tidy(r.video.caption)}</figcaption>
        </figure>`
        : "";
      const fig = r.image
        ? `<figure class="fig">
          <button type="button" class="zoom" aria-label="Enlarge figure"><img src="${base}${r.image.src}" alt="${attr(r.image.alt)}" width="${r.image.width}" height="${r.image.height}" loading="lazy" decoding="async"></button>
          <figcaption>${r.image.caption}</figcaption>
        </figure>`
        : "";
      return `
      <article class="project" id="${r.id}">
        <h3>${r.title}${badge(r.status)}</h3>
        <p class="hook">${tidy(r.hook)}</p>
        <ul class="points">${(r.points || [])
          .map((p) => `<li>${tidy(p)}</li>`)
          .join("")}</ul>
        ${r.stats ? statRow(r.stats) : ""}
        ${film}
        ${fig}
        ${researchLinks(r, base)}
      </article>`;
    })
    .join("");

/* Public repositories. One may carry a demo and lead the section; the rest stay
   terse — a name, what it is, what it is written in. */
const featuredTool = (f, base, id) => {
  const v = f.video;
  return `
      <article class="tool" id="${id}">
        <h3>${f.title}</h3>
        <p class="hook">${tidy(f.hook)}</p>
        ${f.note ? `<div class="tool-note">${tidy(f.note)}</div>` : ""}
        <div class="pub-venue">${f.meta}</div>
        <figure class="fig">
          ${demoVideo(v, base)}
        </figure>
        <div class="pub-links">${f.links
          .map(
            (l) =>
              `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
          )
          .join(`<span class="sep"> &middot; </span>`)}</div>
      </article>`;
};

const codeList = (base) => {
  const lead = D.code.filter((c) => c.featured);
  const rest = D.code.filter((c) => !c.featured);
  return (
    lead.map((c) => featuredTool(c.featured, base, c.name)).join("") +
    `<ul class="repos">${rest
      .map(
        (c) => `
        <li>
          <div class="pub-title"><a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name}</a></div>
          <div class="pub-authors">${c.detail}</div>
          <div class="pub-venue">${c.lang}</div>
        </li>`
      )
      .join("")}</ul>`
  );
};

/* Thumbnail cards. The whole card is one link (a bigger target than a title,
   and one tab stop per project). `page` is "" on /projects/ and "projects/" on
   the home page, so an in-page anchor like #bike-od becomes projects/#bike-od.
   A card with a video plays it on hover or focus and shows the still otherwise:
   motion the visitor asked for, and nothing downloads until then. A touch screen
   has no hover, so there the card in view plays its film once (site.js). */
const cardGrid = (base, page) =>
  `<div class="cards">${D.showcase
    .map((c) => {
      const external = /^https?:/.test(c.href);
      const href = external ? c.href : page + c.href;
      const attrs = external ? ` target="_blank" rel="noopener noreferrer"` : "";
      const vid = c.video
        ? `<video class="card-video" src="${base}${c.video}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`
        : "";
      return `
      <a class="card" href="${href}"${attrs}>
        <span class="card-media">
          <img src="${base}${c.thumb}" alt="" width="800" height="500" loading="lazy" decoding="async">${vid}
        </span>
        <span class="card-body">
          <span class="card-kind">${c.kind}${external ? " &#8599;" : ""}${badge(c.status)}</span>
          <span class="card-title">${c.title}</span>
          <span class="card-text">${tidy(c.text)}</span>
        </span>
      </a>`;
    })
    .join("")}</div>`;

/* ---- The page, as one ordered list of sections -------------
   Ordered for a stranger arriving from a search, not for a CV reader: what is
   he doing now (News), what does the work look like (Selected Research, with
   figures), what has it produced (Publications, Code), and only then who he is
   (Education, Experience) and the supporting record. Talks sit below Experience
   on purpose — one TRB paper and six posters should not outrank the papers.
   `short` is the label used in the jump nav. */
function collect(fn) {
  const out = [];
  fn((id, title, inner, short) => {
    if (inner) out.push({ id, title, inner, short: short || title });
  });
  return out;
}

/* THE HOME PAGE IS THE CV.
   There is no second web copy of it. A visitor who wants the record reads this
   page; a recruiter who wants a file clicks CV in the masthead and gets the
   file. Two web pages holding the same content was one page too many, and it
   split the search ranking between them.

   Order: current research, projects and recent news first, then the core record (Experience,
   Education, Skills) so both consulting/industry visitors and faculty readers
   see roles, degrees, and tools early, followed by papers and presentations,
   then what they earned (awards, funding), then students (teaching, mentoring).

   Projects (his choice, Dec. 10, 2026) come right after Current Research, as
   one grid of small picture cards: a visitor sees the work on the first
   screens. The figures, write-ups and full demos stay on /projects/, which
   each card and the link under the grid open. On phones the grid is one row
   that swipes sideways, so it takes one card's height. */
const homeSections = (base) =>
  collect((add) => {
    add("research", D.profile.researchTitle, researchTable());
    add("projects", "Projects", `${cardGrid(base, base + "projects/")}
    <p class="cta"><a href="${base}projects/">All projects, figures and code &rarr;</a></p>`);
    add("news", "News", news());
    add("experience", "Experience", experience(false));
    add("education", "Education", education());
    add("skills", "Technical Skills", skills(), "Skills");
    D.pubSections.forEach((g) => add(slugId(g.short), g.title, pubList(g.key, base), g.short));
    D.talkSections.forEach((g) => add(slugId(g.short), g.title, talkList(g.key), g.short));
    add("awards", "Awards", list(D.awards));
    add("funding", "Research Funding", list(D.funding), "Funding");
    add("teaching", "Teaching", teaching());
    add("mentoring", "Mentoring", mentoring());
    add("contact", "Contact", contact(base));
  });

/* The projects page: everything that earns its space by being looked at.
   One page rather than one page per project — a per-project
   page would be a near-empty page, and this way a reader scrolls through
   the whole body of work instead of navigating it. */
const projectSections = (base) =>
  collect((add) => {
    add("research", "Selected Research", researchList(base), "Research");
    add("code", "Code", codeList(base));
  });

/* One row of jump links. The page is long enough now that landing on it with
   no map is a worse experience than the extra row costs. */
const sectionNav = (sections, extra) =>
  `<nav class="sectionnav" aria-label="Sections">${[
    ...sections.map((x) => `<a href="#${x.id}">${x.short}</a>`),
    ...(extra || []),
  ].join(" ")}</nav>`;

const sectionHtml = (x) =>
  `<section id="${x.id}"><h2>${x.title}</h2>${x.inner}</section>`;

const footer = () =>
  `<footer>&copy; ${new Date().getFullYear()} ${D.profile.name}<span>Updated ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span></footer>`;

/* ---- Structured data: tells Google you are a person -------- */
function personJsonLd() {
  // ORCID is not in the visible link row — almost nobody clicks it — but it
  // still belongs here: this is how a search engine ties your name to your
  // publication record. Machines read sameAs; people read the link row.
  const sameAs = [
    ...new Set([...D.links.filter((l) => /^https?:/.test(l.url)).map((l) => l.url), ORCID]),
  ].filter(Boolean);

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: D.profile.name,
      alternateName: ["Mojtaba Jafarian", "M. Jafarian Abyaneh"],
      url: SITE_URL + "/",
      image: SITE_URL + "/" + D.profile.image,
      jobTitle: D.profile.title,
      ...(D.profile.location
        ? { homeLocation: { "@type": "Place", name: D.profile.location } }
        : {}),
      description: collapse(D.profile.description),
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Florida Atlantic University",
        url: "https://www.fau.edu/",
      },
      // Past institutions only, de-duplicated — the current one is `affiliation`.
      alumniOf: [...new Set(D.education.map((e) => e.school))]
        .filter((s) => s !== "Florida Atlantic University")
        .map((name) => ({ "@type": "CollegeOrUniversity", name })),
      knowsAbout: D.interests.map(collapse),
      sameAs,
    },
    null,
    2
  );
}


/* ---- Page shell ------------------------------------------- */
// Line breaks. Every line fills its width (no balanced lines, which leave a hole at the right
// on a phone), and only SHORT things are kept on one line: "Multi-Agent", "2026–2027",
// "(NSF REU)", initials with a surname, "Vol. 7", "May 2026", "Boca Raton", and a short last
// word with the word before it ("the NIH."). Longer ones ("(Poster presentation)") stay whole
// only on wide screens (nb-wide): on a phone they would leave a hole too.
// Only visible text is touched (between > and <), never an attribute or a script.
const KEEP = /\([^()]{3,30}\)[.,:]?|[A-Za-z0-9]+(?:[-–][A-Za-z0-9]+)+[.,]?/g;
const GLUE = /\b((?:[A-Z]|Dr|pp|Vol|No(?!\. [\w-]{9})|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.|May(?= 2)|Boca|New(?= York)|Jinwoo|ACI|IEEE(?= (?:OJ|T)-)) (?=[A-Z0-9])/g;
const LAST = /(\S+) ((?:<[a-z][^>]*>)*[^\s<>]{1,22}(?:<\/[a-z]+>)*[^\s<>]{0,3})(?=\s*(?:<\/span>\s*)*(?:<\/(?:p|li|dd|div|figcaption|a|h2|h3)>|<span class="badge|<\/span>\s*<span class="card-))/g;
const shown = (t) => t.replace(/<[^>]*>/g, "").replace(/^.*>/, "").replace(/&[a-z]+;/g, " "); // the letters a reader sees
const keepTogether = (html) =>
  html
    .split(/(<script[\s\S]*?<\/script>)/)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/>[^<]+/g, (t) =>
              t
                .replace(GLUE, "$1&nbsp;")
                .replace("Jafarian Abyaneh", (n, at, all) => (/M\.&nbsp;$/.test(all.slice(0, at)) ? "Jafarian&nbsp;Abyaneh" : n))
                .replace(/, (?=(?:FL|NY|DC)\b)/g, ",&nbsp;")
                .replace(/Zare Hosseinzadeh|Ghodrati Amiri|Seyed Razzaghi|Ghadimi Hamzehkolaei/g, '\u0001$&\u0002') // two-word surnames
                .replace(/ (&middot;|·) /g, "&nbsp;$1 ")
                .replace(KEEP, (w) => `<span class="${shown(w).length > (w[0] === "(" ? 15 : 13) ? "nb-wide" : "nb"}">${w}</span>`)
                .replace(/\u0001/g, '<span class="nb-wide">').replace(/\u0002/g, "</span>")
            )
            .replace(LAST, (all, before, last) =>
              shown(last).length <= 5 || shown(before).length + 1 + shown(last).length <= 17 ? `${before}&nbsp;${last}` : all
            )
    )
    .join("");

function page({ title, description, canonical, body, base, jsonLd, ogType, ogImage, bar, noindex }) {
  const ogImg = ogImage ? `${SITE_URL}/${ogImage}` : `${SITE_URL}/${D.profile.image}`;
  return `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${attr(title)}</title>
    <meta name="description" content="${attr(description)}" />
    <meta name="author" content="${attr(D.profile.name)}" />
    <meta name="robots" content="${noindex ? "noindex" : "index, follow, max-image-preview:large"}" />
    <link rel="canonical" href="${canonical}" />
${
  GOOGLE_SITE_VERIFICATION
    ? `    <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />\n`
    : ""
}${
      BING_SITE_VERIFICATION
        ? `    <meta name="msvalidate.01" content="${BING_SITE_VERIFICATION}" />\n`
        : ""
    }

    <meta property="og:type" content="${ogType || "website"}" />
    <meta property="og:site_name" content="${attr(D.profile.name)}" />
    <meta property="og:title" content="${attr(title)}" />
    <meta property="og:description" content="${attr(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImg}" />${ogImage ? `
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />` : ""}
    <meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}" />
    <meta name="twitter:title" content="${attr(title)}" />
    <meta name="twitter:description" content="${attr(description)}" />
    <meta name="twitter:image" content="${ogImg}" />

    <link rel="icon" type="image/png" sizes="192x192" href="${base}assets/favicon.png?v=${ICON_V}" />
    <link rel="apple-touch-icon" href="${base}assets/favicon.png?v=${ICON_V}" />
    <link rel="stylesheet" href="${base}assets/style.css?v=${CSS_V}" />

    <script type="application/ld+json">
${jsonLd}
    </script>

    <script>
      // Dark is the default (set on <html> above). Apply a saved choice
      // before first paint, so the page never flashes.
      (function () {
        try {
          var t = localStorage.getItem("theme");
          if (t === "light" || t === "dark")
            document.documentElement.setAttribute("data-theme", t);
        } catch (e) {}
      })();
    </script>
  </head>

  <body id="top"${bar.includes("href=\"#top\"") ? ` class="home"` : ""}>
    ${bar}
    <main class="container">
${keepTogether(body)}
    </main>
    <script src="${base}assets/site.js?v=${JS_V}"></script>
  </body>
</html>
`;
}

/* ---- Write the homepage ----------------------------------- */
const homeDescription = collapse(D.profile.description).slice(0, 300);

fs.writeFileSync(
  path.join(__dirname, "index.html"),
  page({
    title: `${D.profile.name} | ${D.profile.title}`,
    description: homeDescription,
    canonical: SITE_URL + "/",
    ogImage: D.profile.shareImage,
    base: "",
    bar: topbar(""),
    jsonLd: personJsonLd(),
    body: (() => {
      const sections = homeSections("");
      return [
        masthead(""),
        ...sections.map(sectionHtml),
        footer(),
      ].join("\n");
    })(),
  })
);

/* ---- Write the projects page -------------------------------
   The work with pictures in it. Kept off the home page so the record stays
   readable, and given its own URL so it can grow without pushing anything
   down. */
const projectsDir = path.join(__dirname, "projects");
fs.mkdirSync(projectsDir, { recursive: true });

fs.writeFileSync(
  path.join(projectsDir, "index.html"),
  page({
    title: `Projects | ${D.profile.name}`,
    description: `Research projects and open-source tools by ${D.profile.name}: hurricane wind simulation in Miami, trajectory prediction from LiDAR and video, travel demand estimation, an interactive structural analysis solver, and the FAU Steel Bridge 2027 team site.`,
    canonical: SITE_URL + "/projects/",
    ogImage: "assets/img/og-projects.jpg",
    base: "../",
    bar: topbar("../"),
    jsonLd: personJsonLd(),
    body: (() => {
      const sections = projectSections("../");
      const head = `
    <header class="pagehead">
      <h1>Projects</h1>
      <p class="muted">Hurricane wind simulation, deep learning for transportation,
        and open-source engineering tools.</p>
    </header>`;
      return [head, cardGrid("../", ""), sectionNav(sections), ...sections.map(sectionHtml), footer()].join("\n");
    })(),
  })
);

/* ---- /cv/ keeps working, as a redirect ---------------------
   The page that used to live here is now the home page. Anyone holding the old
   link — in an application, an email, a search result — still lands somewhere
   correct instead of on a 404. noindex so the two URLs never compete. */
const cvDir = path.join(__dirname, "cv");
fs.mkdirSync(cvDir, { recursive: true });
fs.writeFileSync(
  path.join(cvDir, "index.html"),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>CV | ${D.profile.name}</title>
    <link rel="canonical" href="${SITE_URL}/" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${SITE_URL}/" />
  </head>
  <body>
    <p>The CV is on the <a href="${SITE_URL}/">home page</a>, and as a
      <a href="${SITE_URL}/assets/cv.pdf">PDF</a>.</p>
  </body>
</html>
`
);

/* ---- 404.html: what a mistyped or old link shows ----------- */
fs.writeFileSync(
  path.join(__dirname, "404.html"),
  page({
    title: `Page not found | ${D.profile.name}`,
    description: "This page does not exist.",
    canonical: SITE_URL + "/",
    base: "/",
    noindex: true,
    bar: topbar("/"),
    jsonLd: personJsonLd(),
    body: `<header class="pagehead"><h1>Page not found</h1><p class="muted">The link may be old or mistyped.</p></header>
      <div class="actions"><a class="btn btn-main" href="/">Home page</a><a class="btn" href="/projects/">Projects</a></div>`,
  })
);

/* ---- sitemap.xml + robots.txt ------------------------------ */
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE_URL}/`, `${SITE_URL}/projects/`];

fs.writeFileSync(
  path.join(__dirname, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u, i) =>
      `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${
        i === 0 ? "1.0" : "0.8"
      }</priority>\n  </url>`
  )
  .join("\n")}
</urlset>
`
);

fs.writeFileSync(
  path.join(__dirname, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);

console.log(`Built for ${SITE_URL}`);
console.log(`  index.html`);
console.log(`  projects/index.html`);
console.log(`  cv/index.html        (redirect to /)`);
console.log(`  sitemap.xml             ${urls.length} URLs`);
console.log(`  robots.txt`);
