const STORAGE_KEY = "iol-assistant-state-v3";

const QUESTION_IDS = [
  "capitalDisponible",
  "monedaBase",
  "residenciaFiscal",
  "ingresosMensuales",
  "ahorroMensual",
  "patrimonioTotal",
  "inversionesActuales",
  "horizonteTemporal",
  "toleranciaRiesgo",
  "objetivosFinancieros",
  "restricciones",
  "experienciaPrevias",
];

const QUESTIONS = [
  {
    id: "capitalDisponible",
    title: "¿Cuánto capital disponible tenés para invertir hoy?",
    help: "Tomamos solo el capital realmente asignable sin comprometer tu caja operativa.",
    type: "money",
    placeholder: "Ej.: 25000",
  },
  {
    id: "monedaBase",
    title: "¿Cuál es la moneda base de tu patrimonio?",
    help: "La app trabaja mejor si definís la moneda con la que medís tu patrimonio total.",
    type: "select",
    options: ["ARS", "USD", "Mixta", "Otra"],
  },
  {
    id: "residenciaFiscal",
    title: "¿Sos residente fiscal de la República Argentina?",
    help: "Esta versión está limitada 100% a Argentina. Si la respuesta es no, no se mostrarán recomendaciones.",
    type: "select",
    options: ["Sí", "No"],
  },
  {
    id: "ingresosMensuales",
    title: "¿Cuáles son tus ingresos mensuales netos aproximados?",
    help: "Necesito un valor mensual promedio para dimensionar capacidad de ahorro y resiliencia.",
    type: "money",
    placeholder: "Ej.: 4500",
  },
  {
    id: "ahorroMensual",
    title: "¿Cuánto podés ahorrar o invertir cada mes?",
    help: "Esto define velocidad de construcción de cartera y ritmo de rebalanceo.",
    type: "money",
    placeholder: "Ej.: 1200",
  },
  {
    id: "patrimonioTotal",
    title: "¿Cuál es tu patrimonio total aproximado?",
    help: "Incluí efectivo, inversiones, inmuebles y otros activos relevantes.",
    type: "money",
    placeholder: "Ej.: 180000",
  },
  {
    id: "inversionesActuales",
    title: "¿Qué inversiones tenés hoy?",
    help: "Podés separar por coma. Ejemplos: plazo fijo, CEDEARs, ONs, bonos, caución, FCI, dólar MEP.",
    type: "textarea",
    placeholder: "Describe tu cartera actual",
  },
  {
    id: "horizonteTemporal",
    title: "¿Cuál es tu horizonte temporal principal?",
    help: "Si querés, usá una escala más fina entre corto, mediano y largo plazo.",
    type: "select",
    options: [
      "Corto plazo",
      "Corto-mediano plazo",
      "Mediano plazo",
      "Mediano-largo plazo",
      "Largo plazo",
    ],
  },
  {
    id: "toleranciaRiesgo",
    title: "¿Cómo describirías tu tolerancia al riesgo?",
    help: "Busco lo que soportarías ver caer sin abandonar el plan.",
    type: "select",
    options: ["Bajo", "Bajo-medio", "Medio", "Medio-alto", "Alto"],
  },
  {
    id: "objetivosFinancieros",
    title: "¿Cuál es tu objetivo principal y qué priorizás: renta o crecimiento?",
    help: "Una sola respuesta alcanza si definís objetivo principal, prioridad secundaria y contexto.",
    type: "goal",
    options: ["Preservar capital", "Generar renta", "Crecer capital", "Mixto"],
    placeholder: "Contexto extra, por ejemplo: compra de vivienda, jubilación, ingreso extra, etc.",
  },
  {
    id: "restricciones",
    title: "¿Tenés restricciones personales, sectoriales o de instrumento?",
    help: "Podés elegir varias restricciones o sumar una observación libre.",
    type: "multi",
    options: ["Sin bancos", "Sin energía", "Sin soberanos", "Sin CEDEARs", "Solo pesos", "Solo cobertura en dólares", "Otra"],
  },
  {
    id: "experienciaPrevias",
    title: "¿Tuviste experiencia invirtiendo antes?",
    help: "Sirve para calibrar complejidad, lenguaje y tipo de instrumentos.",
    type: "select",
    options: ["Ninguna", "Básica", "Intermedia", "Avanzada"],
  },
];

const ASSET_UNIVERSE = [
  {
    id: "fci_money_market_ars",
    asset: "FCI Money Market ARS",
    ticker: "MM ARS",
    type: "Fondo común",
    country: "Argentina",
    category: "cash",
    sector: "liquidez",
    quality: 84,
    expectedReturn: 28,
    risk: 12,
    liquidity: 100,
    duration: 1,
    dollarized: false,
    localBias: 16,
    thesis: "Caja operativa y parking de corto plazo con alta disponibilidad dentro de IOL.",
  },
  {
    id: "caucion_lecap",
    asset: "Caución / Lecap corta",
    ticker: "CAU / Sxx",
    type: "Instrumento monetario",
    country: "Argentina",
    category: "cash",
    sector: "liquidez",
    quality: 78,
    expectedReturn: 35,
    risk: 16,
    liquidity: 98,
    duration: 2,
    dollarized: false,
    localBias: 18,
    thesis: "Mejor que caja si el horizonte es corto y la prioridad es no perder tiempo muerto.",
  },
  {
    id: "bono_cer_corto",
    asset: "Bono CER corto",
    ticker: "CER",
    type: "Bono local",
    country: "Argentina",
    category: "bond",
    sector: "inflacion",
    quality: 70,
    expectedReturn: 52,
    risk: 36,
    liquidity: 82,
    duration: 3,
    dollarized: false,
    localBias: 10,
    thesis: "Defensa contra inflación local si el plazo acompaña y la curva remunera el riesgo.",
  },
  {
    id: "bono_dollar_linked",
    asset: "Bono dollar-linked / hard dollar",
    ticker: "DL / HD",
    type: "Bono local",
    country: "Argentina",
    category: "bond",
    sector: "cobertura",
    quality: 68,
    expectedReturn: 54,
    risk: 42,
    liquidity: 78,
    duration: 3,
    dollarized: true,
    localBias: 8,
    thesis: "Cobertura cambiaria o hard-dollar para patrimonios argentinos con horizonte intermedio.",
  },
  {
    id: "on_hard_dollar",
    asset: "Obligación Negociable hard dollar",
    ticker: "ON USD",
    type: "Obligación Negociable",
    country: "Argentina",
    category: "bond",
    sector: "credito",
    quality: 75,
    expectedReturn: 60,
    risk: 48,
    liquidity: 76,
    duration: 4,
    dollarized: true,
    localBias: 12,
    thesis: "Suele ser más defendible que deuda soberana si el emisor es sólido y la estructura ayuda.",
  },
  {
    id: "cedear_calidad",
    asset: "CEDEAR Calidad",
    ticker: "AAPL / MSFT / AMZN",
    type: "CEDEAR",
    country: "Global",
    category: "equity",
    sector: "tech",
    quality: 88,
    expectedReturn: 76,
    risk: 56,
    liquidity: 90,
    duration: 4,
    dollarized: true,
    localBias: 4,
    thesis: "Exposición a calidad global con cobertura indirecta de moneda dura dentro de IOL.",
  },
  {
    id: "cedear_sp500",
    asset: "CEDEAR S&P 500",
    ticker: "VOO / IVV",
    type: "CEDEAR",
    country: "Global",
    category: "equity",
    sector: "diversificado",
    quality: 85,
    expectedReturn: 72,
    risk: 50,
    liquidity: 92,
    duration: 4,
    dollarized: true,
    localBias: 3,
    thesis: "Núcleo global simple para diversificar sin salir del broker local.",
  },
  {
    id: "cedear_nasdaq",
    asset: "CEDEAR Nasdaq 100",
    ticker: "QQQ",
    type: "CEDEAR",
    country: "Global",
    category: "growth",
    sector: "tech",
    quality: 82,
    expectedReturn: 80,
    risk: 68,
    liquidity: 88,
    duration: 5,
    dollarized: true,
    localBias: 2,
    thesis: "Más crecimiento potencial, pero exige tolerancia a valuaciones y tasas altas.",
  },
  {
    id: "acciones_argentinas",
    asset: "Acciones argentinas líderes",
    ticker: "YPF / PAMP / GGAL",
    type: "Acción local",
    country: "Argentina",
    category: "equity",
    sector: "local",
    quality: 64,
    expectedReturn: 84,
    risk: 82,
    liquidity: 70,
    duration: 5,
    dollarized: false,
    localBias: 22,
    thesis: "Solo si el descuento y el horizonte compensan el riesgo país, regulatorio y político.",
  },
  {
    id: "bono_soberano",
    asset: "Bono soberano hard dollar",
    ticker: "GD / AL",
    type: "Bono soberano",
    country: "Argentina",
    category: "sovereign",
    sector: "credito",
    quality: 52,
    expectedReturn: 70,
    risk: 90,
    liquidity: 74,
    duration: 4,
    dollarized: true,
    localBias: 18,
    thesis: "Solo tiene sentido con prima extrema y tolerancia real al riesgo soberano argentino.",
  },
  {
    id: "mep_parking",
    asset: "Dólar MEP / cobertura táctica",
    ticker: "MEP",
    type: "Cobertura",
    country: "Argentina",
    category: "cash",
    sector: "cobertura",
    quality: 90,
    expectedReturn: 18,
    risk: 8,
    liquidity: 100,
    duration: 1,
    dollarized: true,
    localBias: 12,
    thesis: "No es una inversión de rendimiento, es una herramienta de preservación y cobertura.",
  },
];

const MACRO_SNAPSHOT = {
  argentina: {
    inflation: "Inflación todavía sensible a inercia, tipo de cambio y correcciones de precios relativos.",
    fx: "El tipo de cambio sigue siendo el eje de cobertura del patrimonio argentino.",
    reserves: "Las reservas y la acumulación neta siguen siendo variables críticas a monitorear.",
    countryRisk: "El riesgo país define la prima necesaria para bonos y crédito local.",
    fiscal: "La sostenibilidad fiscal condiciona spreads, financiamiento y confianza.",
    monetary: "La política monetaria continúa siendo reactiva y menos estable que en economías desarrolladas.",
    regulation: "La estabilidad regulatoria no debe asumirse; cualquier instrumento local necesita descuento suficiente.",
    politics: "La lectura política sigue siendo material para valuación y flujo de capital.",
  },
  global: {
    cycle: "El ciclo global todavía favorece calidad, liquidez y selectividad sobre beta ciega.",
    rates: "Las tasas internacionales condicionan duration, bonos largos y múltiplos de crecimiento.",
    commodities: "Materias primas y energía siguen influenciadas por geopolítica y transición energética.",
    tech: "La tendencia estructural más potente sigue siendo software, automatización e inteligencia artificial.",
    flows: "Los flujos se mueven hacia activos líquidos, calidad y moneda fuerte en momentos de estrés.",
  },
  unitedStates: {
    inflation: "Desinflación en curso, pero aún importante para precios de bonos y acciones growth.",
    fed: "La FED sigue siendo el ancla de valuación global y de duración.",
    labor: "Mercado laboral todavía razonablemente sano aunque menos recalentado.",
    growth: "Crecimiento moderado con riesgo de desaceleración si el crédito se endurece.",
  },
};

const STATE = loadState();
const SOURCE_CONFIG = loadSourceConfig();
const MARKET_STATE = {
  selectedSeries: "sp500",
  quotes: {},
  series: {},
  news: [],
  sources: {},
  lastUpdated: null,
};

const nodes = {
  themeToggle: document.getElementById("themeToggle"),
  userSelect: document.getElementById("userSelect"),
  newUserBtn: document.getElementById("newUserBtn"),
  newUserName: document.getElementById("newUserName"),
  createUserBtn: document.getElementById("createUserBtn"),
  loadExampleBtn: document.getElementById("loadExampleBtn"),
  saveSnapshotBtn: document.getElementById("saveSnapshotBtn"),
  resetBtn: document.getElementById("resetBtn"),
  analyzeBtn: document.getElementById("analyzeBtn"),
  sendChatBtn: document.getElementById("sendChatBtn"),
  chatInput: document.getElementById("chatInput"),
  chatLog: document.getElementById("chatLog"),
  coverageList: document.getElementById("coverageList"),
  contextGrid: document.getElementById("contextGrid"),
  analysisEmpty: document.getElementById("analysisEmpty"),
  analysisOutput: document.getElementById("analysisOutput"),
  questionCounter: document.getElementById("questionCounter"),
  questionTag: document.getElementById("questionTag"),
  questionTitle: document.getElementById("questionTitle"),
  questionHelp: document.getElementById("questionHelp"),
  questionInput: document.getElementById("questionInput"),
  backBtn: document.getElementById("backBtn"),
  nextBtn: document.getElementById("nextBtn"),
  progressFill: document.getElementById("progressFill"),
  progressText: document.getElementById("progressText"),
  completionLabel: document.getElementById("completionLabel"),
  profileLabel: document.getElementById("profileLabel"),
  capitalLabel: document.getElementById("capitalLabel"),
  historyLabel: document.getElementById("historyLabel"),
  marketLastUpdated: document.getElementById("marketLastUpdated"),
  refreshMarketsBtn: document.getElementById("refreshMarketsBtn"),
  refreshNewsBtn: document.getElementById("refreshNewsBtn"),
  quoteMep: document.getElementById("quoteMep"),
  quoteCcl: document.getElementById("quoteCcl"),
  quoteOficial: document.getElementById("quoteOficial"),
  quoteRisk: document.getElementById("quoteRisk"),
  quoteFed: document.getElementById("quoteFed"),
  quoteUs10y: document.getElementById("quoteUs10y"),
  quoteMepChange: document.getElementById("quoteMepChange"),
  quoteCclChange: document.getElementById("quoteCclChange"),
  quoteOficialChange: document.getElementById("quoteOficialChange"),
  quoteRiskChange: document.getElementById("quoteRiskChange"),
  quoteFedChange: document.getElementById("quoteFedChange"),
  quoteUs10yChange: document.getElementById("quoteUs10yChange"),
  marketChart: document.getElementById("marketChart"),
  chartCaption: document.getElementById("chartCaption"),
  newsFeed: document.getElementById("newsFeed"),
  committeeChat: document.getElementById("committeeChat"),
  committeeAnalyzeBtn: document.getElementById("committeeAnalyzeBtn"),
  committeeHelpBtn: document.getElementById("committeeHelpBtn"),
  committeeAlertBtn: document.getElementById("committeeAlertBtn"),
  saveSourceConfigBtn: document.getElementById("saveSourceConfigBtn"),
  fredApiKeyInput: document.getElementById("fredApiKeyInput"),
  bcraBaseUrlInput: document.getElementById("bcraBaseUrlInput"),
  iolTokenInput: document.getElementById("iolTokenInput"),
  sourceCommentInput: document.getElementById("sourceCommentInput"),
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        theme: prefersDarkTheme() ? "dark" : "light",
        currentUserId: null,
        users: {},
        analysis: null,
      };
    }
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme || (prefersDarkTheme() ? "dark" : "light"),
      currentUserId: parsed.currentUserId || null,
      users: parsed.users || {},
      analysis: parsed.analysis || null,
    };
  } catch {
    return {
      theme: prefersDarkTheme() ? "dark" : "light",
      currentUserId: null,
      users: {},
      analysis: null,
    };
  }
}

function prefersDarkTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
}

function createEmptyUser(name) {
  const id = `user_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
  return {
    id,
    name,
    answers: {},
    chat: [],
    history: [],
    currentQuestionIndex: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function ensureActiveUser() {
  if (STATE.currentUserId && STATE.users[STATE.currentUserId]) {
    return STATE.users[STATE.currentUserId];
  }
  const existing = Object.values(STATE.users)[0];
  if (existing) {
    STATE.currentUserId = existing.id;
    saveState();
    return existing;
  }
  const initialUser = createEmptyUser("Usuario principal");
  STATE.users[initialUser.id] = initialUser;
  STATE.currentUserId = initialUser.id;
  saveState();
  return initialUser;
}

function activeUser() {
  return ensureActiveUser();
}

function currentQuestionIndex() {
  return activeUser().currentQuestionIndex || 0;
}

function setCurrentQuestionIndex(index) {
  activeUser().currentQuestionIndex = index;
  activeUser().updatedAt = new Date().toISOString();
  saveState();
}

function setAnswer(questionId, value, options = {}) {
  const user = activeUser();
  user.answers[questionId] = value;
  user.updatedAt = new Date().toISOString();
  saveState();
  if (options.rerender === true) {
    renderStatic();
  } else {
    renderLivePanels();
  }
}

function getAnswer(questionId) {
  return activeUser().answers[questionId];
}

function moneyFormatter(currency) {
  const selected = currency || "ARS";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: selected,
    maximumFractionDigits: 0,
  });
}

function formatMoney(value) {
  const numeric = Number(value || 0);
  if (!Number.isFinite(numeric) || numeric <= 0) return "Pendiente";
  return moneyFormatter(getAnswer("monedaBase") || "ARS").format(numeric);
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function parseMoney(text) {
  const numeric = Number(String(text).replace(/[^0-9.,-]/g, "").replace(/,/g, "."));
  return Number.isFinite(numeric) ? numeric : null;
}

function buildQuestionIndexMap() {
  return QUESTIONS.reduce((acc, question, index) => {
    acc[question.id] = index;
    return acc;
  }, {});
}

const QUESTION_INDEX = buildQuestionIndexMap();

function isQuestionComplete(question) {
  const value = getAnswer(question.id);
  if (question.type === "goal") {
    return Boolean(value && normalize(value.focus));
  }
  if (question.type === "multi") {
    return Boolean((Array.isArray(value) && value.length) || normalize(getAnswer(`${question.id}Detalle`)));
  }
  if (question.type === "money") {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric > 0;
  }
  return Boolean(value || value === 0);
}

function completedQuestionsCount() {
  return QUESTIONS.filter(isQuestionComplete).length;
}

function profileScore() {
  const horizon = normalize(getAnswer("horizonteTemporal"));
  const risk = normalize(getAnswer("toleranciaRiesgo"));
  const objective = getGoalValue();
  let score = 50;

  const horizonMap = {
    "corto plazo": 5,
    "corto-mediano plazo": 12,
    "mediano plazo": 22,
    "mediano-largo plazo": 34,
    "largo plazo": 44,
  };

  const riskMap = {
    "bajo": -18,
    "bajo-medio": -8,
    "medio": 0,
    "medio-alto": 9,
    "alto": 16,
  };

  score += horizonMap[horizon] || 0;
  score += riskMap[risk] || 0;

  if (objective.focus === "preservar capital") score -= 16;
  if (objective.focus === "generar renta") score -= 4;
  if (objective.focus === "crecer capital") score += 8;
  if (objective.focus === "mixto") score += 2;

  const income = Number(getAnswer("ingresosMensuales") || 0);
  const savings = Number(getAnswer("ahorroMensual") || 0);
  if (income > 0) {
    const ratio = savings / income;
    if (ratio >= 0.25) score += 7;
    else if (ratio >= 0.12) score += 3;
    else score -= 5;
  }

  const capital = Number(getAnswer("capitalDisponible") || 0);
  const patrimonio = Number(getAnswer("patrimonioTotal") || 0);
  if (capital > 0 && patrimonio > 0) {
    const share = capital / patrimonio;
    if (share <= 0.08) score += 4;
    if (share > 0.3) score -= 5;
  }

  if (normalize(getAnswer("experienciaPrevias")).includes("avanz")) score += 6;
  if (normalize(getAnswer("experienciaPrevias")).includes("ninguna")) score -= 4;

  return clamp(score, 0, 100);
}

function profileLabel() {
  const score = profileScore();
  if (score < 35) return "Conservador";
  if (score < 52) return "Defensivo";
  if (score < 68) return "Balanceado";
  if (score < 82) return "Crecimiento";
  return "Agresivo";
}

function getGoalValue() {
  const goal = getAnswer("objetivosFinancieros");
  if (!goal) return { focus: "", detail: "" };
  if (typeof goal === "string") return { focus: goal, detail: "" };
  return {
    focus: goal.focus || "",
    detail: goal.detail || "",
  };
}

function getRestrictions() {
  const restrictions = Array.isArray(getAnswer("restricciones")) ? [...getAnswer("restricciones")] : [];
  const detail = normalize(getAnswer("restriccionesDetalle"));
  if (detail) restrictions.push(detail);
  return restrictions.map(normalize).filter(Boolean);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function addChatMessage(author, text, kind = "note") {
  const user = activeUser();
  user.chat.push({
    author,
    text,
    kind,
    at: new Date().toISOString(),
  });
  user.chat = user.chat.slice(-40);
  user.updatedAt = new Date().toISOString();
  saveState();
  renderChat();
}

function createUserFromInput() {
  const name = normalize(nodes.newUserName.value) ? nodes.newUserName.value.trim() : "Nuevo usuario";
  const user = createEmptyUser(name);
  STATE.users[user.id] = user;
  STATE.currentUserId = user.id;
  STATE.analysis = null;
  nodes.newUserName.value = "";
  saveState();
  renderAll();
  addChatMessage("Sistema", `Se creó el usuario ${name}.`, "system");
}

function switchUser(userId) {
  if (!STATE.users[userId]) return;
  STATE.currentUserId = userId;
  STATE.analysis = STATE.users[userId].analysis || null;
  saveState();
  renderAll();
}

function setTheme(theme) {
  STATE.theme = theme;
  document.body.classList.remove("theme-light", "theme-dark");
  document.body.classList.add(`theme-${theme}`);
  nodes.themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  saveState();
}

function renderUserSelect() {
  const userEntries = Object.values(STATE.users);
  nodes.userSelect.innerHTML = userEntries
    .map((user) => `<option value="${user.id}">${escapeHtml(user.name)}</option>`)
    .join("");
  nodes.userSelect.value = STATE.currentUserId || userEntries[0]?.id || "";
}

function renderCoverageList() {
  nodes.coverageList.innerHTML = QUESTIONS.map((question) => {
    const complete = isQuestionComplete(question);
    return `
      <li class="${complete ? "done" : ""}">
        <div>
          <strong>${escapeHtml(labelForQuestion(question.id))}</strong>
          <span>${complete ? "Recopilado" : "Falta este dato"}</span>
        </div>
      </li>
    `;
  }).join("");
}

function labelForQuestion(id) {
  const map = {
    capitalDisponible: "Capital disponible",
    monedaBase: "Moneda base",
    residenciaFiscal: "Residencia fiscal argentina",
    ingresosMensuales: "Ingresos mensuales",
    ahorroMensual: "Ahorro mensual",
    patrimonioTotal: "Patrimonio total",
    inversionesActuales: "Inversiones actuales",
    horizonteTemporal: "Horizonte temporal",
    toleranciaRiesgo: "Tolerancia al riesgo",
    objetivosFinancieros: "Objetivo principal y prioridad",
    restricciones: "Restricciones",
    experienciaPrevias: "Experiencia previa",
  };
  return map[id] || id;
}

function renderContextGrid() {
  const cards = [
    {
      title: "Argentina: inflación y FX",
      value: MACRO_SNAPSHOT.argentina.inflation,
      note: MACRO_SNAPSHOT.argentina.fx,
    },
    {
      title: "Argentina: riesgo país y regulación",
      value: MACRO_SNAPSHOT.argentina.countryRisk,
      note: `${MACRO_SNAPSHOT.argentina.fiscal} ${MACRO_SNAPSHOT.argentina.regulation}`,
    },
    {
      title: "Global: ciclo y tasas",
      value: MACRO_SNAPSHOT.global.cycle,
      note: `${MACRO_SNAPSHOT.global.rates} ${MACRO_SNAPSHOT.unitedStates.fed}`,
    },
    {
      title: "Global: flujos y tecnología",
      value: MACRO_SNAPSHOT.global.flows,
      note: MACRO_SNAPSHOT.global.tech,
    },
    {
      title: "EE. UU.: inflación y empleo",
      value: MACRO_SNAPSHOT.unitedStates.inflation,
      note: `${MACRO_SNAPSHOT.unitedStates.labor} ${MACRO_SNAPSHOT.unitedStates.growth}`,
    },
  ];

  nodes.contextGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="context-card">
          <strong>${escapeHtml(card.title)}</strong>
          <p>${escapeHtml(card.value)}</p>
          <small>${escapeHtml(card.note)}</small>
        </article>
      `
    )
    .join("");
}

function renderChat() {
  const messages = activeUser().chat;
  if (!messages.length) {
    nodes.chatLog.innerHTML = `
      <div class="chat-item">
        <strong>Memoria vacía</strong>
        <small>Acá van a quedar tus notas, extractos, cambios de capital y comandos.</small>
      </div>
    `;
    return;
  }

  nodes.chatLog.innerHTML = messages
    .slice(-12)
    .reverse()
    .map(
      (message) => `
        <div class="chat-item">
          <strong>${escapeHtml(message.author)}</strong>
          <div>${escapeHtml(message.text)}</div>
          <small>${formatDate(message.at)}</small>
        </div>
      `
    )
    .join("");
}

function renderStatic() {
  const user = activeUser();
  renderLivePanels();
  nodes.questionCounter.textContent = `Pregunta ${currentQuestionIndex() + 1} de ${QUESTIONS.length}`;
  nodes.questionTag.textContent = "Obligatoria";
  const question = QUESTIONS[currentQuestionIndex()];
  nodes.questionTitle.textContent = question.title;
  nodes.questionHelp.textContent = question.help;
  nodes.backBtn.disabled = currentQuestionIndex() === 0;
  nodes.nextBtn.textContent = currentQuestionIndex() === QUESTIONS.length - 1 ? "Analizar" : "Siguiente";
  renderQuestionInput(question);
  renderCoverageList();
  renderContextGrid();
  renderChat();
  renderAnalysisEmpty();
}

function renderLivePanels() {
  const user = activeUser();
  const completion = completedQuestionsCount();
  nodes.completionLabel.textContent = `${completion} de ${QUESTIONS.length}`;
  nodes.progressFill.style.width = `${Math.round((completion / QUESTIONS.length) * 100)}%`;
  nodes.progressText.textContent = `${Math.round((completion / QUESTIONS.length) * 100)}%`;
  nodes.profileLabel.textContent = profileLabel();
  nodes.capitalLabel.textContent = formatMoney(user.answers.capitalDisponible);
  nodes.historyLabel.textContent = `${user.history.length} registros`;
  renderCoverageList();
  renderContextGrid();
  renderChat();
  renderAnalysisEmpty();
}

function renderAnalysisEmpty() {
  if (STATE.analysis) {
    nodes.analysisEmpty.classList.add("hidden");
    return;
  }
  nodes.analysisEmpty.classList.remove("hidden");
  nodes.analysisEmpty.textContent = "Completa la entrevista para generar la cartera, guardar la propuesta y registrar si fue tomada o no.";
}

function renderQuestionInput(question) {
  const user = activeUser();
  const existing = user.answers[question.id];
  nodes.questionInput.innerHTML = "";

  if (question.type === "select") {
    const select = document.createElement("select");
    select.innerHTML = [`<option value="">Seleccioná una opción</option>`, ...question.options.map((option) => `<option value="${escapeAttribute(option)}">${escapeHtml(option)}</option>`)].join("");
    select.value = existing ?? "";
    select.addEventListener("change", () => {
      setAnswer(question.id, select.value);
      if (question.id === "residenciaFiscal" && select.value === "No") {
        addChatMessage("Sistema", "Esta versión está limitada a residentes fiscales argentinos.", "warning");
      }
    });
    nodes.questionInput.appendChild(select);
    return;
  }

  if (question.type === "money") {
    const input = document.createElement("input");
    input.type = "number";
    input.step = "any";
    input.min = "0";
    input.placeholder = question.placeholder;
    input.value = existing ?? "";
    input.addEventListener("input", () => setAnswer(question.id, input.valueAsNumber));
    nodes.questionInput.appendChild(input);
    return;
  }

  if (question.type === "textarea") {
    const textarea = document.createElement("textarea");
    textarea.placeholder = question.placeholder;
    textarea.value = existing ?? "";
    textarea.addEventListener("input", () => setAnswer(question.id, textarea.value));
    nodes.questionInput.appendChild(textarea);
    return;
  }

  if (question.type === "multi") {
    const wrapper = document.createElement("div");
    wrapper.className = "multi-shell";
    const chipGrid = document.createElement("div");
    chipGrid.className = "choice-grid";
    const selected = Array.isArray(existing) ? existing : [];
    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `choice ${selected.includes(option) ? "selected" : ""}`;
      button.textContent = option;
      button.addEventListener("click", () => {
        const next = selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option];
        setAnswer(question.id, next, { rerender: true });
      });
      chipGrid.appendChild(button);
    });
    const detail = document.createElement("textarea");
    detail.placeholder = "Si querés sumar otra restricción, escribila acá";
    detail.value = user.answers[`${question.id}Detalle`] || "";
    detail.addEventListener("input", () => setAnswer(`${question.id}Detalle`, detail.value));
    wrapper.appendChild(chipGrid);
    wrapper.appendChild(detail);
    nodes.questionInput.appendChild(wrapper);
    return;
  }

  if (question.type === "goal") {
    const wrapper = document.createElement("div");
    wrapper.className = "goal-shell";
    const select = document.createElement("select");
    select.innerHTML = [`<option value="">Elegí el foco principal</option>`, ...question.options.map((option) => `<option value="${escapeAttribute(option)}">${escapeHtml(option)}</option>`)].join("");
    select.value = existing?.focus || "";
    select.addEventListener("change", () => {
      const value = getGoalValue();
      setAnswer(question.id, { focus: select.value, detail: value.detail || "" }, { rerender: true });
    });
    const textarea = document.createElement("textarea");
    textarea.placeholder = question.placeholder;
    textarea.value = existing?.detail || "";
    textarea.addEventListener("input", () => {
      const value = getGoalValue();
      setAnswer(question.id, { focus: value.focus || "", detail: textarea.value });
    });
    wrapper.appendChild(select);
    wrapper.appendChild(textarea);
    nodes.questionInput.appendChild(wrapper);
  }
}

function validateCurrentQuestion(question) {
  if (!isQuestionComplete(question)) return false;
  if (question.id === "residenciaFiscal" && normalize(getAnswer(question.id)) !== "sí") return false;
  return true;
}

function nextQuestion() {
  const question = QUESTIONS[currentQuestionIndex()];
  if (!validateCurrentQuestion(question)) {
    addChatMessage("Sistema", `Falta completar: ${labelForQuestion(question.id)}.`, "warning");
    return;
  }

  if (currentQuestionIndex() < QUESTIONS.length - 1) {
    setCurrentQuestionIndex(currentQuestionIndex() + 1);
    renderStatic();
    return;
  }

  buildAnalysis();
}

function previousQuestion() {
  if (currentQuestionIndex() === 0) return;
  setCurrentQuestionIndex(currentQuestionIndex() - 1);
  renderStatic();
}

function applyExampleProfile() {
  const user = activeUser();
  user.answers = {
    capitalDisponible: 50000,
    monedaBase: "ARS",
    residenciaFiscal: "Sí",
    ingresosMensuales: 8500000,
    ahorroMensual: 1800000,
    patrimonioTotal: 42000000,
    inversionesActuales: "Caución, CEDEARs de calidad, algo de dólar MEP y un FCI money market.",
    horizonteTemporal: "Mediano plazo",
    toleranciaRiesgo: "Medio",
    objetivosFinancieros: {
      focus: "Mixto",
      detail: "Preservar poder de compra, sumar renta y mantener cobertura cambiaria.",
    },
    restricciones: ["Sin bancos"],
    experienciaPrevias: "Intermedia",
  };
  user.currentQuestionIndex = QUESTIONS.length - 1;
  user.updatedAt = new Date().toISOString();
  user.chat.push({
    author: "Sistema",
    text: "Se cargó un ejemplo de entrevista completa para probar el scoring y la cartera.",
    kind: "system",
    at: new Date().toISOString(),
  });
  saveState();
  renderAll();
}

function clearCurrentUser() {
  const user = activeUser();
  user.answers = {};
  user.chat.push({
    author: "Sistema",
    text: "Se limpió la entrevista actual.",
    kind: "system",
    at: new Date().toISOString(),
  });
  user.currentQuestionIndex = 0;
  STATE.analysis = null;
  user.analysis = null;
  saveState();
  renderAll();
}

function saveInterviewSnapshot(status = "propuesta") {
  const user = activeUser();
  const snapshot = {
    id: `analysis_${Date.now()}`,
    at: new Date().toISOString(),
    status,
    profile: profileLabel(),
    capitalDisponible: Number(getAnswer("capitalDisponible") || 0),
    portfolio: STATE.analysis?.portfolio || [],
    summary: STATE.analysis?.summary || null,
    accepted: status === "tomada",
    answers: structuredClone(user.answers),
  };
  user.history.unshift(snapshot);
  user.history = user.history.slice(0, 20);
  user.updatedAt = new Date().toISOString();
  user.analysis = snapshot;
  STATE.analysis = snapshot;
  saveState();
  renderAll();
  addChatMessage("Sistema", `Se guardó la entrevista como ${status}.`, "system");
}

function parseChatCommand(text) {
  const normalized = text.trim();
  const lower = normalize(normalized);

  const capitalSet = lower.match(/^capital\s+([0-9.,]+)/i) || lower.match(/^nuevo capital\s+([0-9.,]+)/i);
  if (capitalSet) {
    const amount = parseMoney(capitalSet[1]);
    if (amount !== null) {
      setAnswer("capitalDisponible", amount);
      return `Capital actualizado a ${formatMoney(amount)}.`;
    }
  }

  const capitalAdd = lower.match(/^agregar capital\s+([0-9.,]+)/i) || lower.match(/^sumar capital\s+([0-9.,]+)/i);
  if (capitalAdd) {
    const amount = parseMoney(capitalAdd[1]);
    if (amount !== null) {
      const current = Number(getAnswer("capitalDisponible") || 0);
      const next = current + amount;
      setAnswer("capitalDisponible", next);
      return `Capital incrementado en ${formatMoney(amount)}. Nuevo total: ${formatMoney(next)}.`;
    }
  }

  const horizonMatch = lower.match(/^horizonte\s+(.+)$/i);
  if (horizonMatch) {
    const horizonText = normalized.split(/\s+/).slice(1).join(" ");
    setAnswer("horizonteTemporal", horizonText);
    return `Horizonte actualizado a ${horizonText}.`;
  }

  const riskMatch = lower.match(/^riesgo\s+(.+)$/i);
  if (riskMatch) {
    const riskText = normalized.split(/\s+/).slice(1).join(" ");
    setAnswer("toleranciaRiesgo", riskText);
    return `Tolerancia al riesgo actualizada a ${riskText}.`;
  }

  const goalMatch = lower.match(/^objetivo\s+(.+)$/i);
  if (goalMatch) {
    const goalText = normalized.replace(/^objetivo\s+/i, "");
    const focus = goalText.toLowerCase().includes("renta")
      ? "Generar renta"
      : goalText.toLowerCase().includes("preserv")
        ? "Preservar capital"
        : goalText.toLowerCase().includes("crecer")
          ? "Crecer capital"
          : "Mixto";
    setAnswer("objetivosFinancieros", { focus, detail: goalText });
    return `Objetivo guardado como ${focus}.`;
  }

  return normalized;
}

function sendChatMessage() {
  const raw = nodes.chatInput.value.trim();
  if (!raw) return;
  const systemResponse = parseChatCommand(raw);
  addChatMessage(activeUser().name, raw, "user");
  if (systemResponse && systemResponse !== raw) {
    addChatMessage("Sistema", systemResponse, "system");
  } else {
    addChatMessage("Sistema", "Nota registrada en la memoria local.", "system");
  }
  nodes.chatInput.value = "";
  renderStatic();
}

function buildAnalysis() {
  const residency = normalize(getAnswer("residenciaFiscal"));
  if (residency !== "sí") {
    nodes.analysisEmpty.classList.remove("hidden");
    nodes.analysisEmpty.textContent = "Esta versión está limitada a residentes fiscales argentinos. No se generó cartera.";
    STATE.analysis = null;
    saveState();
    addChatMessage("Sistema", "La entrevista no cumple la condición de residencia argentina.", "warning");
    return;
  }

  const missing = QUESTIONS.filter((question) => !isQuestionComplete(question));
  if (missing.length) {
    addChatMessage("Sistema", `Faltan respuestas obligatorias: ${missing.map((item) => labelForQuestion(item.id)).join(", ")}.`, "warning");
    return;
  }

  const profile = profileLabel();
  const risk = profileScore();
  const macro = evaluateMacro();
  const scoredAssets = scoreAssets();
  const portfolio = buildPortfolio(scoredAssets, profile);
  const riskReport = buildRiskReport(portfolio);
  const scenarios = buildScenarios(profile, portfolio);
  const recommendations = buildRecommendations(portfolio, riskReport);
  const summary = buildSummary(profile, riskReport, portfolio);

  STATE.analysis = {
    at: new Date().toISOString(),
    profile,
    risk,
    macro,
    portfolio,
    riskReport,
    scenarios,
    recommendations,
    summary,
  };

  activeUser().analysis = STATE.analysis;
  saveState();
  renderAnalysis();
  renderStatic();
  addChatMessage("Sistema", `Se generó una cartera con perfil ${profile} y riesgo ${riskReport.totalRisk}/100.`, "system");
}

function evaluateMacro() {
  return {
    argentina: MACRO_SNAPSHOT.argentina,
    global: MACRO_SNAPSHOT.global,
    unitedStates: MACRO_SNAPSHOT.unitedStates,
  };
}

function scoreAssets() {
  const horizon = normalize(getAnswer("horizonteTemporal"));
  const risk = normalize(getAnswer("toleranciaRiesgo"));
  const goal = getGoalValue();
  const restrictions = getRestrictions();
  const residency = normalize(getAnswer("residenciaFiscal"));
  const profile = profileLabel();

  return ASSET_UNIVERSE.map((asset) => {
    let score = asset.quality * 0.36 + asset.expectedReturn * 0.26 + asset.liquidity * 0.14 - asset.risk * 0.15 + asset.localBias * 0.09;
    const notes = [];

    if (profile === "Conservador" || profile === "Defensivo") {
      if (asset.category === "cash" || asset.category === "bond") score += 14;
      if (asset.category === "equity" || asset.category === "growth") score -= 10;
    }

    if (profile === "Crecimiento" || profile === "Agresivo") {
      if (asset.category === "equity" || asset.category === "growth") score += 12;
      if (asset.category === "cash") score -= 8;
    }

    if (horizon.includes("corto")) {
      if (asset.duration <= 2) score += 16;
      if (asset.duration >= 4) score -= 12;
    } else if (horizon.includes("mediano")) {
      if (asset.duration >= 2 && asset.duration <= 4) score += 10;
    } else if (horizon.includes("largo")) {
      if (asset.category === "equity" || asset.category === "growth") score += 16;
      if (asset.category === "cash") score -= 6;
    }

    const riskScore = riskToIndex(risk);
    if (riskScore <= 1) {
      if (asset.risk <= 25) score += 12;
      if (asset.risk >= 60) score -= 15;
    } else if (riskScore === 2) {
      if (asset.risk <= 45) score += 10;
      if (asset.risk >= 75) score -= 12;
    } else {
      if (asset.risk >= 50) score += 10;
    }

    if (goal.focus === "Preservar capital") {
      if (asset.category === "cash" || asset.category === "bond") score += 14;
      if (asset.category === "equity" || asset.category === "growth") score -= 12;
    }
    if (goal.focus === "Generar renta") {
      if (asset.category === "bond") score += 16;
      if (asset.id === "fci_money_market_ars" || asset.id === "caucion_lecap") score += 10;
      if (asset.category === "growth") score -= 10;
    }
    if (goal.focus === "Crecer capital") {
      if (asset.category === "equity" || asset.category === "growth") score += 18;
      if (asset.category === "cash") score -= 8;
    }
    if (goal.focus === "Mixto") {
      if (asset.category === "cash") score += 6;
      if (asset.category === "bond") score += 10;
      if (asset.category === "equity" || asset.category === "growth") score += 6;
    }

    if (residency === "sí" && asset.country === "Argentina") score += 5;
    if (residency === "sí" && asset.dollarized) score += 4;

    applyRestrictionPenalty(asset, restrictions).forEach((note) => {
      score += note.delta;
      if (note.message) notes.push(note.message);
    });

    if (asset.id === "bono_soberano" && riskScore <= 2) score -= 20;
    if (asset.id === "acciones_argentinas" && (profile === "Conservador" || profile === "Defensivo")) score -= 18;
    if (asset.id === "cedear_nasdaq" && riskScore <= 1) score -= 10;

    if (notes.length === 0) notes.push(asset.thesis);

    const normalizedScore = clamp(Math.round(score), 0, 100);

    return {
      ...asset,
      score: normalizedScore,
      conviction: scoreToConviction(normalizedScore),
      riskLabel: riskLabel(asset.risk),
      thesisNote: notes[0],
    };
  })
    .filter((asset) => asset.score > 0)
    .sort((a, b) => b.score - a.score);
}

function applyRestrictionPenalty(asset, restrictions) {
  const penalties = [];
  const has = (word) => restrictions.some((item) => item.includes(word));

  if (has("sin bancos") && asset.sector === "credito" && asset.id !== "bono_dollar_linked") {
    penalties.push({ delta: -24, message: "Penalizado por restricción sectorial bancaria/credito." });
  }
  if (has("sin energía") && normalize(asset.asset).includes("energia")) {
    penalties.push({ delta: -30, message: "Penalizado por restricción energética." });
  }
  if (has("sin soberanos") && asset.category === "sovereign") {
    penalties.push({ delta: -100, message: "Excluido por restricción contra soberanos." });
  }
  if (has("sin cedears") && asset.type === "CEDEAR") {
    penalties.push({ delta: -100, message: "Excluido por restricción contra CEDEARs." });
  }
  if (has("solo pesos") && asset.dollarized) {
    penalties.push({ delta: -60, message: "Descontado por preferencia contra cobertura en dólares." });
  }
  if (has("solo cobertura en dólares") && !asset.dollarized) {
    penalties.push({ delta: -30, message: "Descontado por no aportar cobertura en dólares." });
  }

  return penalties;
}

function riskToIndex(value) {
  const map = {
    "bajo": 0,
    "bajo-medio": 1,
    "medio": 2,
    "medio-alto": 3,
    "alto": 4,
  };
  return map[normalize(value)] ?? 2;
}

function riskLabel(value) {
  if (value <= 20) return "Bajo";
  if (value <= 40) return "Medio";
  if (value <= 65) return "Alto";
  return "Muy alto";
}

function scoreToConviction(score) {
  if (score >= 76) return "Alta";
  if (score >= 56) return "Media";
  return "Baja";
}

function buildPortfolio(scoredAssets, profile) {
  const slots = profile === "Conservador" || profile === "Defensivo" ? 5 : 6;
  const selected = scoredAssets.slice(0, slots);
  const total = selected.reduce((sum, item) => sum + item.score, 0) || 1;
  const capital = Number(getAnswer("capitalDisponible") || 0);

  let remainder = 100;
  const portfolio = selected.map((item, index) => {
    let weight = Math.max(1, Math.round((item.score / total) * 100));
    if (index === selected.length - 1) weight = remainder;
    remainder -= weight;
    const amount = Math.round((capital * weight) / 100);
    return {
      ...item,
      weight,
      amount,
    };
  });

  if (portfolio.every((item) => item.category !== "cash") && profile !== "Agresivo") {
    const cashCandidate = scoredAssets.find((item) => item.category === "cash");
    if (cashCandidate) {
      const cashWeight = profile === "Conservador" ? 20 : 12;
      portfolio.push({
        ...cashCandidate,
        weight: cashWeight,
        amount: Math.round((capital * cashWeight) / 100),
      });
    }
  }

  return normalizePortfolio(portfolio, capital);
}

function normalizePortfolio(portfolio, capital) {
  const total = portfolio.reduce((sum, item) => sum + item.weight, 0) || 1;
  return portfolio
    .map((item, index) => {
      const weight = index === portfolio.length - 1 ? 100 - portfolio.slice(0, -1).reduce((sum, row) => sum + row.weight, 0) : Math.round((item.weight / total) * 100);
      return {
        ...item,
        weight,
        amount: Math.round((capital * weight) / 100),
      };
    })
    .filter((item) => item.weight > 0)
    .sort((a, b) => b.weight - a.weight);
}

function buildRiskReport(portfolio) {
  const totalRisk = Math.round(portfolio.reduce((sum, item) => sum + item.risk * item.weight, 0) / 100);
  const localExposure = portfolio.filter((item) => item.country === "Argentina").reduce((sum, item) => sum + item.weight, 0);
  const globalExposure = portfolio.filter((item) => item.country === "Global").reduce((sum, item) => sum + item.weight, 0);
  const dollarizedExposure = portfolio.filter((item) => item.dollarized).reduce((sum, item) => sum + item.weight, 0);
  const cashExposure = portfolio.filter((item) => item.category === "cash").reduce((sum, item) => sum + item.weight, 0);
  const equityExposure = portfolio.filter((item) => item.category === "equity" || item.category === "growth").reduce((sum, item) => sum + item.weight, 0);
  const sovereignExposure = portfolio.filter((item) => item.category === "sovereign").reduce((sum, item) => sum + item.weight, 0);

  const warnings = [];
  if (localExposure > 45) warnings.push("Exposición local alta; chequear si el riesgo país está bien remunerado.");
  if (dollarizedExposure < 35) warnings.push("Cobertura en dólares baja para un contexto argentino.");
  if (cashExposure < 8 && normalize(getAnswer("horizonteTemporal")).includes("corto")) warnings.push("Liquidez insuficiente para horizonte corto.");
  if (equityExposure > 70 && riskToIndex(getAnswer("toleranciaRiesgo")) <= 1) warnings.push("Demasiada beta para tu tolerancia declarada.");
  if (sovereignExposure > 15) warnings.push("Soberanos argentinos demasiado pesados para una tesis defensiva.");

  return {
    totalRisk,
    localExposure,
    globalExposure,
    dollarizedExposure,
    cashExposure,
    equityExposure,
    sovereignExposure,
    warning: warnings[0] || "Sin vulnerabilidades severas. Revisar de todos modos la concentración y el contexto diario.",
  };
}

function buildScenarios(profile, portfolio) {
  const dollarized = portfolio.filter((item) => item.dollarized).reduce((sum, item) => sum + item.weight, 0);
  const local = portfolio.filter((item) => item.country === "Argentina").reduce((sum, item) => sum + item.weight, 0);

  return {
    pessimistic: {
      probability: profile === "Conservador" || profile === "Defensivo" ? "25%" : "30%",
      impact: "Sube la volatilidad local, mejora poco la macro y se castigan los activos más apalancados a beta argentina.",
      actions: `Subir liquidez, reducir duración y bajar exposición local si el peso argentino supera ${Math.min(local, 30)}%.`,
    },
    base: {
      probability: "50%",
      impact: "Se mantiene un contexto de trade-offs: cobertura cambiaria, inflación doméstica y tasas todavía relevantes.",
      actions: "Mantener diversificación, rebalancear ganadores y sostener un núcleo dolarizado sin sobrecargar soberanos.",
    },
    optimistic: {
      probability: profile === "Agresivo" ? "35%" : "25%",
      impact: "La compresión de spreads y la estabilidad macro mejoran el precio de activos de calidad y CEDEARs.",
      actions: `Aprovechar para capturar crecimiento, especialmente donde la exposición dolarizada ya ronda ${dollarized}%.`,
    },
  };
}

function buildRecommendations(portfolio, riskReport) {
  const buy = portfolio.slice(0, 3);
  const avoid = portfolio.filter((item) => item.conviction === "Baja" || item.risk >= 80).slice(0, 3);
  const hold = portfolio.slice(1, 4);
  const watch = [
    "Inflación argentina y brecha cambiaria",
    "Riesgo país y señales regulatorias locales",
    "Tasas de la FED y apetito global por duration",
  ];

  return {
    buy,
    avoid,
    hold,
    watch,
    issue: riskReport.warning,
  };
}

function buildSummary(profile, riskReport, portfolio) {
  const goal = getGoalValue();
  const horizon = getAnswer("horizonteTemporal") || "Pendiente";
  const risk = getAnswer("toleranciaRiesgo") || "Pendiente";
  const capital = formatMoney(getAnswer("capitalDisponible"));
  const objectiveText = [goal.focus, goal.detail].filter(Boolean).join(" — ") || "Pendiente";

  return {
    profile,
    capital,
    horizon,
    risk,
    objectiveText,
    portfolioCount: portfolio.length,
    riskReport,
  };
}

function renderAnalysis() {
  if (!STATE.analysis) {
    nodes.analysisOutput.innerHTML = "";
    nodes.analysisOutput.classList.add("hidden");
    nodes.analysisEmpty.classList.remove("hidden");
    return;
  }

  const { summary, portfolio, riskReport, scenarios, recommendations } = STATE.analysis;
  nodes.analysisEmpty.classList.add("hidden");
  nodes.analysisOutput.classList.remove("hidden");
  nodes.analysisOutput.innerHTML = `
    <section class="card-grid">
      <article class="summary-card">
        <h3>Resumen del perfil</h3>
        <div class="summary-stack">
          <p>Perfil: <strong>${escapeHtml(summary.profile)}</strong></p>
          <p>Capital disponible: <strong>${escapeHtml(summary.capital)}</strong></p>
          <p>Horizonte: <strong>${escapeHtml(summary.horizon)}</strong></p>
          <p>Tolerancia: <strong>${escapeHtml(summary.risk)}</strong></p>
          <p>Objetivo: <strong>${escapeHtml(summary.objectiveText)}</strong></p>
        </div>
        <div class="tag-row">
          <span class="tag high">Argentina only</span>
          <span class="tag medium">IOL universe</span>
          <span class="tag low">Score ${riskReport.totalRisk}/100</span>
        </div>
      </article>

      <article class="trace-card">
        <h3>Trazabilidad</h3>
        <p>
          La cartera se construye con reglas que priorizan horizonte, tolerancia, objetivo y
          restricciones. Si la residencia no es argentina, la recomendación se bloquea.
        </p>
        <div class="meta-list">
          <div class="meta-pill">Exposición local: ${riskReport.localExposure}%</div>
          <div class="meta-pill">Exposición global: ${riskReport.globalExposure}%</div>
          <div class="meta-pill">Cobertura dolarizada: ${riskReport.dollarizedExposure}%</div>
          <div class="meta-pill">Riesgo oculto: ${escapeHtml(riskReport.warning)}</div>
        </div>
      </article>
    </section>

    <section class="table-card">
      <h3>Cartera propuesta</h3>
      <div class="table-wrap">
        ${renderPortfolioTable(portfolio)}
      </div>
    </section>

    <section class="card-grid">
      ${renderScenarioCard("Escenario pesimista", scenarios.pessimistic)}
      ${renderScenarioCard("Escenario base", scenarios.base)}
    </section>

    <section class="card-grid">
      ${renderScenarioCard("Escenario optimista", scenarios.optimistic)}
      ${renderRecommendationsCard(recommendations)}
    </section>

    <section class="table-card">
      <h3>Memoria del usuario</h3>
      ${renderHistoryTable(activeUser().history)}
    </section>
  `;

  attachAnalysisEvents();
}

function renderPortfolioTable(portfolio) {
  if (!portfolio.length) {
    return `<p>No hay cartera para mostrar.</p>`;
  }

  const rows = portfolio
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.asset)}</td>
          <td>${escapeHtml(item.ticker)}</td>
          <td>${escapeHtml(item.type)}</td>
          <td>${escapeHtml(item.country)}</td>
          <td>${item.weight}%</td>
          <td>${moneyFormatter(getAnswer("monedaBase") || "ARS").format(item.amount)}</td>
          <td>${escapeHtml(item.riskLabel)}</td>
          <td class="conviction ${normalize(item.conviction)}">${escapeHtml(item.conviction)}</td>
          <td>${escapeHtml(item.thesisNote)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <table class="results-table">
      <thead>
        <tr>
          <th>Activo</th>
          <th>Ticker</th>
          <th>Tipo</th>
          <th>País</th>
          <th>% Cartera</th>
          <th>Monto</th>
          <th>Riesgo</th>
          <th>Convicción</th>
          <th>Tesis de inversión</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderScenarioCard(title, scenario) {
  return `
    <article class="scenario-card">
      <h3>${escapeHtml(title)}</h3>
      <p><strong>Probabilidad:</strong> ${escapeHtml(scenario.probability)}</p>
      <p><strong>Impacto:</strong> ${escapeHtml(scenario.impact)}</p>
      <p><strong>Acciones recomendadas:</strong> ${escapeHtml(scenario.actions)}</p>
    </article>
  `;
}

function renderRecommendationsCard(recommendations) {
  return `
    <article class="reco-card">
      <h3>Recomendaciones ejecutivas</h3>
      <p><strong>Qué comprar hoy:</strong> ${recommendations.buy.map((item) => item.ticker).join(", ") || "Nada"}</p>
      <p><strong>Qué evitar hoy:</strong> ${recommendations.avoid.map((item) => item.ticker).join(", ") || "Nada específico"}</p>
      <p><strong>Qué mantener hoy:</strong> ${recommendations.hold.map((item) => item.ticker).join(", ") || "Caja"}</p>
      <p><strong>Qué vigilar durante los próximos 30 días:</strong> ${recommendations.watch.join("; ")}</p>
      <p><strong>Vulnerabilidad principal:</strong> ${escapeHtml(recommendations.issue)}</p>
      <div class="modal-row" style="margin-top: 14px;">
        <button class="primary" data-decision-status="propuesta" type="button">Guardar como propuesta</button>
        <button class="secondary" data-decision-status="tomada" type="button">Marcar como tomada</button>
      </div>
    </article>
  `;
}

function renderHistoryTable(history) {
  if (!history.length) {
    return `<p>No hay decisiones guardadas todavía.</p>`;
  }

  const rows = history
    .slice(0, 8)
    .map(
      (record) => `
        <tr>
          <td>${formatDate(record.at)}</td>
          <td>${escapeHtml(record.status)}</td>
          <td>${escapeHtml(record.profile)}</td>
          <td>${moneyFormatter(getAnswer("monedaBase") || "ARS").format(record.capitalDisponible || 0)}</td>
          <td>${record.portfolio?.map((item) => item.ticker).join(", ") || "Sin cartera"}</td>
          <td>${record.accepted ? "Sí" : "No"}</td>
        </tr>
      `
    )
    .join("");

  return `
    <table class="results-table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Estado</th>
          <th>Perfil</th>
          <th>Capital</th>
          <th>Cartera</th>
          <th>Tomada</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function loadSourceConfig() {
  return {
    fredApiKey: localStorage.getItem("fredApiKey") || "",
    bcraBaseUrl: localStorage.getItem("bcraBaseUrl") || "",
    iolToken: localStorage.getItem("iolToken") || "",
    comment: localStorage.getItem("sourceComment") || "",
  };
}

function saveSourceConfig(config) {
  SOURCE_CONFIG.fredApiKey = config.fredApiKey;
  SOURCE_CONFIG.bcraBaseUrl = config.bcraBaseUrl;
  SOURCE_CONFIG.iolToken = config.iolToken;
  SOURCE_CONFIG.comment = config.comment;
  localStorage.setItem("fredApiKey", SOURCE_CONFIG.fredApiKey);
  localStorage.setItem("bcraBaseUrl", SOURCE_CONFIG.bcraBaseUrl);
  localStorage.setItem("iolToken", SOURCE_CONFIG.iolToken);
  localStorage.setItem("sourceComment", SOURCE_CONFIG.comment);
}

function renderSourceInputs() {
  if (nodes.fredApiKeyInput) nodes.fredApiKeyInput.value = SOURCE_CONFIG.fredApiKey;
  if (nodes.bcraBaseUrlInput) nodes.bcraBaseUrlInput.value = SOURCE_CONFIG.bcraBaseUrl;
  if (nodes.iolTokenInput) nodes.iolTokenInput.value = SOURCE_CONFIG.iolToken;
  if (nodes.sourceCommentInput) nodes.sourceCommentInput.value = SOURCE_CONFIG.comment;
}

function renderCommitteePanel() {
  if (!nodes.committeeChat) {
    return;
  }

  const analysis = STATE.analysis;
  const marketTone = MARKET_STATE.quotes.mep?.raw && MARKET_STATE.quotes.oficial?.raw
    ? MARKET_STATE.quotes.mep.raw > MARKET_STATE.quotes.oficial.raw * 1.2
      ? "Brecha cambiaria todavía exigente."
      : "Brecha más ordenada para asumir riesgo local."
    : "Esperando cotizaciones para cerrar la lectura de mercado.";

  const summary = analysis
    ? `<strong>${escapeHtml(analysis.profile)}</strong><small>${escapeHtml(analysis.summary.objectiveText)} · ${escapeHtml(analysis.riskReport.warning)}</small>`
    : `<strong>Comité listo</strong><small>Completa la entrevista para que el comité emita un dictamen.</small>`;

  nodes.committeeChat.innerHTML = `
    <article class="chat-item system">
      <strong>Lectura del comité</strong>
      <p>${marketTone}</p>
    </article>
    <article class="chat-item system">
      ${summary}
    </article>
    <article class="chat-item system">
      <strong>Fuentes activas</strong>
      <p>${Object.entries(MARKET_STATE.sources)
        .filter(([, value]) => value)
        .map(([key, value]) => `${escapeHtml(key)}: ${escapeHtml(value)}`)
        .join(" · ") || "Aún no se ejecutó la carga de datos."}</p>
    </article>
  `;
}

function renderMarketDashboard() {
  if (nodes.marketLastUpdated) {
    nodes.marketLastUpdated.textContent = MARKET_STATE.lastUpdated ? `Actualizado ${formatDate(MARKET_STATE.lastUpdated)}` : "Sin actualizar";
  }

  const quotes = [
    [nodes.quoteMep, nodes.quoteMepChange, MARKET_STATE.quotes.mep],
    [nodes.quoteCcl, nodes.quoteCclChange, MARKET_STATE.quotes.ccl],
    [nodes.quoteOficial, nodes.quoteOficialChange, MARKET_STATE.quotes.oficial],
    [nodes.quoteRisk, nodes.quoteRiskChange, MARKET_STATE.quotes.risk],
    [nodes.quoteFed, nodes.quoteFedChange, MARKET_STATE.quotes.fed],
    [nodes.quoteUs10y, nodes.quoteUs10yChange, MARKET_STATE.quotes.us10y],
  ];

  quotes.forEach(([valueNode, changeNode, quote]) => {
    if (!valueNode || !changeNode) {
      return;
    }
    if (!quote) {
      valueNode.textContent = "--";
      changeNode.textContent = "Dato no disponible";
      return;
    }
    valueNode.textContent = quote.displayValue;
    changeNode.textContent = quote.note;
  });

  drawMarketChart();
  renderCommitteePanel();
}

function drawMarketChart() {
  if (!nodes.marketChart) {
    return;
  }

  const context = nodes.marketChart.getContext("2d");
  const width = nodes.marketChart.width;
  const height = nodes.marketChart.height;
  context.clearRect(0, 0, width, height);

  const series = MARKET_STATE.series[MARKET_STATE.selectedSeries] || [];
  const values = series.map((point) => point.close).filter((value) => Number.isFinite(value));
  const caption = {
    sp500: "S&P 500, cierre ajustado de la última ventana disponible",
    merval: "Merval proxy vía Yahoo Finance",
    mep: "USD/ARS como proxy de tipo de cambio y dolarización",
  }[MARKET_STATE.selectedSeries] || "Serie semanal";

  if (nodes.chartCaption) {
    nodes.chartCaption.textContent = caption;
  }

  if (!values.length) {
    context.fillStyle = getComputedStyle(document.body).getPropertyValue("--muted");
    context.font = "600 18px Inter, system-ui, sans-serif";
    context.fillText("Sin datos de serie todavía", 28, height / 2);
    return;
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const padding = 28;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  context.lineWidth = 3;
  context.strokeStyle = "rgba(31, 111, 235, 0.9)";
  context.beginPath();
  values.forEach((value, index) => {
    const x = padding + (chartWidth * index) / Math.max(values.length - 1, 1);
    const y = padding + chartHeight - ((value - min) / range) * chartHeight;
    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  });
  context.stroke();

  context.fillStyle = "rgba(31, 111, 235, 0.12)";
  context.lineTo(width - padding, height - padding);
  context.lineTo(padding, height - padding);
  context.closePath();
  context.fill();

  context.fillStyle = getComputedStyle(document.body).getPropertyValue("--muted");
  context.font = "600 13px Inter, system-ui, sans-serif";
  context.fillText(`Min ${min.toFixed(2)}`, 30, 28);
  context.fillText(`Max ${max.toFixed(2)}`, 120, 28);
}

function asCurrency(value) {
  return moneyFormatter("ARS").format(value);
}

function formatRate(value) {
  return `${Number(value).toFixed(2)}%`;
}

async function fetchJson(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  } catch (error) {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
    const proxyResponse = await fetch(proxyUrl, options);
    if (!proxyResponse.ok) {
      throw error;
    }
    const proxyPayload = await proxyResponse.json();
    return JSON.parse(proxyPayload.contents);
  }
}

async function loadDolarQuotes() {
  const endpoints = {
    mep: "https://dolarapi.com/v1/dolares/bolsa",
    ccl: "https://dolarapi.com/v1/dolares/contadoconliqui",
    oficial: "https://dolarapi.com/v1/dolares/oficial",
  };

  const entries = await Promise.allSettled(
    Object.entries(endpoints).map(async ([key, url]) => {
      const data = await fetchJson(url);
      const raw = Number(data.venta ?? data.compra ?? data.promedio ?? data.valor);
      return [key, {
        raw,
        displayValue: asCurrency(raw),
        note: data.variacion ? `${data.nombre || key.toUpperCase()} · ${Number(data.variacion).toFixed(2)}% diaria` : data.nombre || key.toUpperCase(),
      }];
    })
  );

  return Object.fromEntries(entries.filter((entry) => entry.status === "fulfilled").map((entry) => entry.value));
}

async function loadFredSeries(seriesId) {
  if (!SOURCE_CONFIG.fredApiKey) {
    return null;
  }

  const url = new URL("https://api.stlouisfed.org/fred/series/observations");
  url.searchParams.set("series_id", seriesId);
  url.searchParams.set("api_key", SOURCE_CONFIG.fredApiKey);
  url.searchParams.set("file_type", "json");
  const payload = await fetchJson(url.toString());
  const observations = payload.observations || [];
  const values = observations.map((item) => Number(item.value)).filter((value) => Number.isFinite(value));
  if (!values.length) {
    return null;
  }
  const current = values.at(-1);
  const previous = values.at(-2) || current;
  return {
    raw: current,
    displayValue: formatRate(current),
    note: `${seriesId} · ${previous === current ? "sin delta" : `${(current - previous).toFixed(2)} puntos`}`,
  };
}

async function loadFredSnapshot() {
  const [fed, cpi, us10y] = await Promise.allSettled([
    loadFredSeries("FEDFUNDS"),
    loadFredSeries("CPIAUCSL"),
    loadFredSeries("DGS10"),
  ]);

  return {
    fed: fed.status === "fulfilled" ? fed.value : null,
    cpi: cpi.status === "fulfilled" ? cpi.value : null,
    us10y: us10y.status === "fulfilled" ? us10y.value : null,
  };
}

async function loadYahooSeries(symbol, range = "1mo", interval = "1d") {
  const url = new URL(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`);
  url.searchParams.set("range", range);
  url.searchParams.set("interval", interval);
  const payload = await fetchJson(url.toString());
  const result = payload.chart?.result?.[0];
  if (!result) {
    return [];
  }
  const timestamps = result.timestamp || [];
  const closes = result.indicators?.quote?.[0]?.close || [];
  return timestamps.map((timestamp, index) => ({
    at: timestamp * 1000,
    close: Number(closes[index]),
  })).filter((point) => Number.isFinite(point.close));
}

async function loadNewsFeed() {
  const feeds = [
    "https://www.ambito.com/rss/pages/economia.xml",
    "https://www.cronista.com/feed/",
  ];

  for (const feed of feeds) {
    try {
      const url = new URL("https://api.rss2json.com/v1/api.json");
      url.searchParams.set("rss_url", feed);
      const payload = await fetchJson(url.toString());
      const items = (payload.items || []).slice(0, 5).map((item) => ({
        title: item.title,
        link: item.link,
        description: item.description?.replace(/<[^>]+>/g, "").slice(0, 140),
      }));
      if (items.length) {
        return items;
      }
    } catch {
      // Try next feed.
    }
  }

  return [
    { title: "Sin feed disponible", link: "#", description: "Las fuentes RSS no respondieron. El panel queda listo para reintentar." },
  ];
}

async function loadIolSnapshot() {
  if (!SOURCE_CONFIG.iolToken) {
    return null;
  }

  const baseUrl = "https://api.invertironline.com/api/v2";
  const headers = { Authorization: `Bearer ${SOURCE_CONFIG.iolToken}` };
  const [account, portfolio] = await Promise.allSettled([
    fetchJson(`${baseUrl}/estadocuenta`, { headers }),
    fetchJson(`${baseUrl}/portafolio/argentina`, { headers }),
  ]);

  return {
    account: account.status === "fulfilled" ? account.value : null,
    portfolio: portfolio.status === "fulfilled" ? portfolio.value : null,
  };
}

async function loadBcraSnapshot() {
  if (!SOURCE_CONFIG.bcraBaseUrl) {
    return null;
  }

  try {
    const url = new URL(SOURCE_CONFIG.bcraBaseUrl);
    url.pathname = `${url.pathname.replace(/\/$/, "")}/status`;
    await fetchJson(url.toString());
    return { displayValue: "Disponible", note: "Base BCRA conectada" };
  } catch {
    return { displayValue: "Pendiente", note: "Configurar rutas de series BCRA" };
  }
}

async function refreshMarketDashboard() {
  if (nodes.marketLastUpdated) {
    nodes.marketLastUpdated.textContent = "Actualizando mercado...";
  }

  const [dolarQuotes, fredSnapshot, sp500Series, mervalSeries, mepSeries, newsFeed, bcraSnapshot, iolSnapshot] = await Promise.allSettled([
    loadDolarQuotes(),
    loadFredSnapshot(),
    loadYahooSeries("^GSPC", "1mo", "1d"),
    loadYahooSeries("^MERV", "1mo", "1d"),
    loadYahooSeries("ARS=X", "1mo", "1d"),
    loadNewsFeed(),
    loadBcraSnapshot(),
    loadIolSnapshot(),
  ]);

  MARKET_STATE.quotes = {
    ...(dolarQuotes.status === "fulfilled" ? dolarQuotes.value : {}),
    fed: fredSnapshot.status === "fulfilled" ? fredSnapshot.value.fed : null,
    cpi: fredSnapshot.status === "fulfilled" ? fredSnapshot.value.cpi : null,
    us10y: fredSnapshot.status === "fulfilled" ? fredSnapshot.value.us10y : null,
    risk: bcraSnapshot.status === "fulfilled" ? bcraSnapshot.value : null,
  };
  MARKET_STATE.series = {
    sp500: sp500Series.status === "fulfilled" ? sp500Series.value : [],
    merval: mervalSeries.status === "fulfilled" ? mervalSeries.value : [],
    mep: mepSeries.status === "fulfilled" ? mepSeries.value : [],
  };
  MARKET_STATE.news = newsFeed.status === "fulfilled" ? newsFeed.value : [];
  MARKET_STATE.sources = {
    DolarAPI: dolarQuotes.status,
    FRED: SOURCE_CONFIG.fredApiKey ? fredSnapshot.status : "missing-key",
    Yahoo: sp500Series.status,
    BCRA: SOURCE_CONFIG.bcraBaseUrl ? bcraSnapshot.status : "missing-url",
    IOL: SOURCE_CONFIG.iolToken ? iolSnapshot.status : "missing-token",
  };

  if (fredSnapshot.status === "fulfilled") {
    MARKET_STATE.quotes.fed = fredSnapshot.value.fed;
    MARKET_STATE.quotes.cpi = fredSnapshot.value.cpi;
    MARKET_STATE.quotes.us10y = fredSnapshot.value.us10y;
  }

  if (bcraSnapshot.status === "fulfilled") {
    MARKET_STATE.quotes.risk = bcraSnapshot.value;
  }

  MARKET_STATE.lastUpdated = new Date().toISOString();
  renderMarketDashboard();
  renderCommitteePanel();

  if (iolSnapshot.status === "fulfilled" && iolSnapshot.value) {
    addChatMessage("Sistema", "La fuente IOL respondió y quedó lista para ampliar el tracker de cartera.", "system");
  }
}

function renderNewsFeed() {
  if (!nodes.newsFeed) {
    return;
  }

  if (!MARKET_STATE.news.length) {
    nodes.newsFeed.innerHTML = `
      <li>
        <strong>Sin titulares todavía</strong>
        <small>El feed quedó listo; si una fuente no responde, el panel mantiene el resto del dashboard activo.</small>
      </li>
    `;
    return;
  }

  nodes.newsFeed.innerHTML = MARKET_STATE.news
    .map(
      (item) => `
        <li>
          <strong><a href="${escapeAttribute(item.link)}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a></strong>
          <small>${escapeHtml(item.description || "Sin resumen disponible.")}</small>
        </li>
      `
    )
    .join("");
}

function renderSourceConfigPanel() {
  renderSourceInputs();
}

function attachAnalysisEvents() {
  nodes.analysisOutput.querySelectorAll("[data-decision-status]").forEach((button) => {
    button.addEventListener("click", () => saveInterviewSnapshot(button.dataset.decisionStatus));
  });
}

function formatDate(value) {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("\n", " ");
}

function renderAll() {
  renderUserSelect();
  renderSourceConfigPanel();
  renderStatic();
  renderAnalysis();
  renderMarketDashboard();
  renderNewsFeed();
  nodes.themeToggle.textContent = STATE.theme === "dark" ? "Modo claro" : "Modo oscuro";
}

function bindEvents() {
  nodes.themeToggle.addEventListener("click", () => {
    setTheme(STATE.theme === "dark" ? "light" : "dark");
  });

  nodes.userSelect.addEventListener("change", (event) => switchUser(event.target.value));
  nodes.newUserBtn.addEventListener("click", () => nodes.newUserName.focus());
  nodes.createUserBtn.addEventListener("click", createUserFromInput);
  nodes.loadExampleBtn.addEventListener("click", applyExampleProfile);
  nodes.saveSnapshotBtn.addEventListener("click", () => saveInterviewSnapshot("propuesta"));
  nodes.resetBtn.addEventListener("click", clearCurrentUser);
  nodes.analyzeBtn.addEventListener("click", buildAnalysis);
  nodes.sendChatBtn.addEventListener("click", sendChatMessage);
  nodes.chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendChatMessage();
    }
  });
  nodes.backBtn.addEventListener("click", previousQuestion);
  nodes.nextBtn.addEventListener("click", nextQuestion);

  document.querySelectorAll(".nav-pill").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-pill").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      jumpToSection(button.dataset.jump);
    });
  });

  document.querySelectorAll("[data-series]").forEach((button) => {
    button.addEventListener("click", () => {
      MARKET_STATE.selectedSeries = button.dataset.series;
      document.querySelectorAll("[data-series]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      drawMarketChart();
    });
  });

  nodes.refreshMarketsBtn?.addEventListener("click", refreshMarketDashboard);
  nodes.refreshNewsBtn?.addEventListener("click", refreshMarketDashboard);
  nodes.saveSourceConfigBtn?.addEventListener("click", () => {
    saveSourceConfigFromInputs();
    refreshMarketDashboard();
  });
  nodes.committeeAnalyzeBtn?.addEventListener("click", () => {
    buildAnalysis();
    jumpToSection("portfolioTracker");
  });
  nodes.committeeHelpBtn?.addEventListener("click", () => {
    addChatMessage("Comité", "La cartera se ordena por convicción, liquidez y riesgo del perfil. Primero completá la entrevista y luego activamos la lectura automática.", "system");
  });
  nodes.committeeAlertBtn?.addEventListener("click", () => {
    addChatMessage("Comité", "Revisá vencimientos, exposición en dólar y concentración sectorial antes de cerrar cualquier decisión.", "warning");
  });
}

function buildPortfolio(scoredAssets, profile) {
  const slots = profile === "Conservador" || profile === "Defensivo" ? 5 : 6;
  const selected = scoredAssets.slice(0, slots);
  const capital = Number(getAnswer("capitalDisponible") || 0);
  const totalScore = selected.reduce((sum, item) => sum + item.score, 0) || 1;

  let remainingWeight = 100;
  const portfolio = selected.map((item, index) => {
    const weight = index === selected.length - 1 ? remainingWeight : Math.max(1, Math.round((item.score / totalScore) * 100));
    remainingWeight -= weight;
    return {
      ...item,
      weight,
      amount: Math.round((capital * weight) / 100),
    };
  });

  return portfolio.filter((item) => item.weight > 0).sort((a, b) => b.weight - a.weight);
}

function addHistoryRecord(status, accepted) {
  const user = activeUser();
  const record = {
    id: `record_${Date.now()}`,
    at: new Date().toISOString(),
    status,
    accepted,
    profile: profileLabel(),
    capitalDisponible: Number(getAnswer("capitalDisponible") || 0),
    portfolio: STATE.analysis?.portfolio || [],
    summary: STATE.analysis?.summary || null,
    answers: structuredClone(user.answers),
  };
  user.history.unshift(record);
  user.history = user.history.slice(0, 20);
  user.analysis = STATE.analysis;
  user.updatedAt = new Date().toISOString();
  saveState();
  renderAll();
  addChatMessage("Sistema", `Se registró la decisión como ${status}.`, "system");
}

function saveInterviewSnapshot(status) {
  if (!STATE.analysis) {
    addChatMessage("Sistema", "No hay análisis para guardar. Completa primero la entrevista.", "warning");
    return;
  }
  addHistoryRecord(status, status === "tomada");
}

function init() {
  ensureActiveUser();
  setTheme(STATE.theme);
  bindEvents();
  renderAll();
  refreshMarketDashboard();
  if (!Object.keys(STATE.users).length) {
    createUserFromInput();
  }
  addChatMessage("Sistema", "La memoria local está activa para este usuario.", "system");
}

init();
