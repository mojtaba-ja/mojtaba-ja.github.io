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

## Look

- One font for titles and text: Geist, in `assets/fonts/` with its free license, so the site
  looks the same on every device. It holds the Latin letters only. A sign it lacks, such as an
  arrow, is drawn as a small SVG in `build.js` (`ARROW`, `NEXT`, `SUN`, `MOON`, `ICON`).
- The two sizes for normal text are `--read` and `--small` at the top of `assets/style.css`.
- Buttons are outlines with an icon, made by `iconLink()` in `build.js`. View CV is the only filled one.
- The site opens light or dark after the visitor's device; the button in the top bar switches it.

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
  video: {                              // optional, a film (see "Films" below)
    src: "assets/img/my-film-demo.mp4", poster: "assets/img/my-film-poster.jpg",
    small: "my-film",                   // my-film-card.mp4 and thumbs/my-film.jpg, used on phones
    width: 1280, height: 800,
    alt: "What the film shows, for a screen reader.",
    caption: `What to look at, then the credits for data and pictures.`,
  },
  image: {                              // optional, a figure
    src: "assets/img/my-figure.jpg", width: 1200, height: 618,
    alt: "What the picture shows, for a screen reader.",
    caption: `Caption, with attribution to the paper it came from.`,
  },
  links: [{ label: "Paper", url: "https://doi.org/..." }],
},
```

**What an unpublished study shows.** Every project is on the page, also those
under review or in preparation. Until its paper is out, an entry shows the place,
the question, why it matters, the tools by name, a film, the status and the
coauthors. It keeps back results and findings, settings, equations, the model's
structure, figures from the manuscript, code and data files. When the paper is
public, add its result, its figure and its links.

Prepare a figure for the web before adding it (roughly 1200px wide, JPEG):

```
python -c "from PIL import Image; im=Image.open(rSOURCE.png).convert(RGB); w,h=im.size; im=im.resize((1200,round(h*1200/w))); im.save(assets/img/NAME.jpg,JPEG,quality=86,optimize=True,progressive=True)"
```

## Add a project card (thumbnail grid)

Every project also gets a card in `showcase` in `assets/data.js`. The same cards
come first on the home page and at the top of `/projects/`. Their order: the wind
studies, trajectory prediction, travel demand, then the steel bridge team site and
the tools.

```js
{
  title: "Project title",
  kind: "Research",                     // Research | Guide | Tool | Team website ...
  status: "published",                  // optional, shows the same badge as the entry
  text: "One plain line, at most one number.",
  thumb: "assets/img/thumbs/name.jpg",  // 800x500 crop, JPEG
  href: "#entry-id",                    // the research `id` or the repo name; or a full URL (new tab)
  video: "assets/img/name-card.mp4",    // 800x500, about 10 s, readable at card size; plays on hover or focus
},
```

Crop thumbnails to 800x500 with no half-cut legends or labels. The card picture
has an empty alt on purpose: the card title names the link.

## Films

Each study has two versions of one film, both H.264 without sound: `name-demo.mp4`
(1280x800, in the entry) and `name-card.mp4` (800x500, on the card and on phones, with
little or no text). Both loop. Films are drawn from the study's real data or simulation, look like
a figure from a paper (light background, a legend), and use a sharp background map.
Data and picture credits go in the entry's caption.

`site.js` plays a film in an entry only while it is on the screen, and shows the
pause and full-screen buttons under the pointer. A card plays on hover or keyboard
focus; on a touch screen the card in view plays once. Visitors with reduced motion or
data saver on see the still picture.

## Link-preview picture

Apps show `assets/img/og-home.jpg` when someone shares the home page link (the
Projects page has its own, `og-projects.jpg`). It is a card with the photo, name,
title, main sentence and topics. It names no internship, because people forward links
for months. When the photo, the sentence or
the title changes (for example "Ph.D. Candidate" to "Ph.D."), edit
`tools/share-card.html`, run `python tools/share-card.py`, then publish. The Projects
picture shows six card pictures (`tools/share-projects.html`); the same command remakes it. LinkedIn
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

Homepage order: first screen → Current Research → Projects → News → Experience →
Education → Technical Skills → Publications → Working Papers → Conference
Presentations → Workshop Presentations → Awards → Research Funding → Teaching →
Mentoring → Contact.

`404.html` (what an old or mistyped link shows) is generated too.

## The text under the name

All in `profile` in `assets/data.js`:

- `statement`: the first sentence, what the research builds and why, in words any
  reader understands.
- `bio`: with whom, where, and the funding. It looks the same as the first sentence:
  no bold words.
- `affiliation`: the small line above the name.
- `researchPoints`: the Current Research box, a list of `{ topic, points }`. Three
  topics, three points each, two or three words a point, so each stays on one line.
- `description`: the text apps and search engines show under the link. It stands
  alone there, so it is separate from `bio`.
- `contact`: the sentence in the Contact band. Change it when the internship is settled.

## Page order and the menus

`homeSections()` and `projectSections()` in `build.js` define the two pages:
one line per section, in the order they appear. An empty section (no data) prints
no heading. To move a section, move its line; to rename it, change the title
there; the anchor (`#working-papers`) follows the short nav label automatically.

The menu at the top of every page is `MENU` in `build.js`, in page order: Research,
Projects, Experience, Education, Skills, Publications, Contact, the theme button and View CV. Every item
jumps to its section on the home page, Projects included; the full Projects page opens
from the cards and the link under them. Phones leave out Research, Education and
Skills, which come right after the first screen and right after Experience. The Projects page also keeps its row of jump links, generated from
its own section list.

## How a section looks

Every section has its title on top and rows under it: the date or label on the left,
the text in the middle, the links on the right. On phones the three stack. `row()` in
`build.js` makes every row, so a new section gets the same look by calling it. The page
ends in a navy band: Contact on the home page, only the last line on the others.

Awards are `{ date, name, detail }` and funding is `{ agency, name, detail }`; `detail`
is optional. A paper's year is read from the end of its venue text and shown on the left.

The colors are at the top of `assets/style.css`, light and dark. To change the accent,
change `--navy`, `--link` and `--section` together in both themes.

## Add a news item

```js
{ date: "2026-10-01", text: `Passed my <strong>qualifying exam</strong>.` },
```

Sorts newest-first on its own.

## New CV

The site publishes one document, `assets/cv.pdf`. It is built outside this repo, and the
publish script there copies it in, rebuilds the pages and pushes.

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
- Light or dark follows the visitor's own device setting; the button top-right switches to the other one, and that choice is remembered (the colors live in `assets/style.css` only); `assets/favicon.png` is the circular headshot icon from `assets/profile.jpg`.
