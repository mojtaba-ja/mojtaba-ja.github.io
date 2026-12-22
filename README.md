# mojtaba-ja.github.io

My personal academic website. Plain HTML — nothing to install.

**Live:** https://mojtaba-ja.github.io

---

## To change anything

Edit **`assets/data.js`**. That is the only file with content in it.

Then:

```powershell
node build.js
git add -A
git commit -m "what changed" ; git push
```

Live in about a minute.

---

## Add a paper

Paste into the `publications` list in `assets/data.js`, at the top of its own
group:

```js
{
  group: "peer-reviewed",                // peer-reviewed | working
  title: "Full Paper Title",
  authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
  venues: ["Journal Name — 2026"],
  status: "published",                   // published | review | preprint | prep
  links: [{ label: "DOI", url: "https://doi.org/..." }],
  bibtex: `@article{...}`,               // optional: adds a "Cite" button that copies it
  abstract: `Paste the real published abstract here, or leave it null.`,
},
```

`abstract` is kept as a record only — nothing renders it. Readers are sent to the
DOI, IEEE Xplore, SSRN or Scholar links instead of a local copy of text the
publisher already hosts.

### How papers are grouped

The site mirrors the CV's sections instead of showing one flat list. `group`
picks the section; `pubSections` names them and sets their order:

| `group` | Section on the page |
|---|---|
| `peer-reviewed` | Publications — journal articles and the thesis |
| `working` | Working Papers & Under Review — under review, preprints, in prep |

Entries render in the order you write them, so keep each group
reverse-chronological, exactly as the CV lists them. A group with nothing in it
prints no heading at all.

## Add a research project (the section with figures)

Entries live in `research` in `assets/data.js`:

```js
{
  id: "short-name",
  title: "Plain-language title, not the paper title",
  status: "published",                  // published | review | preprint | prep
  hook: "One line that makes a stranger care. This is the sentence that has to land.",
  points: [                             // two to four, one line each
    "A fact with a number in it.",
    "What is actually new about it.",
  ],
  image: {                              // optional — see the rule below
    src: "assets/img/my-figure.jpg", width: 1200, height: 618,
    alt: "What the picture shows, for a screen reader.",
    caption: `Caption, with attribution to the paper it came from.`,
  },
  stats: [{ value: "0.76 m", label: "Average displacement error" }],  // optional
  links: [{ label: "Paper", url: "https://doi.org/..." }],
},
```

**The figure rule:** a figure goes on this page only if the paper it comes from is
already public — published open access, or posted as a preprint. Nothing from a
manuscript under review or in preparation, however good it looks. When one of
those becomes public, add its `image` block and rebuild. Entries with no figure
fall back to `stats`, or to the paragraph alone.

Prepare a figure for the web before adding it (roughly 1200px wide, JPEG):

```
python -c "from PIL import Image; im=Image.open(rSOURCE.png).convert(RGB); w,h=im.size; im=im.resize((1200,round(h*1200/w))); im.save(assets/img/NAME.jpg,JPEG,quality=86,optimize=True,progressive=True)"
```

## Add a project card (thumbnail grid)

Every project also gets a card in `showcase` in `assets/data.js`. The same cards
come first on the home page and at the top of `/projects/`. Their order follows
the Current Research section (trajectory prediction, travel demand,
urban wind), then the steel bridge team site, then the tools. A newly published paper
joins its own topic: SIPT goes first, above the LiDAR card; the wind study takes third
place, and the FluidX3D guide moves down beside the beam solver.

```js
{
  title: "Project title",
  kind: "Research",                     // Research | Guide | Tool | Team website ...
  status: "published",                  // optional, shows the same badge as the entry
  text: "One plain line, at most one number.",
  thumb: "assets/img/thumbs/name.jpg",  // 800x500 crop, JPEG
  href: "#entry-id",                    // the research `id` or the repo name; or a full URL (new tab)
  video: "assets/img/demo.mp4",         // optional: real footage only, 800x500, about 10 s, under 1 MB; plays on hover or focus
},
```

Crop thumbnails to 800x500 with no half-cut legends or labels. The card picture
has an empty alt on purpose: the card title names the link. A hidden research
entry gets its card only when the work is public, under the figure rule above.

## Link-preview picture

Apps show `assets/img/og-home.jpg` when someone shares the home page link (the
Projects page has its own, `og-projects.jpg`). It is a card with the photo, name,
title, main sentence and topics. It names no internship, because people forward links
for months. When the photo, the sentence or
the title changes (for example "Ph.D. Candidate" to "Ph.D."), edit
`tools/share-card.html`, run `python tools/share-card.py`, then publish. LinkedIn
keeps the old picture until the link goes through its Post Inspector.

## Add a talk or poster

Talks live in their own `presentations` list, kept out of the paper list:

```js
{
  type: "conference",                    // conference | workshop
  title: "Talk Title",
  authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
  venue: "Meeting Name, City, ST",
  date: "Jan. 2026",
  note: "Poster presentation",
},
```

`talkSections` names those two sections the same way `pubSections` does.

## The site is two main pages

| Page | Answers | Built from |
|---|---|---|
| `/` | Complete profile and academic/engineering record | `homeSections()` |
| `/projects/` | Visual portfolio: selected research figures and code demos | `projectSections()` |

(`/cv/` still redirects to `/` so old links never 404.)

Homepage order: masthead → Current Research → Projects → News → Experience →
Education → Technical Skills → Publications → Working Papers → Conference
Presentations → Workshop Presentations → Awards → Research Funding → Teaching →
Mentoring → Contact. Putting `Experience`, `Education`, and `Skills` before the papers
helps both consulting recruiters and faculty readers.

`404.html` (what an old or mistyped link shows) is generated too.

## The text under the name

All in `profile` in `assets/data.js`:

- `statement`: the first sentence, what the research builds and why, in words any
  reader understands.
- `bio`: with whom, where, and the funding.
- `researchPoints`: the research table, one line per topic, as
  `<strong>Label:</strong> text`.
- `description`: the text apps and search engines show under the link. It stands
  alone there, so it is separate from `bio`.
- `contact`: the Contact section. Change it when the internship is settled.

## Page order and the menus

`homeSections()` and `projectSections()` in `build.js` define the two pages:
one line per section, in the order they appear. An empty section (no data) prints
no heading. To move a section, move its line; to rename it, change the title
there; the anchor (`#working-papers`) follows the short nav label automatically.

The menu at the top of every page is `MENU` in `build.js`, in page order: Research,
Projects, Experience, Education, Skills, Publications, Contact, and the theme button. Every item
jumps to its section on the home page, Projects included; the full Projects page opens
from the cards and the link under them. Phones leave out Research, Education and
Skills, which come right after the masthead and right after Experience. The Projects page also keeps its row of jump links, generated from
its own section list.

## Add a news item

```js
{ date: "2026-10-01", text: `Passed my <strong>qualifying exam</strong>.` },
```

Sorts newest-first on its own.

## New CV or resume PDF

Edit the `.typ` file, then from `G:\My Drive\CV-Resume-Website`:

```
bash publish.sh
```

Or double-click **PUBLISH.cmd**. It recompiles whatever changed, copies the PDFs
into the site, rebuilds, and pushes every repo that changed. Safe to run any time —
if nothing changed, it does nothing.

Give it a commit message and every repo it pushes uses that message instead of the
dated default:

```
bash publish.sh "Group papers the way the CV does"
```

| Flag | Effect |
|---|---|
| `"message"` or `-m "message"` | commit message for this run (default: `Update site (date)`) |
| `--dry` | show what it would do, change nothing |
| `--check` | also test every link (slower, needs network) |

The site publishes **one** document: `assets/cv.pdf`, built from
`cv-typst/cv-typst.typ` as a public build (`--input public=1`) that hides the
phone number. Your own copy, `cv-typst/cv-typst.pdf`, keeps it. The resumes in `resume-typst/` still compile and still
get pushed to their own repo — they are what you attach to an application — but
they are not served here. A recruiter offered both reads them as synonyms and
has to pick; a resume is tailored per application anyway, so one fixed public
copy helps nobody. `publish.sh` carries the note on how to undo this.

---

## Other commands

| Command | What it does |
|---|---|
| `python -m http.server 8765` | Preview at localhost:8765 before pushing |
| `node check-links.js` | Test every link on the site |
| `device_check.js` in the `device-friendly-pages` skill | Check both pages at phone, tablet and computer sizes before publishing a layout change |
| `node submit-indexnow.js` | Tell Bing and Yandex about new pages |

---

## Notes

- Repo is public because GitHub Pages only serves public repos on the free plan.
- `index.html`, `404.html`, `projects/`, `cv/`, `sitemap.xml` and `robots.txt` are generated.
  Don't hand-edit them; `node build.js` overwrites them.
- Dark mode (`al-folio` Dark) is the default, with light mode as a toggle top-right (a visitor's choice is remembered) (the colors live in `assets/style.css` only); `assets/favicon.png` is the circular headshot icon from `assets/profile.jpg`.
