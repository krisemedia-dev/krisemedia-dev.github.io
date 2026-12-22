const PROJECTS = [
  {
    id: "wyre",
    name: "Wyre",
    category: "game",
    subtitle: "Tactical FPS for Mac",
    summary: "5v5 and 1v1 close-quarters shooter built natively for Apple silicon across five arenas.",
    status: "Coming Soon",
    live: false,
    platform: "macOS",
    image: "assets/wyre-hero.webp",
    gallery: [
      { src: "assets/wyre-hero.webp", label: "Key Art" },
      { src: "assets/wyre-kuro.webp", label: "Kuro House" },
      { src: "assets/wyre-snow.webp", label: "Snow Lion" },
      { src: "assets/wyre-cape.webp", label: "Cape Relay" },
      { src: "assets/wyre-overgrowth.webp", label: "Overgrowth" },
      { src: "assets/wyre-faultline.webp", label: "Faultline" }
    ],
    links: [
      { label: "Website", href: "https://wyre-online-krise.web.app", primary: true },
      { label: "Support", href: "https://wyre-online-krise.web.app/support" },
      { label: "Privacy", href: "https://wyre-online-krise.web.app/privacy" }
    ]
  },
  {
    id: "aerithal",
    name: "Aerithal",
    category: "game",
    subtitle: "Living voxel adventure",
    summary: "Explore five realms, build, sail, and face colossal bosses solo or over LAN.",
    status: "Live",
    live: true,
    platform: "iOS & macOS",
    image: "assets/aerithal-hero.webp",
    gallery: [
      { src: "assets/aerithal-hero.webp", label: "Overworld" },
      { src: "assets/aerithal-glowdeep.webp", label: "The Glowdeep" },
      { src: "assets/aerithal-skyreach.webp", label: "Skyreach" },
      { src: "assets/aerithal-pyrrhax.webp", label: "Ember Reach" }
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6838527951", primary: true },
      { label: "Privacy", href: "https://krisemedia-dev.github.io/aerithal-legal/" }
    ]
  },
  {
    id: "arther-camera",
    name: "Arther Camera",
    category: "app",
    subtitle: "Film-inspired iPhone camera",
    summary: "Tactile photography with procedural grain, optical depth, and zero data collection.",
    status: "Live",
    live: true,
    platform: "iOS",
    image: "assets/arther-hero.webp",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6817934841", primary: true },
      { label: "Privacy", href: "https://krisemedia-dev.github.io/arther-camera-legal/privacy.html" }
    ]
  },
  {
    id: "annelise",
    name: "Annelise",
    category: "app",
    subtitle: "On-device wellness coach",
    summary: "Private daily reflection running entirely on your iPhone.",
    status: "Live",
    live: true,
    platform: "iOS",
    image: "assets/annelise-hero.webp",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6825962480", primary: true },
      { label: "Website", href: "https://annelise-app.web.app" },
      { label: "Privacy", href: "https://annelise-app.web.app/privacy" }
    ]
  },
  {
    id: "ren",
    name: "Ren",
    category: "app",
    subtitle: "Private space for couples",
    summary: "Quiet messaging and shared moments built for two.",
    status: "Live",
    live: true,
    platform: "iOS & Android",
    image: "assets/ren-hero.webp",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6760744038", primary: true },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.krisemedia.mellom" }
    ]
  },
  {
    id: "robocaddy",
    name: "Robo Caddy",
    category: "app",
    subtitle: "Golf yardage & hole maps",
    summary: "Fast GPS distances, hole maps, and clean scorekeeping on the course.",
    status: "Live",
    live: true,
    platform: "iOS & Android",
    image: "assets/robocaddy-hero.webp",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6792407504", primary: true },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.risemedia.robocaddy" },
      { label: "Privacy", href: "https://krisemedia-dev.github.io/robocaddy-legal/privacy-policy.html" }
    ]
  },
  {
    id: "human",
    name: "Human",
    category: "app",
    subtitle: "Original writing, no noise",
    summary: "Invitation-only mobile space for original text.",
    status: "Beta",
    live: false,
    platform: "iOS & Android",
    image: "assets/human-hero.webp",
    links: [
      { label: "Website", href: "https://human-krise-mobile.web.app", primary: true }
    ]
  },
  {
    id: "l1ftcom",
    name: "L1ftCom",
    category: "app",
    subtitle: "Fitness social & training",
    summary: "Find your people and track training together.",
    status: "Coming Soon",
    live: false,
    platform: "iOS & Android",
    image: "assets/l1ftcom-hero.webp",
    links: [
      { label: "Website", href: "https://l1ftcom-d4f55.web.app", primary: true }
    ]
  },
  {
    id: "life",
    name: "Life",
    category: "app",
    subtitle: "Your day. In order.",
    summary: "Minimal personal command center for calendar, tasks, and budget.",
    status: "In Review",
    live: false,
    platform: "iOS",
    image: "assets/life-hero.webp",
    links: [
      { label: "Privacy", href: "https://krisemedia-dev.github.io/life-command-center-legal/" }
    ]
  },
  {
    id: "no-slop-wallpapers",
    name: "No-Slop Wallpapers",
    category: "app",
    subtitle: "Real photography for Mac",
    summary: "Wallpaper marketplace built for real photographers, with zero AI imagery.",
    status: "Coming Soon",
    live: false,
    platform: "macOS",
    image: "assets/noslop-hero.webp",
    links: [
      { label: "Website", href: "https://no-slop-wallpapers.web.app", primary: true }
    ]
  }
];

const gridGames = document.getElementById("grid-games");
const gridApps = document.getElementById("grid-apps");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const groups = Array.from(document.querySelectorAll(".catalog-group"));

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalThumbs = document.getElementById("modal-thumbs");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalStatus = document.getElementById("modal-status");
const modalPlatform = document.getElementById("modal-platform");
const modalActions = document.getElementById("modal-actions");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");

let activeFilter = "all";
let currentModalId = null;
let lastFocused = null;

function createCard(project, index) {
  const btn = document.createElement("button");
  btn.className = "card";
  btn.type = "button";
  btn.setAttribute("aria-label", `${project.name} — ${project.subtitle}`);
  btn.innerHTML = `
    <div class="card-frame">
      <img src="${project.image}" alt="${project.name}" loading="${index < 4 ? "eager" : "lazy"}" decoding="async">
    </div>
    <div class="card-meta">
      <div class="card-row">
        <span class="card-title">${project.name}</span>
        <span class="status-dot ${project.live ? "is-live" : ""}">${project.status}</span>
      </div>
      <div class="card-row">
        <span class="card-subtitle">${project.subtitle}</span>
        <span class="card-platform">${project.platform}</span>
      </div>
    </div>
  `;
  btn.addEventListener("click", () => openModal(project.id));
  return btn;
}

function renderCatalog() {
  gridGames.innerHTML = "";
  gridApps.innerHTML = "";

  PROJECTS.forEach((project, idx) => {
    const card = createCard(project, idx);
    if (project.category === "game") {
      gridGames.appendChild(card);
    } else {
      gridApps.appendChild(card);
    }
  });
}

function setFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  groups.forEach((group) => {
    group.hidden = filter !== "all" && group.dataset.group !== filter;
  });
}

function getVisibleProjects() {
  if (activeFilter === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === activeFilter);
}

function populateModal(project) {
  currentModalId = project.id;
  modalImg.src = project.image;
  modalImg.alt = project.name;
  modalTitle.textContent = project.name;
  modalSummary.textContent = project.summary;
  modalStatus.textContent = project.status;
  modalStatus.classList.toggle("is-live", project.live);
  modalPlatform.textContent = project.platform;

  if (project.gallery && project.gallery.length > 1) {
    modalThumbs.hidden = false;
    modalThumbs.innerHTML = "";
    project.gallery.forEach((item, i) => {
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.className = `thumb-btn${i === 0 ? " is-active" : ""}`;
      tBtn.title = item.label;
      tBtn.setAttribute("aria-label", `${project.name} — ${item.label}`);
      tBtn.innerHTML = `<img src="${item.src}" alt="${item.label}" loading="lazy">`;
      tBtn.addEventListener("click", () => {
        modalImg.src = item.src;
        modalImg.alt = `${project.name} — ${item.label}`;
        modalThumbs.querySelectorAll(".thumb-btn").forEach((el) => el.classList.remove("is-active"));
        tBtn.classList.add("is-active");
      });
      modalThumbs.appendChild(tBtn);
    });
  } else {
    modalThumbs.hidden = true;
    modalThumbs.innerHTML = "";
  }

  modalActions.innerHTML = "";
  (project.links || []).forEach((link) => {
    const a = document.createElement("a");
    a.className = `action-link${link.primary ? " is-primary" : ""}`;
    a.href = link.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `${link.label} <span aria-hidden="true">&#8599;</span>`;
    modalActions.appendChild(a);
  });
}

function openModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;
  lastFocused = document.activeElement;
  populateModal(project);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  currentModalId = null;
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function stepModal(delta) {
  const list = getVisibleProjects();
  const idx = list.findIndex((p) => p.id === currentModalId);
  if (idx === -1 || list.length <= 1) return;
  const next = list[(idx + delta + list.length) % list.length];
  populateModal(next);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

modalClose.addEventListener("click", closeModal);
modalPrev.addEventListener("click", () => stepModal(-1));
modalNext.addEventListener("click", () => stepModal(1));

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!currentModalId) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") stepModal(-1);
  if (e.key === "ArrowRight") stepModal(1);
});

renderCatalog();
