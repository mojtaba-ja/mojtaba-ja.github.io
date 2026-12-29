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

/* A link that leaves the site opens in its own tab and carries this small arrow. */
const ARROW = `<svg class="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9 9 3M4.2 3H9v4.8"/></svg>`;
const urlOf = (name) => D.links.find((l) => l.name === name).url;
const outLink = (url, label, cls) =>
  `<a${cls ? ` class="${cls}"` : ""} href="${url}" target="_blank" rel="noopener noreferrer">${label}${ARROW}</a>`;
/* The PDF opens in its own tab: reading it should never cost a visitor the page. */
const cvLink = (base, cls) =>
  `<a class="${cls}" href="${base}${urlOf("CV")}" target="_blank" rel="noopener">View CV</a>`;

/* ---- Section renderers ------------------------------------ */
/* The bar at the top of every page: the name, the few sections a visitor looks
   for, in the order they come on the page, the theme button and the CV. Every item jumps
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
      <a class="brand" href="${home || "#top"}"><span class="brand-name">${D.profile.name}</span><span class="brand-role">${D.profile.title.split(",")[0]}</span></a>
      <nav class="topnav" aria-label="Main">
        ${MENU.map(([id, label, cls]) => `<a${cls ? ` class="${cls}"` : ""} href="${home}#${id}">${label}</a>`).join("\n        ")}
      </nav>
      <button id="theme-toggle" type="button">
        <span class="when-dark">&#9728;&#65038;</span><span class="when-light">&#9789;&#65038;</span>
      </button>
      ${cvLink(home, "btn btn-light btn-small")}
    </div></div>`;

/* The last thing on the page: what he is looking for and how to reach him. The
   address is written out too: on a computer without a mail program the button does
   nothing, and a reader can still copy it. */
const contact = (base) => {
  const mail = urlOf("Email");
  return `<p class="lead">${D.profile.contact}</p>
    <p class="mail"><a href="${mail}">${mail.replace("mailto:", "")}</a></p>
    <div class="actions"><a class="btn btn-light" href="${mail}">Send an Email</a>${cvLink(base, "btn btn-line")}${outLink(urlOf("Scholar"), "Google Scholar", "btn btn-line")}${outLink(urlOf("LinkedIn"), "LinkedIn", "btn btn-line")}</div>`;
};

/* The first screen. Two buttons, the CV and the projects; the profiles and the
   email stay plain links. */
const masthead = (base) => `
    <header class="masthead">
      <div class="identity">
        <p class="eyebrow">${D.profile.affiliation}</p>
        <h1>${D.profile.name}</h1>
        <p class="role">${D.profile.title}</p>
        <p class="place">${D.profile.location}</p>
        <p class="statement">${D.profile.statement}</p>
        <p class="statement">${tidy(D.profile.bio)}</p>
        <div class="actions">${cvLink(base, "btn btn-main")}<a class="btn" href="#projects">View Projects</a></div>
        <div class="textlinks">${outLink(urlOf("Scholar"), "Google Scholar")}${outLink(urlOf("LinkedIn"), "LinkedIn")}${outLink(urlOf("GitHub"), "GitHub")}<a href="${urlOf("Email")}">Email</a></div>
      </div>
      <img class="avatar" src="${base}${D.profile.image}" alt="${attr(D.profile.name)}" width="320" height="427">
    </header>`;

/* Each renderer below returns only what goes INSIDE a section. The section
   wrapper, its id and its <h2> are added once, in homeSections(), so the jump
   nav and the page can never drift apart. */
/* What he works on: the topics side by side, each with a few short points. */
const researchTable = () =>
  `<div class="panel topics">${D.profile.researchPoints
    .map((t) => `<div class="topic"><h3>${t.topic}</h3><ul>${t.points.map((p) => `<li>${p}</li>`).join("")}</ul></div>`)
    .join("")}</div>`;

/* One row, the same in every section: the date or label on the left, the text in
   the middle, the links on the right. On phones the three stack. */
const row = (when, title, lines, links) => `
      <div class="row">
        <div class="when">${when}</div>
        <div class="body">
          <h3 class="row-title">${title}</h3>
          ${lines.filter(Boolean).join("\n          ")}
        </div>
        ${links ? `<div class="row-links">${links}</div>` : ""}
      </div>`;

/* Papers link out — DOI, IEEE Xplore, SSRN, Scholar. We used to mirror each
   abstract on a local /pub/<slug>/ page; that duplicated text the publisher
   already hosts at a canonical URL, which is the definition of thin content,
   and it asked a reader to take a detour to a copy instead of going to the
   source. The abstracts stay in data.js as a record; nothing renders them. */

/* The year has its own column, so it is taken off the end of the venue line. */
const lastYear = (v) => (String(v).match(/, ((?:19|20)\d\d)$/) || ["", ""])[1];

function pubItem(p) {
  const parts = (p.links || []).map((l) => outLink(l.url, l.label));
  if (p.bibtex) parts.push(`<button type="button" class="cite" data-cite="${p.bibtex.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">Cite</button>`);
  // Link the title to the paper itself, when there is somewhere to send them.
  const titleHtml =
    p.links && p.links.length
      ? `<a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">${p.title}</a>`
      : p.title;
  const note = p.note ? ` <span class="muted">(${p.note})</span>` : "";
  const statusBadge = p.group === "peer-reviewed" ? "" : badge(p.status);
  const year = lastYear(p.venues[0]);
  const venues = p.venues.map((v) => (year ? v.replace(`, ${year}`, "") : v));

  return row(
    year,
    titleHtml + (statusBadge && `<span class="sp"> </span>${statusBadge}`),
    [`<div class="pub-authors">${p.authors}</div>`, `<div class="pub-venue">${venues.join(" &middot; ")}${note}</div>`],
    parts.join("")
  );
}

/* One list per group, in the order pubSections gives them, so the page reads
   the way the CV does instead of as one undifferentiated pile. */
const pubList = (key) => D.publications.filter((p) => p.group === key).map(pubItem).join("");

/* Talks and posters: the same rows, without links and badges. These are events,
   not files anyone can download. */
const talkList = (key) =>
  D.presentations
    .filter((t) => t.type === key)
    .map((t) =>
      row(t.date, t.title, [
        `<div class="pub-authors">${t.authors}</div>`,
        `<div class="pub-venue">${t.venue}${t.note ? ` <span class="muted">(${t.note})</span>` : ""}</div>`,
      ])
    )
    .join("");

const news = () =>
  [...D.news]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((n) => `<div class="row plain"><div class="when">${fmtDate(n.date)}</div><div class="body">${n.text}</div></div>`)
    .join("");

/* Experience and Teaching are the same shape. */
/* The city is shown once: skipped when the organization's name already has it. */
const orgPlace = (e) => {
  if (!e.location) return "";
  const city = e.location.split(",")[0].trim();
  return city && e.org.includes(city) ? "" : `<span class="dot"> &middot; </span><span class="where">${e.location}</span>`;
};

const roles = (items) =>
  items
    .map((e) =>
      row(e.dates, e.role, [
        `<div class="org">${e.org}${orgPlace(e)}</div>`,
        `<ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>`,
      ])
    )
    .join("");

const education = () =>
  D.education
    .map((e) => row(e.dates, e.degree, [`<div class="org">${e.school}</div>`, e.note && `<div class="pub-venue">${e.note}</div>`]))
    .join("");

const awards = () =>
  D.awards.map((a) => row(a.date, a.name, [a.detail && `<div class="pub-venue">${a.detail}</div>`])).join("");

const funding = () =>
  D.funding.map((f) => row(f.agency, f.name, [f.detail && `<div class="pub-venue">${f.detail}</div>`])).join("");

/* Mentees grouped under the program that funds them, so a reader can tell the
   NSF REU students from the VIP teams at a glance. */
const mentoring = () =>
  D.mentoring
    .map((g) =>
      row(g.dates, g.program, [
        `<ul>${g.entries.map((m) => `<li><strong>${m.name}</strong> &middot; ${m.detail}</li>`).join("")}</ul>`,
      ])
    )
    .join("");

const skills = () =>
  D.skills
    .map((s) => `<div class="row plain"><div class="when">${s.group}</div><div class="body">${s.items}</div></div>`)
    .join("");

/* Section ids come from the nav label, so the URL of an anchor reads the way
   the link does: #working-papers, not #working. */
const slugId = (label) =>
  collapse(label).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Selected research. Each entry is a row like the others: the status on the left,
   the write-up with its film and figure in the middle, the links on the right. */
const researchLinks = (r, base) =>
  (r.links || [])
    .map((l) => (/^https?:/.test(l.url) ? outLink(l.url, l.label) : `<a href="${base + l.url}">${l.label}</a>`))
    .join("");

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

const article = (id, label, title, inner, links) => `
      <article class="row project"${id ? ` id="${id}"` : ""}>
        <div class="when">${label}</div>
        <div class="body">
          <h3 class="row-title">${title}</h3>
          ${inner}
        </div>
        ${links ? `<div class="row-links">${links}</div>` : ""}
      </article>`;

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
      return article(
        r.id,
        badge(r.status),
        r.title,
        `<p class="hook">${tidy(r.hook)}</p>
          <ul>${(r.points || []).map((p) => `<li>${tidy(p)}</li>`).join("")}</ul>
          ${r.stats ? statRow(r.stats) : ""}
          ${film}
          ${fig}`,
        researchLinks(r, base)
      );
    })
    .join("");

/* Public repositories. One may carry a demo and lead the section; the rest stay
   terse — a name, what it is, what it is written in. */
const codeList = (base) =>
  [...D.code.filter((c) => c.featured), ...D.code.filter((c) => !c.featured)]
    .map((c) => {
      const f = c.featured;
      if (!f)
        return article("", c.lang, `<a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name}</a>`,
          `<p>${c.detail}</p>`, outLink(c.url, "GitHub"));
      return article(
        c.name,
        c.lang,
        f.title,
        `<p class="hook">${tidy(f.hook)}</p>
          ${f.note ? `<p>${tidy(f.note)}</p>` : ""}
          <p class="pub-venue">${f.meta}</p>
          <figure class="fig">
            ${demoVideo(f.video, base)}
          </figure>`,
        f.links.map((l) => outLink(l.url, l.label)).join("")
      );
    })
    .join("");

/* Thumbnail cards. The whole card is one link (a bigger target than a title,
   and one tab stop per project). `page` is "" on /projects/ and "projects/" on
   the home page, so an in-page anchor like #bike-od becomes projects/#bike-od.
   A card with a video plays it on hover or focus and shows the still otherwise:
   motion the visitor asked for, and nothing downloads until then. A touch screen
   has no hover, so there the card in view plays its film once (site.js).
   On a computer the cards run three to a row, and the first two or four are wider
   when that is what it takes to fill every row to its end. */
const cardGrid = (base, page) => {
  const wide = [0, 4, 2][D.showcase.length % 3];
  return `<div class="cards">${D.showcase
    .map((c, i) => {
      const external = /^https?:/.test(c.href);
      const href = external ? c.href : page + c.href;
      const attrs = external ? ` target="_blank" rel="noopener noreferrer"` : "";
      const vid = c.video
        ? `<video class="card-video" src="${base}${c.video}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`
        : "";
      return `
      <a class="card${i < wide ? " card-wide" : ""}" href="${href}"${attrs}>
        <span class="card-media">
          <img src="${base}${c.thumb}" alt="" width="800" height="500" loading="lazy" decoding="async">${vid}
        </span>
        <span class="card-body">
          <span class="card-kind">${c.kind}${external ? ARROW : ""}${badge(c.status)}</span>
          <span class="card-title">${c.title}</span>
          <span class="card-text">${tidy(c.text)}</span>
        </span>
      </a>`;
    })
    .join("")}</div>`;
};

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

/* The home page holds the whole record; there is no second web copy of the CV.

   Order: current research, projects and recent news, then the core record (Experience,
   Education, Skills), papers and presentations, awards and funding, then the students
   (teaching, mentoring).

   Projects come right after Current Research, as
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
    add("experience", "Experience", roles(D.experience));
    add("education", "Education", education());
    add("skills", "Technical Skills", skills(), "Skills");
    D.pubSections.forEach((g) => add(slugId(g.short), g.title, pubList(g.key), g.short));
    D.talkSections.forEach((g) => add(slugId(g.short), g.title, talkList(g.key), g.short));
    add("awards", "Awards", awards());
    add("funding", "Research Funding", funding(), "Funding");
    add("teaching", "Teaching", roles(D.teaching));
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
  ].join("")}</nav>`;

/* Every section reads the same way: the title on top, its rows under it. */
const sectionHtml = (x) =>
  `<section id="${x.id}"><h2>${x.title}</h2><div class="content">${x.inner}</div></section>`;

/* The text column in the middle of the window. */
const column = (html) => `<div class="container">\n${html}\n</div>`;

/* The page ends in a navy band from edge to edge, like the top bar. On the home
   page it holds Contact; the last line (name and date) closes it on every page. */
const band = (x) =>
  x
    ? `<section id="${x.id}" class="panel band"><div class="container"><h2>${x.title}</h2>${x.inner}\n${footer()}</div></section>`
    : `<div class="panel band band-end"><div class="container">${footer()}</div></div>`;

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
const LAST = /(\S+) ((?:<[a-z][^>]*>)*[^\s<>]{1,22}(?:<\/[a-z]+>)*[^\s<>]{0,3})(?=\s*(?:<\/span>\s*)*(?:<\/(?:p|li|dd|div|figcaption|h2|h3)>|<\/a>(?!\s+[a-z]|[^\s<])|<span class="badge|<\/span>\s*<span class="card-))/g;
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
                .replace(KEEP, (w) =>
                  shown(w).length > (w[0] === "(" ? 15 : 13)
                    ? `<span class="nb-wide">${w.replace(/(?:formerly )?[A-Z]-[A-Z]+/g, '<span class="nb">$&</span>')}</span>`
                    : `<span class="nb">${w}</span>`
                )
                .replace(/\u0001/g, '<span class="nb-wide">').replace(/\u0002/g, "</span>")
            )
            .replace(LAST, (all, before, last) =>
              shown(last).length <= 5 || (shown(last).length <= 11 && shown(before).length + 1 + shown(last).length <= 17) ? `${before}&nbsp;${last}` : all
            )
    )
    .join("");

function page({ title, description, canonical, body, base, jsonLd, ogType, ogImage, bar, noindex }) {
  // Telegram, LinkedIn and others save the picture by its address, so a new picture needs a new address.
  const ogImg = ogImage ? `${SITE_URL}/${ogImage}?v=${assetHash(ogImage)}` : `${SITE_URL}/${D.profile.image}`;
  return `<!doctype html>
<html lang="en" data-theme="light">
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
      // Light or dark follows the visitor's own device setting, unless they
      // picked the other one with the button. Set before first paint, so the
      // page never flashes.
      (function () {
        var t = null;
        try { t = localStorage.getItem("theme"); } catch (e) {}
        if (t !== "light" && t !== "dark")
          t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", t);
      })();
    </script>
  </head>

  <body id="top"${bar.includes("href=\"#top\"") ? ` class="home"` : ""}>
    ${bar}
    <main>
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
      const last = sections.pop(); // Contact
      return column([masthead(""), ...sections.map(sectionHtml)].join("\n")) + "\n" + band(last);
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
      <p class="lead">Hurricane wind simulation, deep learning for transportation,
        and open-source engineering tools.</p>
    </header>`;
      return column([head, cardGrid("../", ""), sectionNav(sections), ...sections.map(sectionHtml)].join("\n")) + "\n" + band();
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
    body: column(`<header class="pagehead"><h1>Page not found</h1><p class="lead">The link may be old or mistyped.</p>
      <div class="actions"><a class="btn btn-main" href="/">Home page</a><a class="btn" href="/projects/">Projects</a></div></header>`) + band(),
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
