const GEOJSON_URLS = [
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson",
  "https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson",
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson",
];

const MODE_COUNTRY_CODES = {
  africa: [
    "DZA", "AGO", "BEN", "BWA", "BFA", "BDI", "CMR", "CPV", "CAF", "TCD", "COM", "COG", "COD", "CIV", "DJI", "EGY",
    "GNQ", "ERI", "SWZ", "ETH", "GAB", "GMB", "GHA", "GIN", "GNB", "KEN", "LSO", "LBR", "LBY", "MDG", "MWI", "MLI",
    "MRT", "MUS", "MAR", "MOZ", "NAM", "NER", "NGA", "RWA", "STP", "SEN", "SYC", "SLE", "SOM", "ZAF", "SSD", "SDN",
    "TZA", "TGO", "TUN", "UGA", "ZMB", "ZWE",
  ],
  "north-america": [
    "ATG", "BHS", "BRB", "BLZ", "CAN", "CRI", "CUB", "DMA", "DOM", "SLV", "GRD", "GTM",
    "HTI", "HND", "JAM", "MEX", "NIC", "PAN", "KNA", "LCA", "VCT", "TTO", "USA",
  ],
  "south-america": ["ARG", "BOL", "BRA", "CHL", "COL", "ECU", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
  europe: [
    "ALB", "AND", "AUT", "BLR", "BEL", "BIH", "BGR", "HRV", "CZE", "DNK", "EST", "FIN", "FRA", "DEU", "GRC",
    "HUN", "ISL", "IRL", "ITA", "LVA", "LIE", "LTU", "LUX", "MLT", "MDA", "MCO", "MNE", "NLD", "MKD", "NOR",
    "POL", "PRT", "ROU", "RUS", "SMR", "SRB", "SVK", "SVN", "ESP", "SWE", "CHE", "UKR", "GBR", "VAT", "XKX",
    "CYP",
  ],
  asia: [
    "AFG", "ARM", "AZE", "BHR", "BGD", "BTN", "BRN", "KHM", "CHN", "GEO", "IND", "IDN", "IRN", "IRQ",
    "ISR", "JPN", "JOR", "KAZ", "KWT", "KGZ", "LAO", "LBN", "MYS", "MDV", "MNG", "MMR", "NPL", "PRK", "KOR",
    "OMN", "PAK", "PHL", "QAT", "SAU", "SGP", "LKA", "SYR", "TWN", "TJK", "THA", "TLS", "TUR", "TKM", "ARE", "RUS",
    "UZB", "VNM", "YEM", "PSE",
  ],
  oceania: ["AUS", "NZL", "PNG", "FJI", "SLB", "VUT", "WSM", "TON", "KIR", "TUV", "NRU", "PLW", "FSM", "MHL"],
};

MODE_COUNTRY_CODES.world = [
  ...MODE_COUNTRY_CODES.africa,
  ...MODE_COUNTRY_CODES["north-america"],
  ...MODE_COUNTRY_CODES["south-america"],
  ...MODE_COUNTRY_CODES.europe,
  ...MODE_COUNTRY_CODES.asia,
  ...MODE_COUNTRY_CODES.oceania,
];

const MODES = [
  {
    id: "north-america",
    label: "North America",
    description: "23 countries total",
    seconds: 720,
    kind: "standard",
  },
  {
    id: "south-america",
    label: "South America",
    description: "12 countries total",
    seconds: 660,
    kind: "standard",
  },
  { id: "oceania", label: "Oceania", description: "14 countries total", seconds: 660, kind: "standard" },
  { id: "europe", label: "Europe", description: "46 countries total", seconds: 720, kind: "standard" },
  { id: "asia", label: "Asia", description: "49 countries total", seconds: 780, kind: "standard" },
  { id: "africa", label: "Africa", description: "54 countries total", seconds: 720, kind: "standard" },
  {
    id: "world",
    label: "World Mode",
    description: "197 countries total",
    seconds: 1800,
    kind: "standard",
  },
  {
    id: "shape-mode",
    label: "Shape Mode",
    description: "Guess every country by shape",
    seconds: 3600,
    kind: "shape",
  },
  {
    id: "symmetry-mode",
    label: "Capital Mode",
    description: "Coming soon..",
    seconds: 0,
    kind: "coming-soon",
    enabled: false,
  },
  {
    id: "flag-mode",
    label: "Flag Mode",
    description: "Coming soon..",
    seconds: 0,
    kind: "coming-soon",
    enabled: false,
  },
];

const CONTINENT_SEQUENCE = ["north-america", "south-america", "africa", "europe", "asia", "oceania"];
const PROGRESS_KEY = "culture_progress_v1";
const LEADERBOARD_COUNTRIES_KEY = "culture_leaderboard_v1";
const LEADERBOARD_SHAPE_KEY = "culture_shape_leaderboard_v1";
const LEADERBOARD_CLEANUP_KEY = "culture_leaderboard_cleanup_v1";
const MODE_INITIAL_VIEW = {
  africa: { center: [3, 20], zoom: 3.1 },
  "north-america": { center: [47, -102], zoom: 2.8 },
  "south-america": { center: [-17, -60], zoom: 3.2 },
  europe: { center: [54, 16], zoom: 4.1 },
  asia: { center: [34, 90], zoom: 3.2 },
  oceania: { center: [-16, 160], zoom: 3.1 },
  world: { center: [20, 5], zoom: 2.2 },
  "shape-mode": { center: [20, 5], zoom: 2.2 },
};

const KNOWN_ALIASES = {
  usa: "united states of america",
  us: "united states of america",
  uk: "united kingdom",
  uae: "united arab emirates",
  "united kingom": "united kingdom",
  drc: "democratic republic of the congo",
  "dr congo": "democratic republic of the congo",
  "congo kinshasa": "democratic republic of the congo",
  "congo brazzaville": "republic of the congo",
  "congo republic": "republic of the congo",
  "ivory coast": "cote d ivoire",
  czechia: "czech republic",
  "south korea": "korea republic of",
  "north korea": "korea democratic peoples republic of",
  russia: "russian federation",
  lesotho: "lesotho",
  laos: "lao peoples democratic republic",
  vietnam: "viet nam",
  swaziland: "eswatini",
  syria: "syrian arab republic",
  moldova: "moldova republic of",
  bolivia: "bolivia plurinational state of",
  venezuela: "venezuela bolivarian republic of",
  tanzania: "united republic of tanzania",
  "cape verde": "cabo verde",
  brunei: "brunei darussalam",
  palestine: "palestine state of",
  macedonia: "north macedonia",
  bahamas: "the bahamas",
  gambia: "the gambia",
  micronesia: "federated states of micronesia",
  fsm: "federated states of micronesia",
  "st kitts": "saint kitts and nevis",
  "st kitts and nevis": "saint kitts and nevis",
  "st lucia": "saint lucia",
  "st vincent": "saint vincent and the grenadines",
  "st vincent and the grenadines": "saint vincent and the grenadines",
  "antigua": "antigua and barbuda",
  "trinidad": "trinidad and tobago",
  png: "papua new guinea",
  "timor leste": "east timor",
  taiwan: "taiwan",
  "the vatican": "vatican city",
  vatican: "vatican city",
  "republic of serbia": "serbia",
  serbia: "serbia",
  cyprus: "cyprus",
  car: "central african republic",
  "sao tome": "sao tome and principe",
  "republic of congo": "republic of the congo",
};

const DISPLAY_ABBREVIATIONS = {
  USA: "USA",
  GBR: "UK",
  ARE: "UAE",
};

const HIDDEN_LABEL_CODES = new Set(["VAT"]);

const LINKED_TERRITORIES = {
  DNK: ["GRL"],
};

const app = {
  dataReady: false,
  features: [],
  featureByCode: new Map(),
  homeMap: null,
  map: null,
  homeBaseLayer: null,
  layer: null,
  homeCountriesLayer: null,
  labelsLayer: null,
  baseLayer: null,
  currentMode: null,
  modeFeatures: [],
  currentModeCodeSet: new Set(),
  answerLookup: new Map(),
  found: new Set(),
  attempts: 0,
  elapsedSeconds: 0,
  timerHandle: null,
  revealMissed: false,
  highlightMissing: false,
  campaignCarryoverCodes: new Set(),
  campaignBaseTotal: 0,
  campaignBaseFound: 0,
  campaignModeHistory: [],
  pendingNextModeId: null,
  shapeTargetCode: null,
  shapeSkips: 0,
  leaderboardMode: "countries",
};

const el = {
  modeGrid: document.getElementById("modeGrid"),
  leaderboardTitle: document.getElementById("leaderboardTitle"),
  leaderboardSub: document.getElementById("leaderboardSub"),
  leaderboardModeBtn: document.getElementById("leaderboardModeBtn"),
  leaderboardWrap: document.getElementById("leaderboardWrap"),
  menuScreen: document.getElementById("menuScreen"),
  gameScreen: document.getElementById("gameScreen"),
  hudCard: document.querySelector(".hud"),
  hudControls: document.querySelector(".hud-controls"),
  mapWrap: document.getElementById("mapWrap"),
  modeTitle: document.getElementById("modeTitle"),
  scoreStat: document.getElementById("scoreStat"),
  timerStat: document.getElementById("timerStat"),
  attemptStat: document.getElementById("attemptStat"),
  skipStatWrap: document.getElementById("skipStatWrap"),
  skipStat: document.getElementById("skipStat"),
  guessForm: document.getElementById("guessForm"),
  guessInput: document.getElementById("guessInput"),
  feedback: document.getElementById("feedback"),
  backBtn: document.getElementById("backBtn"),
  giveUpBtn: document.getElementById("giveUpBtn"),
  highlightBtn: document.getElementById("highlightBtn"),
  shapeZoomBtn: document.getElementById("shapeZoomBtn"),
  resultDialog: document.getElementById("resultDialog"),
  resultTitle: document.getElementById("resultTitle"),
  resultSummary: document.getElementById("resultSummary"),
  missingWrap: document.getElementById("missingWrap"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  menuBtn: document.getElementById("menuBtn"),
  nextContinentBtn: document.getElementById("nextContinentBtn"),
  viewMapBtn: document.getElementById("viewMapBtn"),
  mapNextContinentBtn: document.getElementById("mapNextContinentBtn"),
  themeBtn: document.getElementById("themeBtn"),
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      return { completedModes: {}, lastModeId: null };
    }
    const parsed = JSON.parse(raw);
    return {
      completedModes: parsed.completedModes || {},
      lastModeId: parsed.lastModeId || null,
    };
  } catch {
    return { completedModes: {}, lastModeId: null };
  }
}

function saveProgress(update) {
  const current = loadProgress();
  const next = { ...current, ...update };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
}

function getNextContinentId(modeId) {
  const idx = CONTINENT_SEQUENCE.indexOf(modeId);
  if (idx === -1) {
    return null;
  }
  if (idx === CONTINENT_SEQUENCE.length - 1) {
    return "world";
  }
  return CONTINENT_SEQUENCE[idx + 1];
}

function resetCampaignState() {
  app.campaignCarryoverCodes = new Set();
  app.campaignBaseTotal = 0;
  app.campaignBaseFound = 0;
  app.campaignModeHistory = [];
  app.pendingNextModeId = null;
  app.highlightMissing = false;
  el.nextContinentBtn.dataset.nextMode = "";
  el.nextContinentBtn.style.display = "none";
  el.mapNextContinentBtn.dataset.nextMode = "";
  el.mapNextContinentBtn.style.display = "none";
}

function setPendingNextMode(nextModeId) {
  app.pendingNextModeId = nextModeId || null;
  el.nextContinentBtn.dataset.nextMode = app.pendingNextModeId || "";
  el.nextContinentBtn.style.display = app.pendingNextModeId ? "inline-block" : "none";
  el.mapNextContinentBtn.dataset.nextMode = app.pendingNextModeId || "";
  el.mapNextContinentBtn.style.display = "none";
}

function advanceToNextContinent() {
  const nextModeId = app.pendingNextModeId;
  if (!nextModeId) {
    return;
  }

  const solvedNow = app.modeFeatures.filter((entry) => app.found.has(entry.code)).map((entry) => entry.code);
  app.campaignCarryoverCodes = new Set([...app.campaignCarryoverCodes, ...solvedNow]);
  app.campaignBaseTotal += app.modeFeatures.length;
  app.campaignBaseFound += app.found.size;
  if (!app.campaignModeHistory.includes(app.currentMode.id)) {
    app.campaignModeHistory.push(app.currentMode.id);
  }

  if (el.resultDialog.open) {
    el.resultDialog.close();
  }

  setPendingNextMode(null);
  startMode(nextModeId, { carryCampaign: true, resetTimer: false });
}

function modeCountryCodes(modeId) {
  return new Set(MODE_COUNTRY_CODES[modeId] || []);
}

function isChainedCampaignActive() {
  return app.campaignModeHistory.length > 0 && CONTINENT_SEQUENCE.includes(app.currentMode?.id || "");
}

function getCampaignTotals() {
  if (!app.currentMode) {
    return { found: 0, total: 0 };
  }

  if (!isChainedCampaignActive()) {
    return { found: app.found.size, total: app.modeFeatures.length };
  }

  const totalSet = new Set();
  app.campaignModeHistory.forEach((modeId) => {
    modeCountryCodes(modeId).forEach((code) => totalSet.add(code));
  });
  modeCountryCodes(app.currentMode.id).forEach((code) => totalSet.add(code));

  const foundSet = new Set([...app.campaignCarryoverCodes, ...app.found]);
  return { found: foundSet.size, total: totalSet.size };
}

function readProp(props, ...keys) {
  for (const key of keys) {
    if (props[key] !== undefined && props[key] !== null && String(props[key]).trim()) {
      return String(props[key]).trim();
    }
  }
  return "";
}

function readCountryCode(props) {
  const candidates = [
    props.ISO_A3,
    props.ADM0_A3,
    props.ISO3166_1_Alpha_3,
    props.iso_a3,
    props.ADM0_A3_US,
    props.GU_A3,
    props.SOV_A3,
    props.BRK_A3,
  ];

  for (const candidate of candidates) {
    if (!candidate) {
      continue;
    }
    const code = String(candidate).trim().toUpperCase();
    if (!code || code === "-99") {
      continue;
    }
    if (code === "KOS") {
      return "XKX";
    }
    return code;
  }
  return "";
}

function normalizeRegionName(regionRaw) {
  const value = regionRaw.toLowerCase();
  if (["north america", "south america", "americas", "america"].includes(value)) {
    return "americas";
  }
  if (value === "oceania" || value === "australia") {
    return "oceania";
  }
  if (["europe", "asia", "africa"].includes(value)) {
    return value;
  }
  return value;
}

function normalizeName(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalize(value) {
  const trimmed = value.trim().toLowerCase();
  const aliased = KNOWN_ALIASES[trimmed] || trimmed;
  return normalizeName(aliased);
}

function toDisplayName(feature) {
  const p = feature.properties;
  const name = readProp(p, "ADMIN", "NAME", "name", "NAME_LONG", "SOVEREIGNT", "FORMAL_EN", "BRK_NAME") || "Unknown";
  if (name === "Bahamas") {
    return "The Bahamas";
  }
  if (name === "Gambia") {
    return "The Gambia";
  }
  return name;
}

function displayNameForEntry(entry) {
  return DISPLAY_ABBREVIATIONS[entry.code] || entry.name;
}

function isCodeSolved(code) {
  return app.found.has(code) || app.campaignCarryoverCodes.has(code);
}

function isLinkedTerritorySolved(code) {
  for (const [ownerCode, territoryCodes] of Object.entries(LINKED_TERRITORIES)) {
    if (territoryCodes.includes(code) && isCodeSolved(ownerCode)) {
      return true;
    }
  }
  return false;
}

function isLinkedTerritoryMissingForCurrentMode(code) {
  for (const [ownerCode, territoryCodes] of Object.entries(LINKED_TERRITORIES)) {
    if (!territoryCodes.includes(code)) {
      continue;
    }
    if (!app.currentModeCodeSet.has(ownerCode)) {
      continue;
    }
    if (!isCodeSolved(ownerCode)) {
      return true;
    }
  }
  return false;
}

async function loadAcceptedWordsConfig() {
  try {
    const resp = await fetch("accepted_words.txt", { cache: "no-store" });
    if (!resp.ok) {
      return;
    }

    const text = await resp.text();
    const lines = text.split(/\r?\n/);

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) {
        continue;
      }

      if (line.startsWith("abbr:")) {
        const body = line.slice(5);
        const idx = body.indexOf("=");
        if (idx === -1) {
          continue;
        }
        const code = body.slice(0, idx).trim().toUpperCase();
        const label = body.slice(idx + 1).trim();
        if (code && label) {
          DISPLAY_ABBREVIATIONS[code] = label;
        }
        continue;
      }

      const idx = line.indexOf("=");
      if (idx === -1) {
        continue;
      }

      const input = line.slice(0, idx).trim().toLowerCase();
      const target = line.slice(idx + 1).trim().toLowerCase();
      if (!input || !target) {
        continue;
      }
      KNOWN_ALIASES[input] = target;
    }
  } catch {
    // Optional local config file. Ignore if missing/unavailable.
  }
}

function unpackFeatures(rawGeojson) {
  const seenCodes = new Set();
  return rawGeojson.features
    .filter((feature) => {
      const p = feature.properties;
      const code = readCountryCode(p);
      const admin = toDisplayName(feature).toLowerCase();
      if (!code || code === "-99" || seenCodes.has(code)) {
        return false;
      }
      if (["antarctica", "french southern and antarctic lands"].includes(admin)) {
        return false;
      }
      seenCodes.add(code);
      return true;
    })
    .map((feature) => {
      const p = feature.properties;
      return {
        code: readCountryCode(p),
        name: toDisplayName(feature),
        region: normalizeRegionName(readProp(p, "CONTINENT", "REGION_UN", "region_un", "REGION_WB", "region_wb", "REGION")),
        subregion: readProp(p, "SUBREGION", "subregion", "SUBREGION_WB", "subregion_wb").toLowerCase(),
        feature,
      };
    });
}

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const secs = (totalSeconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function formatDuration(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function setFeedback(text, tone = "") {
  el.feedback.textContent = text;
  el.feedback.classList.remove("ok", "bad");
  if (tone) {
    el.feedback.classList.add(tone);
  }
}

function getLeaderboardStorageKey(mode = app.leaderboardMode) {
  return mode === "shape" ? LEADERBOARD_SHAPE_KEY : LEADERBOARD_COUNTRIES_KEY;
}

function loadLeaderboard(mode = app.leaderboardMode) {
  try {
    const raw = localStorage.getItem(getLeaderboardStorageKey(mode));
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(entries, mode = app.leaderboardMode) {
  localStorage.setItem(getLeaderboardStorageKey(mode), JSON.stringify(entries));
}

function runLeaderboardCleanupOnce() {
  const done = localStorage.getItem(LEADERBOARD_CLEANUP_KEY);
  if (done) {
    return;
  }
  const entries = loadLeaderboard("countries");
  const idx = entries.findIndex((entry) => String(entry.name || "").toLowerCase() === "owen0222");
  if (idx >= 0) {
    entries.splice(idx, 1);
    saveLeaderboard(entries, "countries");
  }
  localStorage.setItem(LEADERBOARD_CLEANUP_KEY, "1");
}

function setLeaderboardMode(mode) {
  app.leaderboardMode = mode === "shape" ? "shape" : "countries";
  renderLeaderboard();
}

function renderLeaderboard() {
  const isShape = app.leaderboardMode === "shape";
  if (el.leaderboardTitle) {
    el.leaderboardTitle.textContent = isShape
      ? "Leaderboard - All Countries Completed by Shape"
      : "Leaderboard - All Countries Completed";
  }
  if (el.leaderboardSub) {
    el.leaderboardSub.textContent = isShape
      ? "Top times for every country correct by shape."
      : "Top times for every country correct.";
  }
  if (el.leaderboardModeBtn) {
    el.leaderboardModeBtn.classList.toggle("is-shape", isShape);
    el.leaderboardModeBtn.setAttribute("aria-pressed", isShape ? "true" : "false");
  }

  const entries = loadLeaderboard().slice().sort((a, b) => a.timeSeconds - b.timeSeconds).slice(0, 20);
  if (!entries.length) {
    el.leaderboardWrap.innerHTML = isShape
      ? '<div class="leaderboard-empty">No shape records yet. Complete shape mode to post a time.</div>'
      : '<div class="leaderboard-empty">No records yet. Complete all countries to post a time.</div>';
    return;
  }

  const rows = entries
    .map((entry, idx) => {
      if (isShape) {
        return `<tr><td>${idx + 1}</td><td>${entry.name}</td><td>${formatDuration(entry.timeSeconds)}</td><td>${entry.attempts ?? "-"}</td><td>${entry.skips ?? "-"}</td><td>${entry.when}</td></tr>`;
      }
      return `<tr><td>${idx + 1}</td><td>${entry.name}</td><td>${formatDuration(entry.timeSeconds)}</td><td>${entry.attempts ?? "-"}</td><td>${entry.when}</td></tr>`;
    })
    .join("");

  el.leaderboardWrap.innerHTML = `
    <table class="leaderboard-table">
      <thead>
        ${isShape
          ? "<tr><th>#</th><th>Name</th><th>Time</th><th>Attempts</th><th>Skips</th><th>Date</th></tr>"
          : "<tr><th>#</th><th>Name</th><th>Time</th><th>Attempts</th><th>Date</th></tr>"}
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function maybeRecordLeaderboard() {
  if (!app.currentMode) {
    return;
  }

  const completedShapeMode = app.currentMode.kind === "shape" && app.found.size === app.modeFeatures.length;
  const worldUniqueCount = new Set(MODE_COUNTRY_CODES.world).size;
  const uniqueSolvedCount = new Set([...app.campaignCarryoverCodes, ...app.found]).size;
  const completedWorld = app.currentMode.id === "world" && app.found.size === app.modeFeatures.length;
  const completedContinentChain =
    app.currentMode.id === CONTINENT_SEQUENCE[CONTINENT_SEQUENCE.length - 1] &&
    app.campaignModeHistory.length > 0 &&
    uniqueSolvedCount >= worldUniqueCount;
  const completedCountriesBoard = completedWorld || completedContinentChain;
  if (!completedShapeMode && !completedCountriesBoard) {
    return;
  }

  const elapsed = Math.max(0, app.elapsedSeconds);
  const nameInput = window.prompt(
    completedShapeMode ? "Shape mode completed. Enter leaderboard name:" : "World completed. Enter leaderboard name:",
    "Player"
  );
  const name = (nameInput || "").trim() || "Player";
  const when = new Date().toLocaleDateString();

  const boardMode = completedShapeMode ? "shape" : "countries";
  const entries = loadLeaderboard(boardMode);
  if (boardMode === "shape") {
    entries.push({ name, timeSeconds: elapsed, attempts: app.attempts, skips: app.shapeSkips, when });
  } else {
    entries.push({ name, timeSeconds: elapsed, attempts: app.attempts, when });
  }
  saveLeaderboard(entries, boardMode);
  renderLeaderboard();
}

function buildModeCards() {
  el.modeGrid.innerHTML = "";

  MODES.forEach((mode) => {
    const card = document.createElement("button");
    card.className = "mode-card";
    card.classList.add(`mode-outline-${mode.id}`);
    card.type = "button";
    card.innerHTML = `<h3>${mode.label}</h3><p>${mode.description}</p>`;
    if (mode.enabled === false) {
      card.classList.add("mode-card-disabled");
      card.disabled = true;
      card.setAttribute("aria-disabled", "true");
    } else {
      card.addEventListener("click", () => startMode(mode.id));
    }
    el.modeGrid.appendChild(card);
  });
}

function pickNextShapeTarget(preferDifferent = false) {
  if (!app.currentMode || app.currentMode.kind !== "shape") {
    return;
  }

  const remaining = app.modeFeatures.filter((entry) => !app.found.has(entry.code));
  if (remaining.length === 0) {
    endRound(true);
    return;
  }

  let pool = remaining;
  if (preferDifferent && app.shapeTargetCode && remaining.length > 1) {
    const different = remaining.filter((entry) => entry.code !== app.shapeTargetCode);
    if (different.length > 0) {
      pool = different;
    }
  }

  const randomEntry = pool[Math.floor(Math.random() * pool.length)];
  app.shapeTargetCode = randomEntry.code;
  setFeedback("Name the highlighted country.");
  refreshLayerStyles();

  if (!app.layer) {
    return;
  }
  app.layer.eachLayer((layer) => {
    const code = readCountryCode(layer.feature.properties);
    if (code !== app.shapeTargetCode) {
      return;
    }
    const bounds = layer.getBounds();
    try {
      app.map.fitBounds(bounds.pad(1.5), { maxZoom: 5, padding: [26, 26] });
    } catch {
      // no-op
    }
  });
}

function zoomToShapeTarget() {
  if (!app.currentMode || app.currentMode.kind !== "shape" || !app.layer || !app.shapeTargetCode) {
    return;
  }

  app.layer.eachLayer((layer) => {
    const code = readCountryCode(layer.feature.properties);
    if (code !== app.shapeTargetCode) {
      return;
    }
    const bounds = layer.getBounds();
    try {
      app.map.fitBounds(bounds.pad(0.2), { maxZoom: 8, padding: [8, 8] });
    } catch {
      // no-op
    }
  });
}

function initMap() {
  app.map = L.map("map", {
    zoomControl: false,
    minZoom: 2,
    worldCopyJump: true,
    doubleClickZoom: false,
  }).setView([20, 5], 2);

  updateBaseLayerTheme();

  app.labelsLayer = L.layerGroup().addTo(app.map);
  app.map.on("zoomend", refreshLabels);
}

function initHomeMap() {
  app.homeMap = L.map("homeMap", {
    zoomControl: false,
    minZoom: 2,
    worldCopyJump: true,
    doubleClickZoom: false,
  }).setView([20, 5], 2.2);
}

function updateBaseLayerTheme() {
  if (!app.map && !app.homeMap) {
    return;
  }

  const dark = document.body.classList.contains("dark-theme");
  const url = dark
    ? "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";

  if (app.map) {
    if (app.baseLayer) {
      app.baseLayer.remove();
    }
    app.baseLayer = L.tileLayer(url, {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; CARTO',
    }).addTo(app.map);
  }

  if (app.homeMap) {
    if (app.homeBaseLayer) {
      app.homeBaseLayer.remove();
    }
    app.homeBaseLayer = L.tileLayer(url, {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; CARTO',
    }).addTo(app.homeMap);
  }
}

function renderHomeMapCountries() {
  if (!app.homeMap || !app.features.length) {
    return;
  }
  if (app.homeCountriesLayer) {
    app.homeCountriesLayer.remove();
  }

  app.homeCountriesLayer = L.geoJSON(
    {
      type: "FeatureCollection",
      features: app.features.map((entry) => entry.feature),
    },
    {
      style: {
        color: "#33414d",
        weight: 0.55,
        fillColor: "#000000",
        fillOpacity: 0,
      },
      interactive: true,
    }
  ).addTo(app.homeMap);
}

function featureStyle(entry) {
  if (app.currentMode && app.currentMode.kind === "shape") {
    const isFound = app.found.has(entry.code);
    const isTarget = app.shapeTargetCode === entry.code;
    const isMissed = app.revealMissed && !isFound;
    return {
      color: isTarget ? "#9a5d00" : isMissed ? "#8a2f39" : "#324b5a",
      weight: isTarget ? 1.8 : isFound ? 1.1 : isMissed ? 1.6 : 0.8,
      fillColor: isFound ? "#3ecf80" : isTarget ? "#ff9f1a" : isMissed ? "#d85666" : "#c6e4f5",
      fillOpacity: isFound ? 0.75 : isTarget ? 0.84 : isMissed ? 0.72 : 0.56,
    };
  }

  const isFound = isCodeSolved(entry.code) || isLinkedTerritorySolved(entry.code);
  const isCurrentMissing = app.currentModeCodeSet.has(entry.code) && !isFound;
  const isLinkedMissing = isLinkedTerritoryMissingForCurrentMode(entry.code);
  const isHighlightedMissing = app.highlightMissing && (isCurrentMissing || isLinkedMissing) && !app.revealMissed;
  const isMissed = app.revealMissed && !isFound && app.currentModeCodeSet.has(entry.code);
  return {
    color: isMissed ? "#8a2f39" : isHighlightedMissing ? "#9a5d00" : "#324b5a",
    weight: isFound ? 1.1 : isHighlightedMissing ? 1.8 : 0.8,
    fillColor: isFound ? "#3ecf80" : isMissed ? "#d85666" : isHighlightedMissing ? "#ff9f1a" : "#c6e4f5",
    fillOpacity: isFound ? 0.75 : isMissed ? 0.72 : isHighlightedMissing ? 0.78 : 0.58,
  };
}

function renderMapForMode() {
  if (app.layer) {
    app.layer.remove();
  }

  if (app.currentMode && app.currentMode.kind === "shape") {
    const featureIndex = new Map(app.modeFeatures.map((entry) => [entry.code, entry]));
    app.layer = L.geoJSON(
      {
        type: "FeatureCollection",
        features: app.modeFeatures.map((entry) => entry.feature),
      },
      {
        style: (feature) => {
          const code = readCountryCode(feature.properties);
          return featureStyle(featureIndex.get(code));
        },
        onEachFeature: () => {},
      }
    ).addTo(app.map);

    const preferredShape = MODE_INITIAL_VIEW["shape-mode"];
    app.map.setView(preferredShape.center, preferredShape.zoom);
    rebuildLabels();
    return;
  }

  const carryEntries = app.features.filter(
    (entry) => app.campaignCarryoverCodes.has(entry.code) && !app.currentModeCodeSet.has(entry.code)
  );
  const renderEntries = [...carryEntries, ...app.modeFeatures];
  const renderCodeSet = new Set(renderEntries.map((entry) => entry.code));

  Object.entries(LINKED_TERRITORIES).forEach(([ownerCode, territoryCodes]) => {
    if (!renderCodeSet.has(ownerCode)) {
      return;
    }
    territoryCodes.forEach((territoryCode) => {
      if (renderCodeSet.has(territoryCode)) {
        return;
      }
      const territoryEntry = app.featureByCode.get(territoryCode);
      if (territoryEntry) {
        renderEntries.push(territoryEntry);
        renderCodeSet.add(territoryCode);
      }
    });
  });
  const featureIndex = new Map(renderEntries.map((entry) => [entry.code, entry]));

  app.layer = L.geoJSON(
    {
      type: "FeatureCollection",
      features: renderEntries.map((entry) => entry.feature),
    },
    {
      style: (feature) => {
        const code = readCountryCode(feature.properties);
        return featureStyle(featureIndex.get(code));
      },
      onEachFeature: () => {},
    }
  ).addTo(app.map);

  const preferred = MODE_INITIAL_VIEW[app.currentMode.id];
  if (preferred) {
    app.map.setView(preferred.center, preferred.zoom);
  } else {
    try {
      app.map.fitBounds(app.layer.getBounds(), {
        padding: [20, 20],
        maxZoom: app.currentMode.id === "world" ? 3 : 5,
      });
    } catch {
      app.map.setView([20, 0], 2);
    }
  }

  rebuildLabels();
}

function rebuildLabels() {
  app.labelsLayer.clearLayers();
  if (!app.layer) {
    return;
  }
  if (app.currentMode && app.currentMode.kind === "shape") {
    if (!app.revealMissed || !app.shapeTargetCode) {
      return;
    }
    app.layer.eachLayer((layer) => {
      const code = readCountryCode(layer.feature.properties);
      if (code !== app.shapeTargetCode) {
        return;
      }
      const entry = app.featureByCode.get(code);
      if (!entry) {
        return;
      }
      const center = layer.getBounds().getCenter();
      const marker = L.marker(center, {
        interactive: false,
        icon: L.divIcon({ className: "country-label label-missed", html: displayNameForEntry(entry) }),
      });
      marker._minZoom = 0;
      app.labelsLayer.addLayer(marker);
    });
    refreshLabels();
    return;
  }

  app.layer.eachLayer((layer) => {
    const code = readCountryCode(layer.feature.properties);
    const isFoundCurrent = app.found.has(code);
    const showMissed = app.revealMissed && !isFoundCurrent && app.currentModeCodeSet.has(code);
    if (!isFoundCurrent && !showMissed) {
      return;
    }
    const entry = app.featureByCode.get(code);
    if (!entry) {
      return;
    }
    if (HIDDEN_LABEL_CODES.has(entry.code)) {
      return;
    }
    const name = displayNameForEntry(entry);
    const center = layer.getBounds().getCenter();
    const classes = isFoundCurrent ? "country-label label-found" : "country-label label-missed";
    const marker = L.marker(center, {
      interactive: false,
      icon: L.divIcon({ className: classes, html: name }),
    });
    marker._minZoom = app.currentMode.id === "world" ? 4.2 : 3.2;
    app.labelsLayer.addLayer(marker);
  });

  refreshLabels();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  el.themeBtn.classList.toggle("is-light", !isDark);
  el.themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  localStorage.setItem("culture_theme", isDark ? "dark" : "light");
  updateBaseLayerTheme();
}

function refreshLabels() {
  const z = app.map.getZoom();
  app.labelsLayer.eachLayer((marker) => {
    const icon = marker.getElement();
    if (!icon) {
      return;
    }
    icon.style.display = z >= marker._minZoom ? "block" : "none";
  });
}

function applyMapModeBorder(modeId) {
  const classes = [
    "mode-accent-north-america",
    "mode-accent-south-america",
    "mode-accent-africa",
    "mode-accent-europe",
    "mode-accent-asia",
    "mode-accent-oceania",
    "mode-accent-world",
    "mode-accent-shape-mode",
  ];
  el.mapWrap.classList.remove(...classes);
  el.hudCard.classList.remove(...classes);
  el.guessForm.classList.remove(...classes);

  const accentClass = `mode-accent-${modeId}`;
  el.mapWrap.classList.add(accentClass);
  el.hudCard.classList.add(accentClass);
  el.guessForm.classList.add(accentClass);
}

function refreshLayerStyles() {
  if (!app.layer) {
    return;
  }

  const featureIndex = new Map(app.features.map((entry) => [entry.code, entry]));
  app.layer.setStyle((feature) => {
    const code = readCountryCode(feature.properties);
    return featureStyle(featureIndex.get(code));
  });
}

function rebuildAnswerLookup() {
  app.answerLookup.clear();

  app.modeFeatures.forEach((entry) => {
    const full = normalizeName(entry.name);
    app.answerLookup.set(full, entry.code);

    const compact = canonicalize(entry.name);
    app.answerLookup.set(compact, entry.code);

    const shortName = normalizeName(entry.name.replace(/^the\s+/i, ""));
    app.answerLookup.set(shortName, entry.code);

    const displayLabel = DISPLAY_ABBREVIATIONS[entry.code];
    if (displayLabel) {
      app.answerLookup.set(normalizeName(displayLabel), entry.code);
    }
  });

  Object.entries(KNOWN_ALIASES).forEach(([input, target]) => {
    const normalizedInput = canonicalize(input);
    const normalizedTarget = canonicalize(target);
    const maybeCode = app.answerLookup.get(normalizedTarget);
    if (maybeCode) {
      app.answerLookup.set(normalizedInput, maybeCode);
    }
  });
}

function refreshStats() {
  const totals = getCampaignTotals();
  el.scoreStat.textContent = `${totals.found}/${totals.total}`;
  el.attemptStat.textContent = String(app.attempts);
  el.timerStat.textContent = formatClock(app.elapsedSeconds);
  if (app.currentMode && app.currentMode.kind === "shape") {
    el.skipStatWrap.style.display = "block";
    el.skipStat.textContent = String(app.shapeSkips);
  } else {
    el.skipStatWrap.style.display = "none";
    el.skipStat.textContent = "0";
  }
  if (app.currentMode && app.currentMode.kind === "shape") {
    el.highlightBtn.textContent = "Next Shape";
  } else {
    el.highlightBtn.textContent = app.highlightMissing ? "Hide Missing" : "Show Missing";
  }
}

function stopTimer() {
  if (app.timerHandle) {
    clearInterval(app.timerHandle);
    app.timerHandle = null;
  }
}

function startTimer() {
  stopTimer();
  app.timerHandle = setInterval(() => {
    app.elapsedSeconds += 1;
    refreshStats();
  }, 1000);
}

function endRound(won, reason = "time") {
  stopTimer();
  const totals = getCampaignTotals();
  const total = totals.total;
  const guessed = totals.found;

  setFeedback("");
  if (won) {
    el.resultTitle.textContent = "Perfect Run";
  } else if (reason === "giveup") {
    el.resultTitle.textContent = "Round Ended";
  } else {
    el.resultTitle.textContent = "Time Up";
  }
  const worldUniqueCount = new Set(MODE_COUNTRY_CODES.world).size;
  const uniqueSolvedCount = new Set([...app.campaignCarryoverCodes, ...app.found]).size;
  const isFinalChainWorldClear =
    app.currentMode.id === CONTINENT_SEQUENCE[CONTINENT_SEQUENCE.length - 1] &&
    app.campaignModeHistory.length > 0 &&
    uniqueSolvedCount >= worldUniqueCount;
  const summaryScope = isFinalChainWorldClear ? "the world" : app.currentMode.label;
  el.resultSummary.textContent = `You guessed ${guessed}/${total} countries through ${summaryScope}.`;

  const missing = app.modeFeatures
    .filter((entry) => !app.found.has(entry.code) && !app.campaignCarryoverCodes.has(entry.code))
    .map((entry) => displayNameForEntry(entry))
    .sort((a, b) => a.localeCompare(b));

  app.revealMissed = true;
  app.highlightMissing = false;
  refreshLayerStyles();
  rebuildLabels();

  const nextContinentId = won ? getNextContinentId(app.currentMode.id) : null;
  if (won && app.currentMode && app.currentMode.kind === "shape") {
    app.shapeTargetCode = null;
  }
  if (won && CONTINENT_SEQUENCE.includes(app.currentMode.id)) {
    const progress = loadProgress();
    progress.completedModes[app.currentMode.id] = {
      completedAt: new Date().toISOString(),
      score: `${guessed}/${total}`,
      attempts: app.attempts,
      elapsedSeconds: app.elapsedSeconds,
    };
    progress.lastModeId = app.currentMode.id;
    saveProgress(progress);
  }
  if (won) {
    maybeRecordLeaderboard();
  }
  setPendingNextMode(nextContinentId);

  if (missing.length > 0) {
    el.missingWrap.innerHTML = `<strong>Missing countries:</strong><p class="missing-list">${missing.join(", ")}</p>`;
  } else {
    el.missingWrap.innerHTML = "<p>No misses.</p>";
  }

  if (!el.resultDialog.open) {
    el.resultDialog.showModal();
  }
}

function evaluateGuess(rawInput) {
  const cleaned = canonicalize(rawInput);
  if (!cleaned) {
    return "empty";
  }
  const code = app.answerLookup.get(cleaned);

  if (!code) {
    app.attempts += 1;
    setFeedback("Not in this mode. Keep going.", "bad");
    refreshStats();
    return "wrong";
  }

  if (app.found.has(code)) {
    app.attempts += 1;
    setFeedback("Already solved.", "bad");
    refreshStats();
    return "duplicate";
  }

  if (app.currentMode && app.currentMode.kind === "shape" && code !== app.shapeTargetCode) {
    app.attempts += 1;
    setFeedback("That is valid, but name the highlighted country.", "bad");
    refreshStats();
    return "wrong-target";
  }

  app.found.add(code);
  setFeedback("Correct.", "ok");
  refreshLayerStyles();
  rebuildLabels();
  refreshStats();

  if (app.currentMode && app.currentMode.kind === "shape") {
    pickNextShapeTarget();
    return "correct";
  }

  if (app.found.size === app.modeFeatures.length) {
    endRound(true);
  }
  return "correct";
}

function showGame() {
  el.menuScreen.classList.remove("active");
  el.gameScreen.classList.add("active");
  setTimeout(() => app.map.invalidateSize(), 40);
}

function showMenu() {
  stopTimer();
  if (el.resultDialog.open) {
    el.resultDialog.close();
  }
  setFeedback("");
  app.revealMissed = false;
  app.highlightMissing = false;
  app.shapeTargetCode = null;
  app.shapeSkips = 0;
  app.elapsedSeconds = 0;
  resetCampaignState();
  applyMapModeBorder("world");
  el.hudControls.classList.remove("split-controls");
  el.shapeZoomBtn.style.display = "none";
  el.gameScreen.classList.remove("active");
  el.menuScreen.classList.add("active");
  if (app.homeMap) {
    setTimeout(() => app.homeMap.invalidateSize(), 40);
  }
}

function startMode(modeId, options = {}) {
  const { carryCampaign = false, resetTimer = true } = options;
  const mode = MODES.find((item) => item.id === modeId);
  if (!mode || !app.dataReady) {
    return;
  }
  if (!carryCampaign) {
    resetCampaignState();
  }

  const codeSet = mode.kind === "shape" ? new Set(MODE_COUNTRY_CODES.world) : new Set(MODE_COUNTRY_CODES[mode.id] || []);
  const selected = app.features.filter((entry) => codeSet.has(entry.code));

  app.currentMode = mode;
  app.modeFeatures = selected;
  app.currentModeCodeSet = new Set(selected.map((entry) => entry.code));
  app.found = new Set(selected.filter((entry) => app.campaignCarryoverCodes.has(entry.code)).map((entry) => entry.code));
  app.revealMissed = false;
  app.highlightMissing = false;
  app.shapeTargetCode = null;
  app.shapeSkips = 0;
  app.attempts = 0;
  if (resetTimer) {
    app.elapsedSeconds = 0;
  }
  saveProgress({ lastModeId: mode.id });

  rebuildAnswerLookup();
  renderMapForMode();
  if (mode.kind === "shape") {
    pickNextShapeTarget();
  }
  refreshStats();

  el.modeTitle.textContent = mode.label;
  applyMapModeBorder(mode.id);
  el.highlightBtn.style.display = "inline-block";
  if (mode.kind === "shape") {
    el.hudControls.classList.add("split-controls");
    el.shapeZoomBtn.style.display = "inline-block";
  } else {
    el.hudControls.classList.remove("split-controls");
    el.shapeZoomBtn.style.display = "none";
  }
  el.guessInput.value = "";
  setFeedback("");
  showGame();
  startTimer();
  el.guessInput.focus();
}

async function loadData() {
  setFeedback("Loading country boundaries...");
  const targetWorldCount = new Set(MODE_COUNTRY_CODES.world).size;
  let best = { coverage: -1, features: [], source: "" };
  let lastError = "";

  for (const url of GEOJSON_URLS) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) {
        lastError = `Map data error: ${resp.status}`;
        continue;
      }
      const geojson = await resp.json();
      const parsed = unpackFeatures(geojson);
      const coverage = parsed.filter((entry) => MODE_COUNTRY_CODES.world.includes(entry.code)).length;
      if (coverage > best.coverage) {
        best = { coverage, features: parsed, source: url };
      }
      if (coverage >= targetWorldCount) {
        break;
      }
    } catch (error) {
      lastError = error.message;
    }
  }

  if (best.coverage < 1) {
    throw new Error(lastError || "No map source available");
  }

  app.features = best.features;
  app.featureByCode = new Map(best.features.map((entry) => [entry.code, entry]));
  app.dataReady = true;
  renderHomeMapCountries();
  return {
    coverage: best.coverage,
    target: targetWorldCount,
    source: best.source,
  };
}

function bindEvents() {
  el.guessForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = evaluateGuess(el.guessInput.value);
    if (result === "correct") {
      el.guessInput.value = "";
      return;
    }
    el.guessInput.select();
  });

  el.guessInput.addEventListener("input", () => {
    const cleaned = canonicalize(el.guessInput.value);
    if (!cleaned || !app.currentMode || !app.dataReady || el.resultDialog.open) {
      return;
    }
    const code = app.answerLookup.get(cleaned);
    if (!code || app.found.has(code)) {
      return;
    }
    const result = evaluateGuess(el.guessInput.value);
    if (result === "correct") {
      el.guessInput.value = "";
    }
  });

  el.backBtn.addEventListener("click", showMenu);
  el.giveUpBtn.addEventListener("click", () => {
    if (!app.currentMode || el.resultDialog.open) {
      return;
    }
    endRound(false, "giveup");
  });
  el.highlightBtn.addEventListener("click", () => {
    if (!app.currentMode || el.resultDialog.open) {
      return;
    }
    if (app.currentMode.kind === "shape") {
      app.shapeSkips += 1;
      pickNextShapeTarget(true);
      refreshStats();
      return;
    }
    app.highlightMissing = !app.highlightMissing;
    refreshLayerStyles();
    refreshStats();
  });
  el.shapeZoomBtn.addEventListener("click", () => {
    if (!app.currentMode || el.resultDialog.open || app.currentMode.kind !== "shape") {
      return;
    }
    zoomToShapeTarget();
  });
  el.menuBtn.addEventListener("click", showMenu);
  el.nextContinentBtn.addEventListener("click", advanceToNextContinent);
  el.mapNextContinentBtn.addEventListener("click", advanceToNextContinent);
  el.viewMapBtn.addEventListener("click", () => {
    if (el.resultDialog.open) {
      el.resultDialog.close();
    }
    if (app.pendingNextModeId) {
      el.mapNextContinentBtn.style.display = "inline-block";
    }
    app.map.invalidateSize();
  });

  el.playAgainBtn.addEventListener("click", () => {
    if (!app.currentMode) {
      showMenu();
      return;
    }
    const id = app.currentMode.id;
    el.resultDialog.close();
    startMode(id, { carryCampaign: app.campaignBaseTotal > 0 });
  });

  el.themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
    applyTheme(next);
  });

  if (el.leaderboardModeBtn) {
    el.leaderboardModeBtn.addEventListener("click", () => {
      setLeaderboardMode(app.leaderboardMode === "countries" ? "shape" : "countries");
    });
  }
}

async function boot() {
  const savedTheme = localStorage.getItem("culture_theme") || "dark";
  applyTheme(savedTheme);
  await loadAcceptedWordsConfig();
  buildModeCards();
  runLeaderboardCleanupOnce();
  renderLeaderboard();
  initHomeMap();
  initMap();
  updateBaseLayerTheme();
  bindEvents();

  try {
    const result = await loadData();
    if (result.coverage < result.target) {
      setFeedback(`Map loaded with ${result.coverage}/${result.target} supported countries.`, "bad");
    } else {
      setFeedback("Map loaded. Pick a mode to start.");
    }
  } catch (error) {
    setFeedback(`Could not load map data: ${error.message}`, "bad");
  }
}

boot();
