/* ============================================================
   SITE CONTENT — this is the only file you normally edit.
   Add a publication, a news item, an award: edit the arrays below.
   No build step. Save the file, refresh the browser, done.
   ============================================================ */

const profile = {
  name: "Mojtaba Jafarian Abyaneh",
  title: "Ph.D. Candidate, Transportation Engineering",
  // Shown beside the title and handed to search engines. Someone reading a
  // search result wants to know where you are before almost anything else.
  location: "Boca Raton, Florida",
  image: "assets/profile.jpg",
  // The picture apps show when someone shares the home page link. Apps crop it
  // wide or square, and the card keeps the whole face and the name in both.
  // It prints the title, so remake it when the title changes (see README).
  shareImage: "assets/img/og-home.jpg",
  // The first sentence under the name: what the research builds and why, for all
  // three lines (author, 2026-12-21). Keep it short enough for one desktop line.
  statement: `My research develops AI models and digital twins for safer, more resilient city streets.`,
  // Shown in the Contact section. Change it when the internship is settled.
  contact: `I am looking for a Summer 2027 internship in transportation or civil engineering. Please reach me by email.`,
  // No expected graduation date. A range ("2028–2029") reads as uncertainty
  // about your own plan, and it is a forecast sitting in a paragraph that is
  // otherwise all fact. Anyone who needs it asks; the Education entry carries
  // the start date, which is what a reader actually scans for.
  bio: `I work with Dr. Jinwoo Jang in the
        <a href="https://www.fau.edu/research/smart/" target="_blank" rel="noopener">Institute for Smarter Cities, Spaces, and Health <span class="nw">(I-SMART)</span></a>
        at <strong>Florida Atlantic University</strong>, as part of the
        <strong>NSF Engineering Research Center for Smart Streetscapes (CS3)</strong>.
        My work is also funded by the <strong>NIH</strong>.`,
  // The text under the name in link previews and search results. It stands alone
  // there, so it says who he is; the page itself says that in the title line.
  description: `AI models and digital twins for safer, more resilient city streets. Research in traffic safety, roadside LiDAR, travel demand and urban wind at Florida Atlantic University, funded by the NSF and the NIH.`,
  // Current Research, the first section under the masthead and the one place on the
  // page that says what he works on (the Research Interests tags repeated it and were taken
  // off). Three labeled lines read in a third of the time of a paragraph: the label
  // carries the activity, the text after the colon never repeats it. Keep each to ONE line in the page's right column
  // (~82 characters) — a bullet that wraps is a sentence wearing a dot.
  research: ``,
  researchTitle: `Current Research`,
  researchPoints: [
    `<strong>Trajectory prediction:</strong> Transformer models for intersection safety, from roadside LiDAR`,
    `<strong>Travel demand:</strong> Long-term origin-destination forecasting with graph networks`,
    `<strong>Urban digital twins:</strong> 3D city models for street-level wind safety, from everyday to hurricane winds`,
  ],
};

const links = [
  // ONE document, and clicking it gives you that document. A recruiter
  // clicking "CV" wants the file — to read, print or attach — not a web page
  // they then have to find a download button on. The whole CV is on this page
  // anyway, so a second web copy was the same content at a second URL.
  //
  // "Resume" used to sit beside it. Two links a reader treats as synonyms is a
  // decision you are making them make, and a resume is tailored per application
  // — publishing one fixed version helps nobody. The resumes still compile in
  // resume-typst/ (they are what you attach to an application); they are no
  // longer copied into this site at all, so /assets/resume.pdf is now a 404.
  // To restore: put back the copy_if_diff line in publish.sh, then add
  //   { name: "Resume", url: "assets/resume.pdf" },
  // Just "CV". With a document icon beside it and no web CV page to confuse it
  // with, "(PDF)" was spelling out something the icon and the context already
  // say — and it was the only label on the row carrying a parenthesis.
  { name: "CV", url: "assets/cv.pdf" },
  { name: "Email",    url: "mailto:mjafarianaby2023@fau.edu" },
  { name: "LinkedIn", url: "https://linkedin.com/in/mojtaba-ja" },
  { name: "GitHub",   url: "https://github.com/mojtaba-ja" },
  { name: "Scholar",  url: "https://scholar.google.com/citations?user=VOvMEmIAAAAJ&hl=en" },
];

/* Not shown on the page: Current Research says it in plainer words.
   Search engines still read this list as his fields (knowsAbout in build.js). */
const interests = [
  "Deep Learning for Intelligent Transportation Systems",
  "Multi-Agent Trajectory Prediction",
  "Spatial Graph Neural Networks",
  "Computer Vision &amp; LiDAR Processing",
  "Urban Transportation Safety Modeling",
  "Spatiotemporal Flow Prediction",
  "Urban Digital Twins &amp; Computational Fluid Dynamics (CFD)",
];

/* Publications.
   group         -> which section the entry appears under, keyed to pubSections
                    below. Mirrors the CV: peer-reviewed archival work first,
                    then anything not yet through review.
   links         -> ORDER MATTERS, and not only visually: the entry's TITLE
                    links to links[0], so the first one is where a click on the
                    title lands. Always:
                      1. DOI            the permanent identifier. It is what a
                                        citation resolves to and it does not rot.
                      2. publisher/repo ONLY if it goes somewhere the DOI does
                                        not. Check first: every DOI here
                                        redirects straight to the publisher
                                        page, so a separate IEEE Xplore or SSRN
                                        link was two buttons to one destination.
                      3. Scholar        an aggregator and a profile view, not the
                                        paper. Always last.
                    EXCEPTION: when a paper has no working DOI, the best stable
                    record takes slot 1 instead. grey-system-two-stage is the one
                    case - its DOI (10.22075/jrce.2016.369) points at a journal
                    server that is offline, so DOAJ leads.
   status        -> colored badge: "published" | "review" | "preprint" | "prep"
   slug          -> the permalink, e.g. /pub/sipt-multi-agent/
   abstract      -> VERBATIM published abstract, or null. Kept as a record only:
                    nothing renders it since the per-paper pages were removed
                    2026-09-07. Readers go to the DOI, which is where the
                    publisher already hosts this text.

   Order matters: entries render in the order written, so keep each group
   reverse-chronological, exactly as the CV lists them.                      */
const publications = [
  {
    slug: "lidar-transformer-ojits",
    group: "peer-reviewed",
    title: "Transformer-Based Trajectory Prediction Using LiDAR Data for Situational Awareness in Complex Urban Environments",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
    // YEAR: 2026 is correct here — do not "fix" it to 2025.
    // IEEE's official BibTeX gives year={2026} (the Volume 7 issue year), which
    // is what appears in reference lists when people cite this paper.
    // Google Scholar shows 2025/12/3 because it always uses the date an article
    // first went online. Both are right; they measure different things.
    // Do NOT edit the year in your Scholar profile to match — Scholar disables
    // automatic citation updates for any article you manually edit.
    venues: ["IEEE Open Journal of Intelligent Transportation Systems, Vol. 7, pp. 16–28, 2026"],
    bibtex: `@article{jafarianabyaneh2026transformer,
  author  = {Jafarian Abyaneh, Mojtaba and Jang, Jinwoo},
  title   = {{Transformer-Based Trajectory Prediction Using LiDAR Data for Situational Awareness in Complex Urban Environments}},
  journal = {IEEE Open Journal of Intelligent Transportation Systems},
  volume  = {7},
  pages   = {16--28},
  year    = {2026},
  doi     = {10.1109/OJITS.2025.3640002}
}`,
    status: "published",
    // The journal's impact factor deliberately does NOT appear here. On a CV it
    // is normal; on a personal site it reads as selling, and the people who
    // matter already know the venue.
    links: [
      { label: "DOI", url: "https://doi.org/10.1109/OJITS.2025.3640002" },
      { label: "Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:Tyk-4Ss8FVUC" },
    ],
    // Verbatim published abstract. Open access (CC BY).
    abstract: `With the rise of intelligent systems in urban transportation, the ability to predict
      agent behavior in real time has gained increasing research attention. Accurate trajectory
      prediction plays an important role in improving safety and decision-making in self-driving
      vehicles and smart city infrastructure. This study focuses on LiDAR-sensor-based trajectory
      prediction of agents at a hyperlocal level using a Transformer architecture. A large-scale
      dataset was collected using an Ouster OS1 LiDAR sensor at a busy urban intersection in West
      Palm Beach, Florida. This experiment captured more than 12,390 real-world trajectories which
      include vehicles, pedestrians, and bicycles.

      After obtaining experimental results from the sensor, the proposed framework first performs
      object detection to extract agent trajectories from LiDAR point-cloud data. Afterwards, data
      curation was performed to filter out the reflections of pedestrians and vehicles on the glass
      storefronts, or they were almost stationary. In the next stage, a Transformer model is
      developed to learn and predict spatial-temporal patterns of agent trajectories.

      By performing a hyperparameter tuning, the Transformer model was able to achieve a 15.24%
      improvement in the average displacement error in comparison with the traditional LSTM method.
      Results are visualized to display predicted and ground-truth paths on a geo-referenced map.
      With a higher convergence rate compared to the LSTM approach, the proposed results showed the
      effectiveness of attention-based models in complex multi-agent urban environments.`,
    abstractSource: {
      label: "IEEE Open Journal of Intelligent Transportation Systems",
      url: "https://doi.org/10.1109/OJITS.2025.3640002",
    },
  },
  {
    slug: "modal-residual-gwo",
    group: "peer-reviewed",
    title: "Baseline updating method for structural damage identification using modal residual force and grey wolf optimization",
    authors: "A. Zare Hosseinzadeh, G. Ghodrati Amiri, <strong>M. Jafarian Abyaneh</strong>, S. A. Seyed Razzaghi, A. Ghadimi Hamzehkolaei",
    venues: ["Engineering Optimization, Vol. 52, No. 4, pp. 549–566, 2020"],
    bibtex: `@article{zarehosseinzadeh2020baseline,
  author  = {Zare Hosseinzadeh, Ali and Ghodrati Amiri, Gholamreza and Jafarian Abyaneh, Mojtaba and Seyed Razzaghi, Seyed Ali and Ghadimi Hamzehkolaei, Azadeh},
  title   = {{Baseline updating method for structural damage identification using modal residual force and grey wolf optimization}},
  journal = {Engineering Optimization},
  volume  = {52},
  number  = {4},
  pages   = {549--566},
  year    = {2020},
  doi     = {10.1080/0305215X.2019.1593400}
}`,
    status: "published",
    links: [
      { label: "DOI", url: "https://doi.org/10.1080/0305215X.2019.1593400" },
      { label: "Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:u-x6o8ySG0sC" },
    ],
    // Verbatim published abstract.
    abstract: `This article presents two effective optimization-based model-updating approaches for
      structural damage identification using the modal residual force (MRF) concept. The first
      objective function employs a direct data-fitting procedure to inspect the amount of approaching
      between entries of the calculated MRF vectors for the monitored and analytical models of the
      structure. The second objective function uses the modal assurance criterion as a geometric
      tracing criterion to evaluate the amount of accordance between two vectors.

      The proposed objective functions are solved with a novel metaheuristic optimization technique,
      the grey wolf optimization algorithm. Four numerical examples are studied to demonstrate the
      efficiency of the proposed methods. Moreover, studies are conducted not only to assess the
      robustness of the methods in more realistic circumstances, but also to justify the necessity of
      using these techniques. Based on the obtained results, the second objective function is more
      sensitive to structural damage than the first objective function.`,
    abstractSource: {
      label: "Engineering Optimization",
      url: "https://doi.org/10.1080/0305215X.2019.1593400",
    },
  },
  {
    slug: "model-updating-frames",
    group: "peer-reviewed",
    title: "Model Updating-Based Approach for Damage Prognosis in Frames via Modal Residual Force",
    authors: "G. Ghodrati Amiri, <strong>M. Jafarian Abyaneh</strong>, A. Zare Hosseinzadeh",
    venues: ["Int. J. of Civil, Environmental, Structural, Construction and Architectural Engineering, Vol. 10, No. 8, 2016"],
    bibtex: `@article{ghodratiamiri2016model,
  author  = {Ghodrati Amiri, Gholamreza and Jafarian Abyaneh, Mojtaba and Zare Hosseinzadeh, Ali},
  title   = {{Model Updating-Based Approach for Damage Prognosis in Frames via Modal Residual Force}},
  journal = {International Journal of Civil, Environmental, Structural, Construction and Architectural Engineering},
  volume  = {10},
  number  = {8},
  year    = {2016},
  doi     = {10.5281/zenodo.1125800}
}`,
    status: "published",
    links: [
      { label: "DOI", url: "https://doi.org/10.5281/zenodo.1125800" },
      { label: "Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:u5HHmVD_uO8C" },
    ],
    // Verbatim published abstract.
    abstract: `This paper presents an effective model updating strategy for damage localization and
      quantification in frames by defining damage detection problem as an optimization issue. A
      generalized version of the Modal Residual Force (MRF) is employed for presenting a new
      damage-sensitive cost function. Then, Grey Wolf Optimization (GWO) algorithm is utilized for
      solving suggested inverse problem and the global extremums are reported as damage detection
      results.

      The applicability of the presented method is investigated by studying different damage patterns
      on the benchmark problem of the IASC-ASCE, as well as a planar shear frame structure. The
      obtained results emphasize good performance of the method not only in free-noise cases, but
      also when the input data are contaminated with different levels of noises.`,
    abstractSource: {
      label: "Zenodo",
      url: "https://doi.org/10.5281/zenodo.1125800",
    },
  },
  {
    slug: "grey-system-two-stage",
    group: "peer-reviewed",
    title: "A new two-stage method for damage identification in linear-shaped structures via Grey System Theory and optimization algorithm",
    authors: "G. Ghodrati Amiri, A. Zare Hosseinzadeh, <strong>M. Jafarian Abyaneh</strong>",
    venues: ["Journal of Rehabilitation in Civil Engineering, Vol. 3, No. 2, pp. 45–58, 2015"],
    bibtex: `@article{ghodratiamiri2015new,
  author  = {Ghodrati Amiri, Gholamreza and Zare Hosseinzadeh, Ali and Jafarian Abyaneh, Mojtaba},
  title   = {{A new two-stage method for damage identification in linear-shaped structures via Grey System Theory and optimization algorithm}},
  journal = {Journal of Rehabilitation in Civil Engineering},
  volume  = {3},
  number  = {2},
  pages   = {45--58},
  year    = {2015},
  doi     = {10.22075/jrce.2016.369}
}`,
    status: "published",
    // The journal server was offline when this entry was written, so DOAJ stood
    // in. Rechecked 2026-09-10: the DOI resolves again, to the journal's own
    // article page, so every paper on the site now carries a DOI and nothing else.
    links: [
      { label: "DOI", url: "https://doi.org/10.22075/jrce.2016.369" },
      { label: "Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:d1gkVwhDpl0C" },
    ],
    // Verbatim published abstract. Open access (DOAJ).
    abstract: `The main objective of this paper is concentrated on presenting a new two-stage method for
      damage localization and quantification in the linear-shaped structures. A linear-shaped
      structure is defined as a structure in which all elements are arranged only on a straight line.

      At the first stage, by employing Grey System Theory (GST) and diagonal members of the
      Generalized Flexibility Matrix (GFM), a new damage index is suggested for damage localization
      using only the first several modes' data. It is followed by the second stage which is devoted to
      damage quantification in the damaged elements by proposing an optimization-based procedure to
      formulate fault prognosis problem as an inverse problem, and it is solved by the Pattern Search
      Algorithm (PSA) to reach the optimal solution.

      The applicability of the presented method is demonstrated by studying different damage patterns
      on three numerical examples of linear-shaped structures. In addition, the stability of the
      presented method in the presence of random noises is evaluated. The obtained results reveal good
      and acceptable performance of the proposed method for detecting damage in linear-shaped
      structures.`,
    abstractSource: {
      label: "Journal of Rehabilitation in Civil Engineering (via DOAJ)",
      url: "https://doaj.org/article/7dff699120cd4ba3ba2336eb9725b1a9",
    },
  },
  {
    slug: "sipt-multi-agent",
    group: "working",
    title: "Spatial Interaction Pooling Transformer (SIPT) for Multi-Agent Trajectory Prediction in Urban Streetscapes",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang, A. W. Smyth, M. K. Turkcan",
    venues: ["IEEE Transactions on Intelligent Transportation Systems, 2026"],
    // "revision" while the manuscript is with us between submissions;
    // switch back to "review" on the day it goes back to the editor.
    status: "review",
    links: [],
    // Under review — no public abstract exists yet. Paste your manuscript's own
    // abstract here (in backticks) once you're comfortable sharing it, and a page
    // will be generated automatically on the next `node build.js`.
    abstract: null,
  },
  {
    slug: "bike-sharing-gcn",
    group: "working",
    title: "Spatial Graph Convolutional Network for Predicting Bike-Sharing Origin–Destination Spatiotemporal Flows",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang, E. I. Kaisar",
    venues: ["SSRN Working Paper No. 5801889, 2025"],
    bibtex: `@misc{jafarianabyaneh2025spatial,
  author       = {Jafarian Abyaneh, Mojtaba and Jang, Jinwoo and Kaisar, Evangelos I.},
  title        = {{Spatial Graph Convolutional Network for Predicting Bike-Sharing Origin-Destination Spatiotemporal Flows}},
  howpublished = {SSRN Working Paper No. 5801889},
  year         = {2025},
  doi          = {10.2139/ssrn.5801889}
}`,
    status: "preprint",
    links: [
      { label: "DOI", url: "https://doi.org/10.2139/ssrn.5801889" },
      { label: "Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:IjCSPb-OGe4C" },
    ],
    // SSRN blocks automated retrieval, so the abstract could not be verified.
    // Copy it from your own SSRN listing and paste it here.
    abstract: null,
  },
  {
    slug: "hurricane-wind-voxel",
    group: "working",
    title: "Effect of City-Model Level of Detail on Pedestrian Wind Hazard from Everyday to Hurricane Wind Speeds",
    // Four authors — the two undergraduate researchers are on the manuscript.
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang, D. Smith, J. Lalla",
    venues: ["In preparation, 2026"],
    status: "prep",
    links: [],
    // In preparation — nothing published to quote yet.
    abstract: null,
  },
];

/* The publication sections, in the order they appear on the page.
   Same split, same names as the CV. */
const pubSections = [
  { key: "peer-reviewed", title: "Publications", short: "Publications" },
  { key: "working", title: "Working Papers &amp; Under Review", short: "Working Papers" },
];

/* Talks and posters — kept apart from the publication list, as in the CV.
   type -> which section it belongs to, keyed to talkSections below.         */
const presentations = [
  {
    type: "conference",
    title: "Geometry-Aware Transformer for Multi-Agent Trajectory Forecasting at Urban Intersections",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "106th Transportation Research Board (TRB) Annual Meeting, Washington, DC",
    date: "Jan. 2027",
    note: "Accepted poster presentation",
  },
  {
    type: "conference",
    title: "Spatial Graph Convolutional Network for Predicting Bike-Sharing Origin–Destination Spatiotemporal Flows",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang, E. I. Kaisar",
    venue: "105th Transportation Research Board (TRB) Annual Meeting, Washington, DC",
    date: "Jan. 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Neighbor-Aware Forecasting of Pedestrian and Vehicle Movement for Safer Intersections",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang, A. W. Smyth, M. K. Turkcan",
    venue: "2026 Infrastructure Night, Department of Civil, Environmental and Geomatics Engineering, Florida Atlantic University, Boca Raton, FL",
    date: "Nov. 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Predicting the Crowd: Spatially-Informed Transformers for Urban Traffic Agents",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "CS3 NSF Renewal Site Visit, Columbia Engineering Innovation Hub, CS3 HQ, New York, NY",
    date: "May 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Voxelized High-Fidelity 3D Models for City-scale Wind Simulations",
    authors: "D. K. Smith, <strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "CS3 NSF Renewal Site Visit, Columbia Engineering Innovation Hub, CS3 HQ, New York, NY",
    date: "May 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Context-Aware Deep Learning for Predicting Pedestrian and Vehicle Movement Patterns in Urban Traffic Scenarios",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "8th Annual Celebration of Academic Excellence, College of Engineering and Computer Science, Florida Atlantic University, Boca Raton, FL",
    date: "Mar. 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Testing the Accuracy of Urban 3D Models With Airflow Simulations",
    authors: "D. K. Smith, <strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "Florida Undergraduate Research Conference (FURC), University of North Florida, Jacksonville, FL",
    date: "Mar. 2026",
    note: "Poster presentation",
  },
  {
    type: "workshop",
    title: "Spatial Interaction Pooling Transformer (SIPT) for Multi-Agent Trajectory Prediction",
    authors: "<strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "CS3 Innovation Summit, Columbia University, New York, NY",
    date: "Feb. 2026",
    note: "Perfect Pitch Competition, 90-second research talk &amp; poster presentation",
  },
  {
    type: "workshop",
    title: "Automated Voxelization Pipeline for High-Fidelity Urban Digital Twins",
    authors: "D. K. Smith, J. Lalla, <strong>M. Jafarian Abyaneh</strong>, J. Jang",
    venue: "CS3 Innovation Summit, Columbia University, New York, NY",
    date: "Feb. 2026",
    note: "Poster presentation",
  },
];

const talkSections = [
  { key: "conference", title: "Conference Presentations", short: "Conference" },
  { key: "workshop", title: "Workshop Presentations", short: "Workshop" },
];

/* News is for things that are not already listed elsewhere on the page, or that
   a reader would want dated. Poster sessions live under Presentations; repeating
   them here only pushed the papers further down the page. */
const news = [
  { date: "2026-11-11", text: `Began mentoring FAU's <strong>Student Steel Bridge</strong> team for the 2027 AISC/ASCE competition, with Dr. Jinwoo Jang.` },
  { date: "2026-10-16", text: `Awarded the <strong>FAU Graduate Fellowship for Academic Excellence</strong> for 2026–2027.` },
  { date: "2026-09-25", text: `Paper on geometry-aware trajectory forecasting at urban intersections accepted for presentation at the <strong>TRB 106th Annual Meeting</strong>.` },
  { date: "2026-04-22", text: `Awarded the <strong>ASCE Palm Beach Branch Scholarship</strong>.` },
  { date: "2026-02-01", text: `Gave a 90-second <strong>Perfect Pitch</strong> talk and presented my trajectory prediction model (SIPT) at the <strong>CS3 Innovation Summit</strong>, Columbia University.` },
  { date: "2026-01-15", text: `Began mentoring 11 undergraduates across two groups in FAU's <strong>Vertically Integrated Projects</strong> program.` },
  { date: "2026-01-10", text: `Presented bike-share demand forecasting at the <strong>TRB 105th Annual Meeting</strong>, Washington, DC.` },
  { date: "2025-12-01", text: `Paper <em>Transformer-Based Trajectory Prediction Using LiDAR Data</em> published in <strong>IEEE OJ-ITS</strong>.` },
  { date: "2024-08-01", text: `Started my Ph.D. at <strong>Florida Atlantic University</strong> in I-SMART (formerly I-SENSE).` },
];

/* ---- Selected research -------------------------------------------------
   The part of the page a stranger actually looks at. One entry per line of
   work: a one-line hook, then bullets — nobody reads a paragraph on a personal
   site. Keep each bullet to one line at reading width.

   WHAT AN UNPUBLISHED STUDY SHOWS (his decision, Dec. 2026: every project is
   on the page, also those not published yet). Shown: the place, the question,
   why it matters, the tools by name, a film, the status and the coauthors.
   Kept back until the paper is out: results and findings, settings, equations,
   model structure, figures from the manuscript, code and data files.

   `video` is a film with a caption (`small` names its card version, used on
   phones), `image` is a figure; an entry may have both. `hidden: true` keeps
   an entry off the page.                                                     */
const research = [
  {
    id: "hurricane-streets",
    title: "Hurricane wind at street level in Miami",
    status: "prep",
    hook: "In a hurricane, some streets become far more dangerous than others. Storm simulations on 3D models of the real city show where.",
    points: [
      "<strong>Place and storm:</strong> Brickell, Miami's high-rise district, at the peak wind of Hurricane Irma (2017).",
      "<strong>Question:</strong> how detailed must a 3D city model be before its map of pedestrian wind hazard can be trusted?",
      "<strong>Tools:</strong> OpenFOAM, photorealistic 3D tiles, airborne LiDAR and FAU's computing cluster.",
      "With J. Jang, D. Smith and J. Lalla.",
    ],
    video: {
      src: "assets/img/wind-street-demo.mp4",
      small: "wind-street",
      poster: "assets/img/wind-street-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: thin lines of air, colored by wind speed, run between the buildings of Brickell seen from above. The air is slow behind the towers and fast along the open streets.",
      caption: `Wind near the ground in Brickell, seen from above, at twice real speed.
        Wind: OpenFOAM simulation. City: Miami-Dade County LiDAR survey, 2021.`,
    },
    links: [],
  },
  {
    id: "tower-wind-loads",
    title: "Hurricane wind loads on high-rise buildings",
    status: "prep",
    hook: "Facades fail in short, strong gusts. We simulate the storm over a whole district, moment by moment, to follow the pressure on each tower.",
    points: [
      "<strong>Question:</strong> how much wind load does a tower really feel when it stands among its neighbors?",
      "<strong>Why it matters:</strong> a broken facade lets wind and rain into the building and drops debris on the street.",
      "<strong>Tools:</strong> detached-eddy simulation in OpenFOAM on 3D city models, run on FAU's computing cluster.",
      "With J. Jang.",
    ],
    video: {
      src: "assets/img/wind-tower-demo.mp4",
      small: "wind-tower",
      poster: "assets/img/wind-tower-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: the view turns slowly around the tallest tower of the study area while lines of air, colored by wind speed, speed up at its corners and slow down behind it.",
      caption: `The storm around the tallest tower of the study area, shown in real time.
        Wind: OpenFOAM simulation. City: Miami-Dade County LiDAR survey, 2021.`,
    },
    links: [],
  },
  {
    id: "sipt",
    title: "Predicting how road users react to each other",
    status: "review",
    hook: "Road users react to each other, yet many models predict each one alone. SIPT predicts everyone at the intersection together.",
    points: [
      "<strong>Place:</strong> a New York City intersection, filmed from above by the COSMOS testbed at Columbia University.",
      "<strong>Idea:</strong> a Transformer that considers each road user's neighbors before it predicts the next few seconds.",
      "<strong>Why it matters:</strong> an early warning can help prevent a crash between a turning car and a person in the crosswalk.",
      "With J. Jang, A. W. Smyth and M. K. Turkcan.",
    ],
    video: {
      src: "assets/img/sipt-demo.mp4",
      small: "sipt",
      poster: "assets/img/sipt-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: cars and pedestrians cross an intersection seen from above. White lines show the motion the model observed, orange lines its prediction, and blue lines what really happened.",
      caption: `What the model observed, what it predicted, and what really happened, in scenes it had
        never seen. Cars and people are drawn as symbols. Data: COSMOS testbed, Columbia University.`,
    },
    links: [],
  },
  {
    id: "lidar-transformer",
    title: "Predicting where people and cars go next, from raw LiDAR",
    status: "published",
    hook: "A Transformer trained on roadside LiDAR forecasts the next few seconds of movement for every road user at an intersection.",
    points: [
      "12,390+ trajectories of vehicles, pedestrians and cyclists, from one Ouster OS1 LiDAR at a West Palm Beach intersection.",
      "<strong>15.24% lower displacement error</strong> than an LSTM baseline, and it converges faster.",
      "One pipeline from raw point cloud to object detection, curation and geo-referenced prediction.",
    ],
    video: {
      src: "assets/img/lidar-demo.mp4",
      small: "lidar",
      poster: "assets/img/lidar-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: pedestrians and cars tracked by a roadside LiDAR move along Clematis Street, West Palm Beach, on an aerial photo. White lines show the observed paths and orange lines the predicted paths.",
      caption: `People and cars tracked by the LiDAR on Clematis Street, at three times real speed,
        with the model's forecast of the next 8 seconds. Aerial photo: Palm Beach County.`,
    },
    links: [
      { label: "Paper", url: "https://doi.org/10.1109/OJITS.2025.3640002" },
      { label: "Code", url: "https://github.com/mojtaba-ja/transformer-eth-wpbl" },
    ],
  },
  {
    id: "travel-demand",
    title: "Every trip in a city, from a small sample",
    status: "prep",
    hook: "Surveys and sensors record only a small share of the trips people make. This method estimates the rest, for every pair of neighborhoods.",
    points: [
      "<strong>Question:</strong> how few recorded trips are enough to recover a city's full origin-destination table?",
      "<strong>Why it matters:</strong> these tables decide where roads, transit and bike lanes go, and full surveys are rare and expensive.",
      "<strong>Test case:</strong> public bike-share records, where every trip is known, so each estimate can be checked.",
      "With J. Jang.",
    ],
    video: {
      src: "assets/img/travel-demand-demo.mp4",
      small: "travel-demand",
      poster: "assets/img/travel-demand-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: two maps of Hoboken and Jersey City fill up during one day. The left map shows the few trips a survey of 1 in 50 would record, the right map shows every bike trip between stations.",
      caption: `One day of bike trips in Hoboken and Jersey City: what a 1-in-50 survey sees, and
        every trip. Trip data: Citi Bike. Map data: &copy; OpenStreetMap contributors.`,
    },
    links: [],
  },
  {
    id: "bike-od",
    title: "Long-term origin-destination demand forecasting",
    status: "preprint",
    hook: "Agencies plan infrastructure on multi-year capital cycles, yet origin-destination matrices come from costly, temporally coarse surveys. A spatial graph network forecasts station-to-station demand from public data.",
    points: [
      "Forecasts <strong>origin-destination flows</strong> between every station pair with a spatial graph convolutional network.",
      "Public data only (trip records, census, OpenStreetMap), so an agency with no data budget can run it.",
      "Morning-peak flows mapped by land-use zone in GIS for the Jersey City Citi Bike network.",
    ],
    video: {
      src: "assets/img/bike-od-demo.mp4",
      small: "bike-od",
      poster: "assets/img/bike-od-poster.jpg",
      width: 1280,
      height: 800,
      alt: "Animation: a map of bike trips between stations in Jersey City and Hoboken grows and shrinks month by month, next to a curve of the monthly number of trips from 2021 to 2026.",
      caption: `Bike trips between stations, month by month, January 2021 to November 2026.
        Trip data: Citi Bike. Map data: &copy; OpenStreetMap contributors.`,
    },
    image: {
      src: "assets/img/bikeshare-od-flows.jpg",
      width: 1375,
      height: 978,
      alt: "Map of Jersey City and Hoboken with curved lines between bike-share stations, thickness and color showing the strength of morning-peak origin–destination flows.",
      caption: `Morning-peak origin–destination flows across the Jersey City Citi Bike network,
        with stations colored by land-use zone.`,
    },
    links: [
      { label: "SSRN preprint", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5801889" },
    ],
  },
];

/* Public repositories worth a stranger's click. */
const code = [
  {
    name: "interactive-2d-beam-solver",
    url: "https://github.com/mojtaba-ja/interactive-2d-beam-solver",
    lang: "JavaScript",
    detail: "Shear, moment and deflection diagrams for beams, in one dependency-free HTML file.",
    // One repo gets to lead the section with a demo. Keep the copy to two lines:
    // the video is the argument, the words are just the caption.
    featured: {
      title: "Interactive 2D Beam Solver",
      hook: "Drag supports and loads onto a beam. Shear, moment and deflection update live.",
      // Three lines, three jobs: what it does, who it is for, how it ships.
      note: "A teaching tool for structural analysis: indeterminate beams, 7 support types, 14 worked examples.",
      meta: "One HTML file &middot; no dependencies &middot; works offline",
      video: {
        src: "assets/img/beam-solver-demo.mp4",
        poster: "assets/img/beam-solver-poster.jpg",
        width: 1180,
        height: 970,
        alt: "Screen recording: a support is dragged along a beam to create an overhang, a point load is dropped on, and a section marker sweeps across the shear, moment and deflection diagrams as they update.",
      },
      links: [
        { label: "Try it", url: "https://mojtaba-ja.github.io/interactive-2d-beam-solver/" },
        { label: "GitHub", url: "https://github.com/mojtaba-ja/interactive-2d-beam-solver" },
      ],
    },
  },
  {
    name: "transformer-eth-wpbl",
    url: "https://github.com/mojtaba-ja/transformer-eth-wpbl",
    lang: "Python",
    detail: "LSTM vs. Transformer trajectory prediction on LiDAR and ETH/UCY, the code behind the IEEE OJ-ITS paper.",
  },
  {
    name: "beam-segmentation-dataset-pipeline",
    url: "https://github.com/mojtaba-ja/beam-segmentation-dataset-pipeline",
    lang: "Python",
    detail: "Turns beam experiment photos into annotated ML datasets: calibration, segmentation, perspective correction.",
  },
];

/* Thumbnail cards: one picture per project, so a visitor sees the body of work
   at a glance (home page, first section; projects page, top). Order: the wind
   studies, trajectory prediction, travel demand, then the team and the tools.
   `href` starting with "#" points at the full entry on /projects/ (an `id` on
   the research entry or the featured tool); a full URL opens in a new tab.
   Every card has a `video`: it plays on hover or keyboard focus, and on a
   touch screen once when the card comes into view. The films are readable at
   card size (little or no text) and 800x500; the thumbnail is a frame of the
   film, in assets/img/thumbs/. The picture is decorative (empty alt): the
   card's title names the link, and the full film with its description is on
   /projects/. */
const showcase = [
  {
    title: "Hurricane wind at street level in Miami",
    kind: "Research",
    status: "prep",
    text: "Storm simulations on 3D city models of Brickell show which streets become dangerous to walk in.",
    thumb: "assets/img/thumbs/wind-street.jpg",
    href: "#hurricane-streets",
    video: "assets/img/wind-street-card.mp4",
  },
  {
    title: "Hurricane wind loads on high-rise buildings",
    kind: "Research",
    status: "prep",
    text: "The storm simulated moment by moment, to follow the wind pressure on each tower for safer facades.",
    thumb: "assets/img/thumbs/wind-tower.jpg",
    href: "#tower-wind-loads",
    video: "assets/img/wind-tower-card.mp4",
  },
  {
    title: "Predicting how road users react to each other",
    kind: "Research",
    status: "review",
    text: "A Transformer forecasts the paths of pedestrians and cars together at a New York City intersection.",
    thumb: "assets/img/thumbs/sipt.jpg",
    href: "#sipt",
    video: "assets/img/sipt-card.mp4",
  },
  {
    title: "Predicting where people and cars go next, from raw LiDAR",
    kind: "Research",
    status: "published",
    text: "A Transformer forecasts every road user's path at a West Palm Beach intersection, with 15.24% lower error than an LSTM.",
    thumb: "assets/img/thumbs/lidar.jpg",
    href: "#lidar-transformer",
    video: "assets/img/lidar-card.mp4",
  },
  {
    title: "Every trip in a city, from a small sample",
    kind: "Research",
    status: "prep",
    text: "Surveys record only a few trips. This method estimates the rest, for every pair of neighborhoods.",
    thumb: "assets/img/thumbs/travel-demand.jpg",
    href: "#travel-demand",
    video: "assets/img/travel-demand-card.mp4",
  },
  {
    title: "Long-term origin-destination demand forecasting",
    kind: "Research",
    status: "preprint",
    text: "A spatial graph network forecasts bike-share demand between every station pair, from public data only.",
    thumb: "assets/img/thumbs/bike-od.jpg",
    href: "#bike-od",
    video: "assets/img/bike-od-card.mp4",
  },
  {
    title: "FAU Steel Bridge 2027",
    kind: "Team website",
    text: "The team's bridge in interactive 3D: every tube at true size, the bridge under load, and the connections.",
    thumb: "assets/img/thumbs/steel-bridge-2027.jpg",
    href: "https://mojtaba-ja.github.io/steel-bridge-2027/",
    video: "assets/img/steel-bridge-demo.mp4",
  },
  {
    title: "Interactive 2D Beam Solver",
    kind: "Tool",
    text: "Drag supports and loads onto a beam. Shear, moment and deflection update live.",
    thumb: "assets/img/thumbs/beam-solver.jpg",
    href: "#interactive-2d-beam-solver",
    video: "assets/img/beam-solver-demo.mp4",
  },
];

const experience = [
  {
    role: "Doctoral Research Assistant",
    org: "Florida Atlantic University (Institute for Smarter Cities, Spaces, and Health, I-SMART)",
    location: "Boca Raton, FL",
    dates: "Aug. 2024 – Present",
    points: [
      "<strong>Interaction-aware prediction (SIPT):</strong> built a compact Transformer that models how road users react to each other and predicts everyone at an intersection together (<em>IEEE T-ITS</em>, under review).",
      "<strong>LiDAR trajectory prediction:</strong> turned roadside LiDAR into 12,390+ trajectories at a West Palm Beach intersection. A Transformer cut path error 15.24% vs. an LSTM (<em>IEEE OJ-ITS</em>, 2026).",
      "<strong>Travel demand forecasting:</strong> forecast long-term origin-destination flows between bike-share stations with a graph network, from public data (TRB 2026 poster).",
      "<strong>Urban digital twin for wind:</strong> turned Google 3D Tiles and LiDAR into a Miami model for computational fluid dynamics (CFD); city-model detail changes pedestrian wind hazard (OpenFOAM, HPC).",
      "<strong>Older-driver data (NIH):</strong> manage the dataset and its quality control for an NIH in-vehicle sensor study of 750 older drivers.",
      "<strong>Mentoring:</strong> co-mentor four NSF CS3 undergraduates on urban digital twins and GPS-based driver behavior, work that led to three student posters (2026).",
    ],
  },
  {
    role: "Graduate Research Mentor",
    org: "Vertically Integrated Projects (VIP) Program, FAU",
    location: "Boca Raton, FL",
    dates: "Jan. 2026 – Present",
    points: [
      "Lead two research teams of 11 undergraduates on AI smart sensors for coastal resilience, guiding each team's project direction and methods.",
    ],
  },
  {
    role: "Graduate Mentor",
    org: "ASCE Student Steel Bridge Team, FAU",
    location: "Boca Raton, FL",
    dates: "Nov. 2026 – Present",
    points: [
      "<strong>Team:</strong> mentor six undergraduates, with Dr. Jinwoo Jang, on FAU's 2027 AISC/ASCE Student Steel Bridge Competition entry.",
      "<strong>Design:</strong> guide the team from the competition rules to STAAD.Pro analysis, connection design and SolidWorks shop drawings.",
    ],
  },
  {
    role: "Data Analyst",
    org: "Freelance",
    location: "Fredericton, NB, Canada",
    dates: "Nov. 2022 – Jul. 2024",
    points: [
      "<strong>Forecasting:</strong> built import-volume forecasting models and Tableau dashboards on shipment costs and supplier metrics.",
      "<strong>Trade data:</strong> analyzed import and export data for trade compliance and logistics optimization.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    org: "University of New Brunswick",
    location: "Fredericton, NB, Canada",
    dates: "Sep. 2018 – Oct. 2020",
    points: [
      "<strong>Thesis research:</strong> studied how cracking under sustained and cyclic loading changes the stiffness and vibration of reinforced concrete beams (accelerometer tests, ABAQUS).",
      "<strong>Code checks:</strong> evaluated deflection, natural frequencies and mode shapes with ACI 318-19 and CSA A23.3.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    org: "Iran University of Science and Technology",
    location: "Tehran, Iran",
    dates: "Sep. 2014 – Apr. 2017",
    points: [
      "Developed structural damage detection methods based on finite element model updating and optimization (grey wolf, genetic), published in three journal papers (2015–2020).",
    ],
  },
];

const education = [
  { degree: "Ph.D. in Transportation and Environmental Engineering", school: "Florida Atlantic University", dates: "2024 – Present", note: "GPA 4.0/4.0 · Advisor: Dr. Jinwoo Jang" },
  { degree: "M.Sc. in Civil Engineering", school: "University of New Brunswick", dates: "2018 – 2020", note: `Thesis: <a href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=VOvMEmIAAAAJ&citation_for_view=VOvMEmIAAAAJ:UeHWp8X0CEIC" target="_blank" rel="noopener">Vibration testing of cracked reinforced concrete beams under sustained load</a>` },
  { degree: "M.Sc. in Civil/Earthquake Engineering", school: "Iran University of Science and Technology", dates: "2014 – 2017", note: "Thesis: Structural damage detection via finite element model updating" },
  { degree: "B.Sc. in Civil Engineering", school: "Iran University of Science and Technology", dates: "2010 – 2014", note: "" },
];

const awards = [
  "FAU Graduate Fellowship for Academic Excellence (Oct. 2026), $5,000 competitive award, 2026–2027",
  "ASCE Palm Beach Branch Scholarship (Apr. 2026), $1,000 competitive award",
  "Esterbauer Civil Engineering Graduate Award, University of New Brunswick (2018–2020)",
  "New Brunswick Innovation Foundation (NBIF) Graduate Award (2018–2019)",
];

const funding = [
  "<strong>NSF</strong> Engineering Research Center for Smart Streetscapes (CS3), Award No. EEC-2133516 (Graduate Researcher)",
  "<strong>NIH</strong> In-Vehicle Sensors to Detect Cognitive Change in Older Drivers, Award No. R01AG068472 (Graduate Researcher)",
  "<strong>FAU</strong> Vertically Integrated Projects: Smart Sensors and AI for Coastal Destination Resilience (Graduate Research Mentor)",
];

/* Undergraduates I mentor, grouped by the program that funds the work —
   the same split the CV uses. For the VIP teams the "name" is the team and the
   detail is its roster, which keeps eleven students to two readable lines. */
const mentoring = [
  {
    program: "NSF CS3 (EEC-2133516), Digital Twins for Smart Streetscapes, FAU",
    dates: "Jan. 2026 – Present",
    entries: [
      { name: "Dana K. Smith", detail: "Civil Eng., FAU &middot; turning 3D city models into CFD-ready digital twins" },
      { name: "Jonathan Lalla", detail: "CS, FAU &middot; turning 3D city models into CFD-ready digital twins" },
      { name: "Cyrus Khan", detail: "CS, UC Riverside (NSF REU) &middot; matching GPS traces to road networks to measure driver behavior" },
      { name: "Vedant Sundriyal", detail: `CS, Lehman College (NSF REU) &middot; watertight 3D city reconstruction with QuASAR (<a href="https://github.com/Vedant-Sundriyal/quasar-urban-geometry-reconstruction" target="_blank" rel="noopener">GitHub</a>)` },
    ],
  },
  {
    program: "FAU VIP Program, Smart Sensors and AI for Coastal Destination Resilience",
    dates: "Jan. 2026 – Present",
    entries: [
      { name: "Environment &amp; Sustainability", detail: "Dana K. Smith, Iris York, Felicia Phan, James Kane, Dana Urbano Prieto, Sammie Chamberlain (FAU)" },
      { name: "Safety &amp; Security", detail: "Jonathan Lalla, Mykyta Garkusha, Mohammed Mered, Howard Lowe, Nicolette Madrazo (FAU)" },
    ],
  },
  {
    program: "AISC/ASCE Student Steel Bridge Competition 2027 (Southeast regional, FIU, Miami), FAU Steel Bridge Team",
    dates: "Nov. 2026 – Present",
    entries: [
      { name: "Team", detail: "Ruth Alvarenga, Grace Cavin, Shawn Clarke, Adriana Daroch, Fox Turso, Daniel Zelaya (FAU)" },
    ],
  },
];

/* Teaching gets its own section rather than a bullet inside Experience: for a
   faculty reader it is a category they look for, and it is invisible when it is
   folded into a research role's job title. */
const teaching = [
  {
    role: "Guest Lecturer",
    org: "Florida Atlantic University",
    location: "Boca Raton, FL",
    dates: "Sep. 2026",
    points: [
      "<strong>CES 3102C Analysis of Structures</strong>: shear force and bending moment diagrams, with my <a href=\"https://mojtaba-ja.github.io/interactive-2d-beam-solver/\" target=\"_blank\" rel=\"noopener\">Interactive 2D Beam Solver</a>.",
    ],
  },
  {
    role: "Graduate Teaching Assistant",
    org: "University of New Brunswick",
    location: "Fredericton, NB, Canada",
    dates: "Jan. 2019 – Apr. 2020",
    points: [
      "<strong>CE 2023 Mechanics of Materials</strong> (Winter &amp; Fall 2019): led undergraduate experimental lab sections in tension, compression and torsion testing, keeping procedures safe and data reliable.",
      "<strong>CE 1023 Statics for Engineers</strong> (Winter 2020): taught computational lab sections on equilibrium, force and moment analysis.",
    ],
  },
];

/* Still exported, but no longer rendered as a section — a heading over two
   paid memberships promised more than it delivered, and it was taking a slot
   in a fourteen-item nav row. It stays on the CV (PDF), where a complete
   record is the point. Restore the add() call in build.js to bring it back. */
const affiliations = [
  "Institute of Electrical and Electronics Engineers (IEEE), Member",
  "American Society of Civil Engineers (ASCE), Member",
  "Institute of Transportation Engineers (ITE), Student Member",
];

/* Tools only. Methods and research areas were removed 2026-09-07 — they are
   named in Current Research and demonstrated in Publications, and
   repeating them here made the actual tools carry less weight. */
const skills = [
  { group: "Programming &amp; Tools", items: "Python, MATLAB, LaTeX, Typst, Git, Tableau" },
  { group: "AI &amp; Machine Learning", items: "PyTorch, TensorFlow, Keras" },
  { group: "Data Science", items: "Pandas, NumPy, Scikit-learn, GeoPandas, ArcGIS" },
  { group: "Engineering Software", items: "Synchro, Civil 3D, MicroStation, AutoCAD, OpenFOAM on high-performance computing (HPC), ParaView, ABAQUS, SAP2000, ETABS, SAFE, STAAD.Pro" },
];
