/* ==========================================================
   Publications — edit this list to add / update papers.
   type: "journal" | "conference" | "workshop" | "review"
   first: true if Jielu is first / co-first author
   links: { doi, pdf, code, slides } — any you leave out are hidden
   ========================================================== */
const ME = "Jielu Zhang";

const PUBLICATIONS = [
  {
    year: 2026, type: "journal", venue: "IJGIS", first: true,
    title: "SpatialCausal: A Spatially-Aware Causal Inference Deep Learning Model for Out-of-Hospital Cardiac Arrest Survival Prediction",
    authors: "Jielu Zhang, Lan Mu*, Gengchen Mai, Andrew Grundstein, Zhongliang Zhou, Donglan Zhang",
    where: "International Journal of Geographical Information Science, 40(9), 2874–2909",
    note: "Premier GIScience journal",
    rate: "12%",
    links: { doi: "10.1080/13658816.2025.2611981" }
  },
  {
    year: 2026, type: "journal", venue: "TGIS", first: true,
    title: "From Large Language Models to Agentic Systems: A Systematic Review of Generative AI in GIScience",
    authors: "Jielu Zhang, Xiao Huang*, Gengchen Mai, Bing Zhou, Yuhao Jia, Qifan Wu, Rachel Franklin",
    where: "Transactions in GIS, 30(7), e70400",
    rate: "29%",
    links: { doi: "10.1111/tgis.70400" }
  },
  {
    year: 2026, type: "journal", venue: "IJGIS", first: true,
    title: "SpaCE: A Spatial Counterfactual Explainable Deep Learning Model for Predicting Out-of-Hospital Cardiac Arrest Survival Outcome",
    authors: "Jielu Zhang, Lan Mu*, Donglan Zhang, Zhuo Chen, Janani Rajbhandari-Thapa, José A. Pagán, Yan Li, Gengchen Mai, Zhongliang Zhou",
    where: "International Journal of Geographical Information Science, 40(8), 2537–2568",
    note: "Premier GIScience journal",
    rate: "12%",
    links: { doi: "10.1080/13658816.2024.2443757" }
  },
  {
    year: 2025, type: "conference", venue: "NeurIPS", first: false,
    title: "LocDiffusion: Identifying Locations on Earth by Diffusing in the Hilbert Space",
    authors: "Zhangyu Wang, Jielu Zhang, Zhongliang Zhou, Qian Cao, Nemin Wu, Zeping Liu, Lan Mu, Yang Song, Yiqun Xie, Ni Lao, Gengchen Mai*",
    where: "Advances in Neural Information Processing Systems (NeurIPS 2025)",
    links: {}
  },
  {
    year: 2025, type: "conference", venue: "ICLR", first: false,
    title: "Mind Control Through Causal Inference: Predicting Clean Images from Poisoned Data",
    authors: "Mengxuan Hu, Zihan Guan, Yi Zeng, Junfeng Guo, Zhongliang Zhou, Jielu Zhang, Ruoxi Jia, Anil Kumar Vullikanti, Sheng Li*",
    where: "International Conference on Learning Representations (ICLR 2025)",
    links: {}
  },
  {
    year: 2024, type: "workshop", venue: "GeoAI '24", first: true,
    title: "Text2Seg: Zero-Shot Remote Sensing Image Semantic Segmentation via Text-Guided Visual Foundation Models",
    authors: "Jielu Zhang†, Zhongliang Zhou†, Gengchen Mai, Mengxuan Hu, Zihan Guan, Sheng Li*, Lan Mu*",
    where: "Proc. 7th ACM SIGSPATIAL Int'l Workshop on AI for Geographic Knowledge Discovery (GeoAI '24), 63–66",
    note: "Most-cited paper · 125+ citations · 130+ GitHub stars",
    links: { doi: "10.1145/3687123.3698287" }
  },
  {
    year: 2024, type: "conference", venue: "SIGIR", first: true,
    title: "Img2Loc: Revisiting Image Geolocalization Using Multi-Modality Foundation Models and Image-Based Retrieval-Augmented Generation",
    authors: "Zhongliang Zhou†, Jielu Zhang†, Zihan Guan, Mengxuan Hu, Ni Lao, Lan Mu, Sheng Li, Gengchen Mai*",
    where: "Proc. 47th Int'l ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR '24), 2749–2754",
    note: "Premier CS conference",
    rate: "20%",
    links: { doi: "10.1145/3626772.3657673" }
  },
  {
    year: 2024, type: "conference", venue: "NeurIPS", first: false,
    title: "TorchSpatial: A Location Encoding Framework and Benchmark for Spatial Representation Learning",
    authors: "Nemin Wu, Qian Cao, Zhangyu Wang, Zeping Liu, Yanlin Qi, Jielu Zhang, Joshua Ni, Xiaobai Yao, Hongxu Ma, Lan Mu, Stefano Ermon, Tanuja Ganu, Akshay Nambi, Ni Lao, Gengchen Mai*",
    where: "Advances in Neural Information Processing Systems 37 (NeurIPS 2024), Datasets and Benchmarks Track",
    links: { doi: "10.52202/079017-2588" }
  },
  {
    year: 2024, type: "conference", venue: "AAAI", first: false,
    title: "BadSAM: Exploring Security Vulnerabilities of SAM via Backdoor Attacks",
    authors: "Zihan Guan, Mengxuan Hu, Zhongliang Zhou, Jielu Zhang, Sheng Li*, Ninghao Liu*",
    where: "Proceedings of the AAAI Conference on Artificial Intelligence, 38(21), 23506–23507",
    links: { doi: "10.1609/aaai.v38i21.30448" }
  },
  {
    year: 2024, type: "workshop", venue: "GeoIndustry", first: false,
    title: "TorchSpatial: A Python Package for Spatial Representation Learning and Geo-Aware Model Development",
    authors: "Qian Cao, Nemin Wu, Zhangyu Wang, Zeping Liu, Yanlin Qi, Jielu Zhang, Joshua Ni, Xiaobai Yao, Hongxu Ma, Lan Mu, Stefano Ermon, Tanuja Ganu, Akshay Nambi, Ni Lao, Gengchen Mai*",
    where: "Proc. 3rd ACM SIGSPATIAL Int'l Workshop on Spatial Big Data and AI for Industrial Applications (GeoIndustry '24), 39–42",
    links: { doi: "10.1145/3681766.3699608" }
  },
  {
    year: 2024, type: "journal", venue: "TMLR", first: false,
    title: "BBCaL: Black-Box Backdoor Detection Under the Causality Lens",
    authors: "Mengxuan Hu†, Zihan Guan†, Junfeng Guo, Zhongliang Zhou, Jielu Zhang, Sheng Li*",
    where: "Transactions on Machine Learning Research",
    links: {}
  },
  {
    year: 2023, type: "journal", venue: "IJGI", first: true,
    title: "Spatiotemporal Optimization for the Placement of Automated External Defibrillators Using Mobile Phone Data",
    authors: "Jielu Zhang, Lan Mu*, Donglan Zhang, Janani Rajbhandari-Thapa, Zhuo Chen, José A. Pagán, Yan Li, Heejung Son, Junxiu Liu",
    where: "ISPRS International Journal of Geo-Information, 12(3), 91",
    rate: "24%",
    links: { doi: "10.3390/ijgi12030091" }
  },
  {
    year: 2023, type: "workshop", venue: "ICML-W", first: true,
    title: "Identifying and Intervening in Key Predictors of Out-of-Hospital Cardiac Arrest Survival Outcome Using Explainable Artificial Intelligence",
    authors: "Jielu Zhang, Lan Mu*, Donglan Zhang, Zhuo Chen, Zhongliang Zhou, Gengchen Mai",
    where: "ICML 2023 Workshop on Interpretable Machine Learning in Healthcare (IMLH)",
    rate: "50%",
    links: {}
  },
  {
    year: 2023, type: "journal", venue: "JAHA", first: false,
    title: "Social Determinants of Cardiovascular Health: A Longitudinal Analysis of Cardiovascular Disease Mortality in US Counties From 2009 to 2018",
    authors: "Heejung Son, Donglan Zhang*, Ye Shen, Anna Jaysing, Jielu Zhang, Zhuo Chen, Lan Mu, Junxiu Liu, Janani Rajbhandari-Thapa, Yan Li, José A. Pagán",
    where: "Journal of the American Heart Association, 12(2), e026940",
    note: "Leading cardiovascular & public health journal",
    links: { doi: "10.1161/JAHA.122.026940" }
  },
  {
    year: 2021, type: "journal", venue: "MUR", first: false,
    title: "Research on Campus Sitting Space: A Case Study of Nanjing Forestry University",
    authors: "Zhen Xu*, Zhujun Gao, Zhenqi Zhou, Jielu Zhang",
    where: "Modern Urban Research, 4, 30–35 (in Chinese)",
    links: {}
  },
  {
    year: 2020, type: "journal", venue: "IJERPH", first: false,
    title: "Association of Sedentary Behavior and Depression Among College Students Majoring in Design",
    authors: "Zhen Xu*, Qiuxia Xu, Yifan Wang, Jielu Zhang, Jiapei Liu, Fei Xu",
    where: "International Journal of Environmental Research and Public Health, 17(10), 3545",
    links: { doi: "10.3390/ijerph17103545" }
  },
  {
    year: 2020, type: "journal", venue: "MUR", first: true,
    title: "Suitability Evaluation of University Facilities Layout Based on Demand Characteristics: Taking Several Universities in Nanjing as Examples",
    authors: "Jielu Zhang, Zhenqi Zhou, Zhen Xu*",
    where: "Modern Urban Research, 4, 43–51 (in Chinese)",
    rate: "20%",
    links: {}
  }
];

const TYPE_CLASS = { journal: "j", conference: "c", workshop: "w", review: "r" };

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function renderAuthors(a) {
  // Bold & underline Jielu Zhang, keeping any †/* marks
  return esc(a).replace(new RegExp(ME + "([†*]*)", "g"), '<span class="me">' + ME + "$1</span>");
}

const GROUPS = [
  { key: "review",   title: "Manuscripts Under Review",                 match: p => p.type === "review" },
  { key: "major",    title: "Peer-Reviewed Journal & Conference Papers", match: p => p.type === "journal" || p.type === "conference" },
  { key: "workshop", title: "Peer-Reviewed Workshop Papers",             match: p => p.type === "workshop" }
];

function shortYear(y) { return typeof y === "number" ? " " + y : ""; }

function renderPubs() {
  const host = document.getElementById("pub-list");
  if (!host) return;
  let html = "";
  GROUPS.forEach(g => {
    const items = PUBLICATIONS.map((p, i) => ({ p, i })).filter(x => g.match(x.p));
    if (!items.length) return;
    html += `<h3 class="group-label" data-group="${g.key}">${g.title} <span class="group-count">${items.length}</span></h3>`;
    let lastYear = null;
    let n = items.length; // descending numbering, newest first
    items.forEach(({ p, i }) => {
      if (g.key !== "review" && p.year !== lastYear) {
        html += `<div class="year-label" data-group="${g.key}" data-year="${p.year}">${p.year}</div>`;
        lastYear = p.year;
      }
      const L = p.links || {};
      const links = [
        L.doi ? `<a class="pill" href="https://doi.org/${esc(L.doi)}" target="_blank" rel="noopener">DOI</a>` : "",
        L.pdf ? `<a class="pill" href="${esc(L.pdf)}" target="_blank" rel="noopener">PDF</a>` : "",
        L.code ? `<a class="pill" href="${esc(L.code)}" target="_blank" rel="noopener">Code</a>` : "",
        L.slides ? `<a class="pill" href="${esc(L.slides)}" target="_blank" rel="noopener">Slides</a>` : "",
        p.note ? `<span class="note ${/citation|star/i.test(p.note) ? "" : "blue"}">★ ${esc(p.note)}</span>` : "",
        p.rate ? `<span class="note rate">Acceptance rate ${esc(p.rate)}</span>` : ""
      ].join("");
      html += `
        <article class="pub" data-i="${i}" data-group="${g.key}" data-year="${p.year}">
          <div class="pub-num">${n--}.</div>
          <div class="venue ${TYPE_CLASS[p.type]}">${esc(p.venue)}${shortYear(p.year)}</div>
          <div>
            <div class="ptitle">${esc(p.title)}</div>
            <div class="authors">${renderAuthors(p.authors)}</div>
            <div class="where">${esc(p.where)}</div>
            ${links ? `<div class="links">${links}</div>` : ""}
          </div>
        </article>`;
    });
  });
  host.innerHTML = html;

  const count = document.getElementById("pub-count");
  if (count) count.textContent = PUBLICATIONS.filter(p => p.type !== "review").length;
}

function applyFilter() {
  const active = document.querySelector(".filter-btn.active");
  const f = active ? active.dataset.filter : "all";
  const q = (document.getElementById("pub-search")?.value || "").trim().toLowerCase();
  const seen = new Set();
  document.querySelectorAll(".pub").forEach(el => {
    const p = PUBLICATIONS[+el.dataset.i];
    const okType = f === "all" || (f === "first" ? p.first : p.type === f);
    const hay = (p.title + " " + p.authors + " " + p.where + " " + p.venue).toLowerCase();
    const ok = okType && (!q || hay.includes(q));
    el.classList.toggle("hidden", !ok);
    if (ok) { seen.add(el.dataset.group); seen.add(el.dataset.group + "|" + el.dataset.year); }
  });
  document.querySelectorAll(".group-label").forEach(el => el.classList.toggle("hidden", !seen.has(el.dataset.group)));
  document.querySelectorAll(".year-label").forEach(el =>
    el.classList.toggle("hidden", !seen.has(el.dataset.group + "|" + el.dataset.year)));
}

document.addEventListener("DOMContentLoaded", () => {
  renderPubs();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter();
    });
  });
  document.getElementById("pub-search")?.addEventListener("input", applyFilter);

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle?.addEventListener("click", () => links.classList.toggle("open"));
  links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

  // Highlight current section in nav
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navAnchors.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => obs.observe(s));

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
