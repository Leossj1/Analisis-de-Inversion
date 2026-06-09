const STORAGE_KEY = "invertir-ol-copilot-state-v1";

const mandatoryFields = [
  "capitalDisponible",
  "monedaBase",
  "edad",
  "residenciaFiscal",
  "ingresosMensuales",
  "ahorroMensual",
  "patrimonioTotal",
  "inversionesActuales",
  "horizonteTemporal",
  "toleranciaRiesgo",
  "necesidadesLiquidez",
  "objetivosFinancieros",
  "rentaOCapital",
  "restricciones",
  "experienciaPrevias",
];

const questions = [
  {
    id: "capitalDisponible",
    title: "¿Cuánto capital disponible tenés para invertir hoy?",
    help: "Necesito el monto que podrías asignar sin comprometer tu liquidez operativa.",
    type: "money",
    tag: "Obligatoria",
    placeholder: "Ej.: 25000",
  },
  {
    id: "monedaBase",
    title: "¿Cuál es la moneda base de tu patrimonio?",
    help: "La moneda en la que pensás tu patrimonio, tus gastos y tu patrimonio total.",
    type: "select",
    options: ["ARS", "USD", "EUR", "Otra"],
    tag: "Obligatoria",
  },
  {
    id: "edad",
    title: "¿Qué edad tenés?",
    help: "Sirve para evaluar horizonte, capacidad de recuperación y sesgo de cartera.",
    type: "number",
    min: 18,
    max: 100,
    placeholder: "Ej.: 38",
    tag: "Obligatoria",
  },
  {
    id: "residenciaFiscal",
    title: "¿En qué país tenés residencia fiscal?",
    help: "Este dato cambia el tratamiento de riesgo, impuestos y exposición geográfica.",
    type: "text",
    placeholder: "Ej.: Argentina",
    tag: "Obligatoria",
  },
  {
    id: "ingresosMensuales",
    title: "¿Cuáles son tus ingresos mensuales netos aproximados?",
    help: "Necesito un valor mensual promedio, en tu moneda base.",
    type: "money",
    placeholder: "Ej.: 4500",
    tag: "Obligatoria",
  },
  {
    id: "ahorroMensual",
    title: "¿Cuánto podés ahorrar o invertir cada mes?",
    help: "Esto define ritmo de construcción de cartera y tolerancia a la volatilidad.",
    type: "money",
    placeholder: "Ej.: 1200",
    tag: "Obligatoria",
  },
  {
    id: "patrimonioTotal",
    title: "¿Cuál es tu patrimonio total aproximado?",
    help: "Incluí efectivo, inversiones, inmuebles y otros activos relevantes.",
    type: "money",
    placeholder: "Ej.: 180000",
    tag: "Obligatoria",
  },
  {
    id: "inversionesActuales",
    title: "¿Qué inversiones tenés hoy?",
    help: "Podés separar por coma. Ejemplos: plazo fijo, CEDEARs, ONs, ETFs, bonos.",
    type: "textarea",
    placeholder: "Describe tu cartera actual",
    tag: "Obligatoria",
  },
  {
    id: "horizonteTemporal",
    title: "¿Cuál es tu horizonte temporal principal?",
    help: "Pensá en el plazo más probable para usar ese capital.",
    type: "select",
    options: ["Menos de 1 año", "1 a 3 años", "3 a 5 años", "Más de 5 años"],
    tag: "Obligatoria",
  },
  {
    id: "toleranciaRiesgo",
    title: "¿Cómo describirías tu tolerancia al riesgo?",
    help: "No busco lo que querés ganar, sino lo que realmente soportarías ver caer.",
    type: "select",
    options: ["Muy baja", "Baja", "Media", "Alta", "Muy alta"],
    tag: "Obligatoria",
  },
  {
    id: "necesidadesLiquidez",
    title: "¿Qué necesidades de liquidez tenés en los próximos 12 meses?",
    help: "Por ejemplo: compra de auto, viaje, alquiler, educación o fondo de emergencia.",
    type: "textarea",
    placeholder: "Describe usos probables del dinero",
    tag: "Obligatoria",
  },
  {
    id: "objetivosFinancieros",
    title: "¿Cuáles son tus objetivos financieros principales?",
    help: "Ej.: preservar capital, generar renta, comprar vivienda, crecer patrimonio.",
    type: "textarea",
    placeholder: "Define objetivos ordenados por prioridad",
    tag: "Obligatoria",
  },
  {
    id: "rentaOCapital",
    title: "¿Priorizás generación de renta o acumulación de capital?",
    help: "Esto cambia mucho la estructura de bonos, dividendos y crecimiento.",
    type: "select",
    options: ["Renta", "Acumulación", "Mixto"],
    tag: "Obligatoria",
  },
  {
    id: "restricciones",
    title: "¿Tenés restricciones personales, sectoriales o éticas?",
    help: "Podés elegir varias opciones o escribir una restricción libre.",
    type: "multi",
    options: ["Sin energía", "Sin bancos", "Sin armamento", "Sin Argentina", "Sin criptomonedas", "Otra"],
    tag: "Obligatoria",
  },
  {
    id: "experienciaPrevias",
    title: "¿Tuviste experiencia invirtiendo antes?",
    help: "La experiencia previa ayuda a calibrar complejidad, tamaño de ticket y disciplina.",
    type: "select",
    options: ["Ninguna", "Básica", "Intermedia", "Avanzada"],
    tag: "Obligatoria",
  },
];

const assetUniverse = [
  {
    asset: "ETF S&P 500",
    ticker: "VOO",
    type: "ETF",
    country: "EE. UU.",
    category: "equity",
    baseRisk: 56,
    baseReturn: 78,
    liquidity: 95,
    valuation: 71,
    macroSensitivity: 74,
    thesis: "Amplia exposición a las principales empresas de EE. UU. con sesgo de calidad y resiliencia."
  },
  {
    asset: "ETF Nasdaq 100",
    ticker: "QQQ",
    type: "ETF",
    country: "EE. UU.",
    category: "growth",
    baseRisk: 68,
    baseReturn: 84,
    liquidity: 97,
    valuation: 59,
    macroSensitivity: 82,
    thesis: "Mayor crecimiento potencial, pero sensible a tasas y valuación de megacaps tecnológicas."
  },
  {
    asset: "Treasury Bill 3M",
    ticker: "BIL",
    type: "Instrumento monetario",
    country: "EE. UU.",
    category: "cash",
    baseRisk: 10,
    baseReturn: 33,
    liquidity: 100,
    valuation: 88,
    macroSensitivity: 21,
    thesis: "Alternativa conservadora para estacionar liquidez con riesgo soberano mínimo en dólares."
  },
  {
    asset: "Treasury 10Y",
    ticker: "IEF",
    type: "Bono del Tesoro",
    country: "EE. UU.",
    category: "bond",
    baseRisk: 28,
    baseReturn: 46,
    liquidity: 98,
    valuation: 66,
    macroSensitivity: 61,
    thesis: "Buena herramienta de diversificación si la inflación y la política monetaria se enfrían."
  },
  {
    asset: "Crédito Investment Grade",
    ticker: "LQD",
    type: "Bono corporativo",
    country: "Global",
    category: "bond",
    baseRisk: 35,
    baseReturn: 52,
    liquidity: 91,
    valuation: 64,
    macroSensitivity: 58,
    thesis: "Renta relativamente estable con spread corporativo moderado y buen acceso global."
  },
  {
    asset: "Dividendos de calidad",
    ticker: "VIG",
    type: "ETF",
    country: "EE. UU.",
    category: "equity",
    baseRisk: 46,
    baseReturn: 66,
    liquidity: 93,
    valuation: 68,
    macroSensitivity: 57,
    thesis: "Equilibrio entre crecimiento y renta para perfiles que necesitan menor volatilidad relativa."
  },
  {
    asset: "CEDEAR Tech Leaders",
    ticker: "AAPL / MSFT / AMZN",
    type: "CEDEARs",
    country: "Global",
    category: "equity",
    baseRisk: 59,
    baseReturn: 80,
    liquidity: 88,
    valuation: 62,
    macroSensitivity: 72,
    thesis: "Calidad global con acceso local indirecto y moneda dura implícita."
  },
  {
    asset: "Acciones argentinas quality",
    ticker: "GGAL / YPF / TXAR",
    type: "Acción",
    country: "Argentina",
    category: "argentina_equity",
    baseRisk: 83,
    baseReturn: 88,
    liquidity: 72,
    valuation: 57,
    macroSensitivity: 90,
    thesis: "Potencial alto, pero dominado por riesgo país, regulatorio, cambiario y político."
  },
  {
    asset: "Bonos soberanos argentinos",
    ticker: "GD30 / AL30",
    type: "Bono soberano",
    country: "Argentina",
    category: "argentina_credit",
    baseRisk: 92,
    baseReturn: 76,
    liquidity: 78,
    valuation: 49,
    macroSensitivity: 95,
    thesis: "Solo justificables si el descuento compensa una combinación severa de riesgos soberanos."
  },
  {
    asset: "Obligación Negociable hard dollar",
    ticker: "ON corporativa",
    type: "Obligación Negociable",
    country: "Argentina",
    category: "argentina_credit",
    baseRisk: 58,
    baseReturn: 67,
    liquidity: 66,
    valuation: 61,
    macroSensitivity: 79,
    thesis: "Puede ser más defendible que deuda soberana argentina si la estructura es sólida y corta."
  },
  {
    asset: "Money Market USD",
    ticker: "CASH USD",
    type: "Efectivo",
    country: "Global",
    category: "cash",
    baseRisk: 5,
    baseReturn: 20,
    liquidity: 100,
    valuation: 100,
    macroSensitivity: 5,
    thesis: "Máxima flexibilidad para cubrir gastos, oportunidades y shocks de liquidez."
  },
  {
    asset: "Money Market ARS",
    ticker: "CASH ARS",
    type: "Instrumento monetario",
    country: "Argentina",
    category: "cash",
    baseRisk: 18,
    baseReturn: 28,
    liquidity: 100,
    valuation: 92,
    macroSensitivity: 34,
    thesis: "Útil solo si la liquidez en pesos tiene una finalidad clara y de muy corto plazo."
  }
];

const macroSnapshot = {
  unitedStates: {
    inflation: "Desinflación progresiva pero todavía sensible a energía, salarios y vivienda.",
    rates: "Tasas reales elevadas; la FED sigue condicionando activos de duración larga.",
    fed: "Sesgo prudente: prioriza credibilidad antiinflacionaria antes que recortes agresivos.",
    labor: "Mercado laboral todavía resistente, aunque con enfriamiento gradual.",
    growth: "Crecimiento moderado con riesgo de desaceleración si el crédito se endurece más.",
    recession: "Riesgo no dominante, pero tampoco trivial; depende del crédito y del consumo.",
    bonds: "Los bonos largos siguen expuestos a volatilidad por tasa y expectativas de inflación.",
    stocks: "Las acciones de calidad y cash flow sólido siguen mejor posicionadas que las cíclicas puras."
  },
  global: {
    cycle: "El ciclo global sigue fragmentado: EE. UU. relativamente fuerte, Europa más lenta, China con rebotes intermitentes.",
    commodities: "Materias primas sensibles a geopolítica, transición energética y demanda china.",
    geopolitics: "Persisten tensiones comerciales, energéticas y militares con impacto en riesgo de mercado.",
    tech: "La tendencia estructural sigue siendo inteligencia artificial, automatización y software de infraestructura.",
    flows: "Los flujos favorecen activos líquidos, calidad y monedas fuertes cuando el estrés sube."
  },
  argentina: {
    inflation: "La inflación puede seguir alta y volátil; la indexación y la inercia siguen importando.",
    fx: "El tipo de cambio sigue siendo un eje central de cobertura para cualquier patrimonio en pesos.",
    reserves: "Las reservas netas y la capacidad de acumulación siguen siendo un punto de fragilidad.",
    countryRisk: "El riesgo país continúa como variable crítica para bonos y acciones locales.",
    fiscal: "La sostenibilidad fiscal y el acceso al financiamiento siguen condicionando la curva soberana.",
    monetary: "La política monetaria tiende a ser reactiva y menos previsible que en economías desarrolladas.",
    debt: "El perfil de deuda sigue requiriendo monitoreo fino de rollover, spreads y calendario.",
    regulation: "La estabilidad regulatoria no debe asumirse; cualquier posición local necesita descuento suficiente.",
    politics: "La probabilidad de cambios políticos y regulatorios sigue elevada en términos relativos.",
    currencyRisk: "La cobertura cambiaria es casi una variable obligatoria para horizontes medios y largos.",
    creditRisk: "El riesgo de crédito doméstico sigue siendo selectivo y dependiente de emisor/estructura."
  }
};

const state = {
  currentIndex: 0,
  answers: loadState(),
  analysisBuilt: false,
};

const nodes = {
  modeLabel: document.getElementById("modeLabel"),
  completionLabel: document.getElementById("completionLabel"),
  sessionLabel: document.getElementById("sessionLabel"),
  progressFill: document.getElementById("progressFill"),
  progressText: document.getElementById("progressText"),
  questionCounter: document.getElementById("questionCounter"),
  questionTag: document.getElementById("questionTag"),
  questionTitle: document.getElementById("questionTitle"),
  questionHelp: document.getElementById("questionHelp"),
  questionInput: document.getElementById("questionInput"),
  nextBtn: document.getElementById("nextBtn"),
  backBtn: document.getElementById("backBtn"),
  startInterviewBtn: document.getElementById("startInterviewBtn"),
  loadExampleBtn: document.getElementById("loadExampleBtn"),
  resetBtnTop: document.getElementById("resetBtnTop"),
  analyzeBtn: document.getElementById("analyzeBtn"),
  coverageList: document.getElementById("coverageList"),
  profileLabel: document.getElementById("profileLabel"),
  capitalLabel: document.getElementById("capitalLabel"),
  horizonLabel: document.getElementById("horizonLabel"),
  hiddenRiskLabel: document.getElementById("hiddenRiskLabel"),
  analysisEmpty: document.getElementById("analysisEmpty"),
  analysisOutput: document.getElementById("analysisOutput"),
  analysisPanel: document.getElementById("analysisPanel"),
};

const coverageRules = [
  ["capitalDisponible", "Capital disponible"],
  ["monedaBase", "Moneda base"],
  ["edad", "Edad"],
  ["residenciaFiscal", "Residencia fiscal"],
  ["ingresosMensuales", "Ingresos mensuales"],
  ["ahorroMensual", "Ahorro mensual"],
  ["patrimonioTotal", "Patrimonio total"],
  ["inversionesActuales", "Inversiones actuales"],
  ["horizonteTemporal", "Horizonte temporal"],
  ["toleranciaRiesgo", "Tolerancia al riesgo"],
  ["necesidadesLiquidez", "Necesidades de liquidez"],
  ["objetivosFinancieros", "Objetivos financieros"],
  ["rentaOCapital", "Renta o capital"],
  ["restricciones", "Restricciones"],
  ["experienciaPrevias", "Experiencia previa"],
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.answers));
  nodes.sessionLabel.textContent = "Guardada localmente";
}

function formatMoney(value) {
  const amount = Number(String(value).replace(/[^0-9.-]/g, ""));
  if (!Number.isFinite(amount) || amount === 0) return "Pendiente";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: state.answers.monedaBase || "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function normalizeText(value) {
  return String(value ?? "").trim().toLowerCase();
}

function exampleProfile() {
  state.answers = {
    capitalDisponible: 50000,
    monedaBase: "USD",
    edad: 41,
    residenciaFiscal: "Argentina",
    ingresosMensuales: 8500,
    ahorroMensual: 1800,
    patrimonioTotal: 320000,
    inversionesActuales: "CEDEARs, un fondo money market y algo de cash USD",
    horizonteTemporal: "3 a 5 años",
    toleranciaRiesgo: "Media",
    necesidadesLiquidez: "Fondo de emergencia y gastos escolares en los próximos 9 meses",
    objetivosFinancieros: "Preservar capital, crecer patrimonio y mantener cobertura en dólares",
    rentaOCapital: "Mixto",
    restricciones: ["Sin energía", "Otra"],
    experienciaPrevias: "Intermedia",
  };
  state.currentIndex = questions.length - 1;
  state.analysisBuilt = false;
  saveState();
  render();
}

function coverageCount() {
  return mandatoryFields.filter((field) => Boolean(state.answers[field])).length;
}

function currentQuestion() {
  return questions[state.currentIndex];
}

function render() {
  const question = currentQuestion();
  nodes.modeLabel.textContent = state.analysisBuilt ? "Análisis y cartera" : "Descubrimiento obligatorio";
  nodes.completionLabel.textContent = `${coverageCount()} de ${mandatoryFields.length} respuestas`;
  nodes.progressFill.style.width = `${(coverageCount() / mandatoryFields.length) * 100}%`;
  nodes.progressText.textContent = `${Math.round((coverageCount() / mandatoryFields.length) * 100)}%`;
  nodes.questionCounter.textContent = `Pregunta ${state.currentIndex + 1} de ${questions.length}`;
  nodes.questionTag.textContent = question.tag;
  nodes.questionTitle.textContent = question.title;
  nodes.questionHelp.textContent = question.help;
  nodes.backBtn.disabled = state.currentIndex === 0;
  nodes.nextBtn.textContent = state.currentIndex === questions.length - 1 ? "Analizar" : "Siguiente";
  nodes.questionInput.innerHTML = "";
  renderQuestionInput(question);
  renderCoverageList();
  renderQuickStatus();
  if (!state.analysisBuilt) {
    nodes.analysisEmpty.classList.remove("hidden");
    nodes.analysisOutput.classList.add("hidden");
    nodes.analysisOutput.innerHTML = "";
  }
}

function renderQuestionInput(question) {
  const existing = state.answers[question.id];
  if (question.type === "select") {
    const select = document.createElement("select");
    select.innerHTML = ["<option value=''>Seleccioná una opción</option>", ...question.options.map((option) => `<option value="${option}">${option}</option>`)].join("");
    select.value = Array.isArray(existing) ? existing[0] ?? "" : existing ?? "";
    select.addEventListener("change", () => {
      state.answers[question.id] = select.value;
      state.analysisBuilt = false;
      saveState();
      renderQuickStatus();
    });
    nodes.questionInput.appendChild(select);
    return;
  }

  if (question.type === "multi") {
    const container = document.createElement("div");
    container.className = "multi-shell";
    const chips = document.createElement("div");
    chips.className = "choice-grid";
    const selected = Array.isArray(existing) ? existing : [];
    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `choice ${selected.includes(option) ? "selected" : ""}`;
      button.textContent = option;
      button.addEventListener("click", () => {
        const next = selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option];
        state.answers[question.id] = next;
        state.analysisBuilt = false;
        saveState();
        render();
      });
      chips.appendChild(button);
    });
    const text = document.createElement("textarea");
    text.placeholder = "Si tenés otra restricción, escribila acá";
    text.value = existing && !Array.isArray(existing) ? existing : "";
    text.addEventListener("input", () => {
      const chipsValue = Array.isArray(state.answers[question.id]) ? state.answers[question.id] : [];
      state.answers[`${question.id}Detalle`] = text.value;
      state.answers[question.id] = chipsValue;
      state.analysisBuilt = false;
      saveState();
    });
    container.appendChild(chips);
    container.appendChild(text);
    nodes.questionInput.appendChild(container);
    return;
  }

  const shell = document.createElement("div");
  shell.className = question.type === "textarea" ? "textarea-shell" : "input-shell";
  const input = question.type === "textarea" ? document.createElement("textarea") : document.createElement("input");
  if (question.type === "money" || question.type === "number") {
    input.type = "number";
    input.step = "any";
    if (question.min !== undefined) input.min = question.min;
    if (question.max !== undefined) input.max = question.max;
  } else {
    input.type = "text";
  }
  input.placeholder = question.placeholder || "";
  input.value = existing ?? "";
  input.addEventListener("input", () => {
    state.answers[question.id] = input.type === "number" ? input.valueAsNumber : input.value;
    state.analysisBuilt = false;
    saveState();
    renderQuickStatus();
  });
  shell.appendChild(input);
  nodes.questionInput.appendChild(shell);
}

function renderCoverageList() {
  const complete = coverageCount();
  nodes.coverageList.innerHTML = coverageRules
    .map(([field, label]) => {
      const done = Boolean(state.answers[field]);
      return `<li class="${done ? "done" : ""}"><div><strong>${label}</strong><span>${done ? "Recopilado" : "Falta este dato"}</span></div></li>`;
    })
    .join("");
}

function renderQuickStatus() {
  nodes.profileLabel.textContent = profileLabel();
  nodes.capitalLabel.textContent = formatMoney(state.answers.capitalDisponible);
  nodes.horizonLabel.textContent = state.answers.horizonteTemporal || "Pendiente";
  nodes.hiddenRiskLabel.textContent = hiddenRiskLabel();
}

function profileLabel() {
  const risk = state.answers.toleranciaRiesgo;
  const horizon = state.answers.horizonteTemporal;
  const liquidity = normalizeText(state.answers.necesidadesLiquidez);
  const age = Number(state.answers.edad || 0);
  let score = 0;

  if (risk === "Muy baja") score -= 3;
  if (risk === "Baja") score -= 1;
  if (risk === "Alta") score += 2;
  if (risk === "Muy alta") score += 3;
  if (horizon === "Más de 5 años") score += 2;
  if (horizon === "Menos de 1 año") score -= 3;
  if (liquidity.includes("emergencia") || liquidity.includes("corto plazo")) score -= 2;
  if (age < 30) score += 1;
  if (age > 55) score -= 1;

  if (score <= -3) return "Conservador extremo";
  if (score <= -1) return "Conservador";
  if (score <= 1) return "Balanceado";
  if (score <= 3) return "Crecimiento";
  return "Agresivo";
}

function hiddenRiskLabel() {
  const risks = [];
  const residency = normalizeText(state.answers.residenciaFiscal);
  const horizon = state.answers.horizonteTemporal;
  const liquidity = normalizeText(state.answers.necesidadesLiquidez);
  const countryRisk = residency.includes("argentina") || residency.includes("arg") ? "alto" : "moderado";
  if (countryRisk === "alto") risks.push("Riesgo país y cambiario relevantes");
  if (horizon === "Menos de 1 año") risks.push("Mala combinación entre horizonte corto y activos volátiles");
  if (liquidity.includes("gastos") || liquidity.includes("emergencia")) risks.push("Liquidez operativa subestimada");
  if (Number(state.answers.ahorroMensual || 0) / Math.max(Number(state.answers.ingresosMensuales || 1), 1) < 0.1) {
    risks.push("Capacidad de ahorro limitada frente a objetivos ambiciosos");
  }
  return risks.length ? risks[0] : "Sin banderas rojas obvias";
}

function fieldValue(field) {
  const value = state.answers[field];
  if (Array.isArray(value)) {
    const extra = state.answers[`${field}Detalle`];
    return [...value, extra].filter(Boolean).join(", ");
  }
  return value;
}

function validateCurrentQuestion(question) {
  const value = fieldValue(question.id);
  if (!value && value !== 0) return false;
  if (question.type === "number" || question.type === "money") {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric <= 0) return false;
  }
  if (question.id === "edad") {
    const age = Number(value);
    if (!Number.isFinite(age) || age < 18 || age > 100) return false;
  }
  if (question.type === "multi") {
    const selected = Array.isArray(state.answers[question.id]) ? state.answers[question.id] : [];
    const detail = String(state.answers[`${question.id}Detalle`] || "").trim();
    if (!selected.length && !detail) return false;
  }
  return true;
}

function nextQuestion() {
  const question = currentQuestion();
  if (!validateCurrentQuestion(question)) {
    alert("Completá esta respuesta antes de avanzar.");
    return;
  }
  if (state.currentIndex < questions.length - 1) {
    state.currentIndex += 1;
    saveState();
    render();
    return;
  }
  buildAnalysis();
}

function previousQuestion() {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    render();
  }
}

function fieldMissing(field) {
  return !state.answers[field] && state.answers[field] !== 0;
}

function completenessReport() {
  return mandatoryFields.filter(fieldMissing);
}

function buildAnalysis() {
  const missing = completenessReport();
  if (missing.length) {
    const label = missing.map((field) => coverageRules.find(([key]) => key === field)?.[1] || field).join(", ");
    alert(`Todavía faltan datos obligatorios: ${label}`);
    return;
  }

  const profile = profileLabel();
  const macro = evaluateMacro();
  const scores = scoreAssets();
  const portfolio = buildPortfolio(scores, profile);
  const risk = evaluateRisk(portfolio);
  const scenarios = buildScenarios(portfolio, macro, profile);
  const recommendations = buildRecommendations(portfolio, risk, macro);

  state.analysisBuilt = true;
  saveState();

  nodes.analysisEmpty.classList.add("hidden");
  nodes.analysisOutput.classList.remove("hidden");
  nodes.analysisOutput.innerHTML = `
    <section class="card-grid">
      ${renderSummaryCard(profile, macro, risk)}
      ${renderTraceCard()}
    </section>
    <section class="table-card">
      <h3>Tabla de cartera propuesta</h3>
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
  `;
  renderQuickStatus();
}

function evaluateMacro() {
  return {
    usInflation: macroSnapshot.unitedStates.inflation,
    usRates: macroSnapshot.unitedStates.rates,
    usFed: macroSnapshot.unitedStates.fed,
    usLabor: macroSnapshot.unitedStates.labor,
    usGrowth: macroSnapshot.unitedStates.growth,
    usRecession: macroSnapshot.unitedStates.recession,
    usBonds: macroSnapshot.unitedStates.bonds,
    usStocks: macroSnapshot.unitedStates.stocks,
    globalCycle: macroSnapshot.global.cycle,
    globalCommodities: macroSnapshot.global.commodities,
    globalGeopolitics: macroSnapshot.global.geopolitics,
    globalTech: macroSnapshot.global.tech,
    globalFlows: macroSnapshot.global.flows,
    arInflation: macroSnapshot.argentina.inflation,
    arFx: macroSnapshot.argentina.fx,
    arReserves: macroSnapshot.argentina.reserves,
    arCountryRisk: macroSnapshot.argentina.countryRisk,
    arFiscal: macroSnapshot.argentina.fiscal,
    arMonetary: macroSnapshot.argentina.monetary,
    arDebt: macroSnapshot.argentina.debt,
    arRegulation: macroSnapshot.argentina.regulation,
    arPolitics: macroSnapshot.argentina.politics,
    arCurrencyRisk: macroSnapshot.argentina.currencyRisk,
    arCreditRisk: macroSnapshot.argentina.creditRisk,
  };
}

function scoreAssets() {
  const profile = profileLabel();
  const horizon = normalizeText(state.answers.horizonteTemporal);
  const riskTolerance = normalizeText(state.answers.toleranciaRiesgo);
  const liquidityNeed = normalizeText(state.answers.necesidadesLiquidez);
  const residency = normalizeText(state.answers.residenciaFiscal);
  const objective = normalizeText(state.answers.rentaOCapital);
  const restrictions = new Set([...(state.answers.restricciones || []), normalizeText(state.answers.restriccionesDetalle)]);
  const needsIncome = objective.includes("renta") || objective.includes("mixto");
  const needsGrowth = objective.includes("capital") || objective.includes("mixto");

  return assetUniverse.map((asset) => {
    let score = asset.baseReturn * 0.4 + asset.baseRisk * 0.15 + asset.liquidity * 0.15 + asset.valuation * 0.1 + asset.macroSensitivity * 0.2;
    let reason = [];
    let conviction = "Media";

    if (asset.category === "cash" && (liquidityNeed.includes("emergencia") || horizon.includes("menos de 1 año"))) {
      score += 18;
      reason.push("protege liquidez de corto plazo");
    }
    if (asset.category === "bond" && (profile.includes("Conservador") || horizon.includes("menos de 1 año"))) {
      score += 14;
      reason.push("mejora estabilidad relativa");
    }
    if (asset.category === "equity" && (profile.includes("Crecimiento") || profile.includes("Agresivo"))) {
      score += 16;
      reason.push("aprovecha mayor capacidad de volatilidad");
    }
    if (asset.category === "growth" && riskTolerance.includes("alta") && horizon.includes("más de 5")) {
      score += 18;
      reason.push("captura crecimiento estructural");
    }
    if (asset.category === "argentina_equity" || asset.category === "argentina_credit") {
      score -= residency.includes("argentina") ? 6 : 18;
      reason.push("requiere prima elevada por riesgo local");
    }
    if (asset.type === "Efectivo" && needsIncome && !liquidityNeed.includes("emergencia")) {
      score -= 8;
    }
    if (asset.type === "Bono soberano" && state.answers.restricciones?.includes("Sin Argentina")) {
      score -= 100;
      reason.push("excluido por restricción explícita");
    }
    if (asset.asset.includes("Nasdaq") && needsIncome) {
      score -= 8;
    }
    if (asset.type === "Obligación Negociable" && residency.includes("argentina")) {
      score += 6;
      reason.push("puede ser más defendible que soberano si la estructura es sana");
    }
    if (asset.type === "CEDEARs" && residency.includes("argentina")) {
      score += 10;
      reason.push("cobertura parcial en moneda dura y acceso local");
    }
    if (asset.category === "cash" && needsGrowth) {
      score -= 10;
    }
    if (asset.category === "equity" && needsIncome) {
      score += 2;
    }
    if (asset.category === "bond" && needsIncome) {
      score += 10;
      reason.push("apoya flujo de caja");
    }
    if (asset.liquidity > 95) score += 4;

    if (score >= 78) conviction = "Alta";
    if (score < 58) conviction = "Baja";

    return {
      ...asset,
      score: clamp(Math.round(score), 0, 100),
      conviction,
      risk: riskLabel(asset),
      reason: reason.length ? reason.join("; ") : asset.thesis,
    };
  })
    .filter((asset) => asset.score > 0)
    .sort((a, b) => b.score - a.score);
}

function riskLabel(asset) {
  if (asset.baseRisk >= 80) return "Muy alto";
  if (asset.baseRisk >= 60) return "Alto";
  if (asset.baseRisk >= 35) return "Medio";
  return "Bajo";
}

function buildPortfolio(scores, profile) {
  const maxItems = profile.includes("Conservador") ? 5 : profile.includes("Agresivo") ? 7 : 6;
  const selected = scores.slice(0, maxItems);
  const totalScore = selected.reduce((sum, item) => sum + item.score, 0) || 1;
  const capital = Number(state.answers.capitalDisponible || 0);
  let remainder = 100;

  return selected.map((asset, index) => {
    let weight = Math.round((asset.score / totalScore) * 100);
    if (index === selected.length - 1) weight = remainder;
    remainder -= weight;
    const amount = Math.round((capital * weight) / 100);
    return {
      ...asset,
      weight: Math.max(weight, 0),
      amount,
    };
  }).filter((asset) => asset.weight > 0);
}

function evaluateRisk(portfolio) {
  const total = portfolio.length || 1;
  const argentinaExposure = portfolio.filter((asset) => asset.country === "Argentina").reduce((sum, asset) => sum + asset.weight, 0);
  const usExposure = portfolio.filter((asset) => asset.country === "EE. UU.").reduce((sum, asset) => sum + asset.weight, 0);
  const cashExposure = portfolio.filter((asset) => asset.category === "cash").reduce((sum, asset) => sum + asset.weight, 0);
  const bondExposure = portfolio.filter((asset) => asset.category === "bond").reduce((sum, asset) => sum + asset.weight, 0);
  const equityExposure = portfolio.filter((asset) => asset.category === "equity" || asset.category === "growth").reduce((sum, asset) => sum + asset.weight, 0);
  const avgRisk = portfolio.reduce((sum, asset) => sum + asset.baseRisk * asset.weight, 0) / 100;

  return {
    totalRisk: Math.round(avgRisk),
    argentinaExposure: Math.round(argentinaExposure),
    usExposure: Math.round(usExposure),
    cashExposure: Math.round(cashExposure),
    bondExposure: Math.round(bondExposure),
    equityExposure: Math.round(equityExposure),
    vulnerability: assessVulnerability({ argentinaExposure, usExposure, cashExposure, bondExposure, equityExposure, avgRisk }),
  };
}

function assessVulnerability(risk) {
  const concerns = [];
  if (risk.argentinaExposure > 25) concerns.push("Exposición local elevada frente a riesgo país");
  if (risk.cashExposure < 8 && normalizeText(state.answers.necesidadesLiquidez).includes("emergencia")) concerns.push("Liquidez insuficiente para shocks de corto plazo");
  if (risk.equityExposure > 75 && normalizeText(state.answers.toleranciaRiesgo).includes("baja")) concerns.push("La cartera tiene demasiada beta para tu tolerancia");
  if (risk.bondExposure < 10 && normalizeText(state.answers.rentaOCapital).includes("renta")) concerns.push("La cartera casi no genera renta");
  if (risk.totalRisk > 65 && state.answers.horizonteTemporal === "Menos de 1 año") concerns.push("Horizonte corto con riesgo excesivo");
  return concerns[0] || "Sin vulnerabilidades severas; revisar correlaciones y liquidez.";
}

function buildScenarios(portfolio, macro, profile) {
  const optimistic = {
    probability: "25%",
    impact: "Compresión de tasas, estabilización macro global y mejora de valuaciones en activos de calidad.",
    actions: "Mantener exposición a calidad, reducir caja táctica y dejar correr activos de crecimiento con disciplina.",
  };
  const base = {
    probability: "50%",
    impact: "Crecimiento moderado, tasas todavía restrictivas y Argentina con avances intermitentes pero frágiles.",
    actions: "Mantener diversificación, rebalancear si la exposición argentina supera el umbral deseado y priorizar cobertura de liquidez.",
  };
  const pessimistic = {
    probability: "25%",
    impact: "Rebrote inflacionario, tasas altas más tiempo, stress en crédito y deterioro de activos locales.",
    actions: "Subir liquidez, acortar duration, bajar exposición argentina y priorizar instrumentos con alto grado de defensa.",
  };

  if (profile.includes("Agresivo")) {
    optimistic.probability = "30%";
    pessimistic.probability = "20%";
  }
  if (normalizeText(state.answers.residenciaFiscal).includes("argentina")) {
    pessimistic.impact += " En Argentina el riesgo cambiario puede amplificar pérdidas nominales.";
  }

  return { optimistic, base, pessimistic };
}

function buildRecommendations(portfolio, risk, macro) {
  const buy = portfolio.slice(0, 3);
  const avoid = portfolio.filter((asset) => asset.conviction === "Baja" || asset.risk === "Muy alto").slice(0, 3);
  const hold = portfolio.slice(1, 4);
  const watch = [
    "Decisión de la FED y cambios en tasas reales",
    "Inflación y tipo de cambio en Argentina",
    "Reservas, riesgo país y señales regulatorias locales",
  ];
  return { buy, avoid, hold, watch };
}

function renderSummaryCard(profile, macro, risk) {
  const profileSummary = summarizeProfile();
  const strengths = detectStrengths();
  const weaknesses = detectWeaknesses();
  const tags = [
    `Perfil: ${profile}`,
    `Riesgo total: ${risk.totalRisk}/100`,
    `Argentina: ${risk.argentinaExposure}%`,
    `EE. UU.: ${risk.usExposure}%`,
  ];
  return `
    <article class="summary-card">
      <h3>1) Resumen del perfil</h3>
      <p>${profileSummary}</p>
      <div class="tag-row">${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <h3 style="margin-top:16px;">Fortalezas</h3>
      <p>${strengths}</p>
      <h3 style="margin-top:16px;">Debilidades y riesgos ocultos</h3>
      <p>${weaknesses}</p>
      <h3 style="margin-top:16px;">Implicancias del perfil</h3>
      <p>
        El perfil detectado condiciona cuánto riesgo podés tomar sin dañar la permanencia del plan.
        Si tu horizonte es corto, la primera prioridad es sobrevivir a la volatilidad. Si es largo,
        la prioridad pasa a capturar crecimiento sin concentrar demasiado.
      </p>
    </article>
  `;
}

function renderTraceCard() {
  const report = completenessReport();
  const missingText = report.length ? report.map((field) => coverageRules.find(([key]) => key === field)?.[1]).join(", ") : "Ninguno";
  return `
    <article class="trace-card">
      <h3>2) Trazabilidad de la decisión</h3>
      <p>
        La recomendación está bloqueada hasta que se obtienen los campos obligatorios.
        Hoy el sistema ya tiene completitud suficiente para producir una cartera y explicar por qué
        cada activo entra o sale.
      </p>
      <div class="tag-row">
        <span class="tag high">Entrevista completa</span>
        <span class="tag medium">Macro integrado</span>
        <span class="tag low">Vacíos: ${missingText}</span>
      </div>
      <h3 style="margin-top:16px;">Reglas aplicadas</h3>
      <p>
        La cartera prioriza capital, horizonte, liquidez, tolerancia al riesgo y cobertura contra
        el riesgo argentino cuando el usuario reside fiscalmente en Argentina.
      </p>
    </article>
  `;
}

function renderPortfolioTable(portfolio) {
  const rows = portfolio
    .map(
      (asset) => `
        <tr>
          <td>${asset.asset}</td>
          <td>${asset.ticker}</td>
          <td>${asset.type}</td>
          <td>${asset.country}</td>
          <td>${asset.weight}%</td>
          <td>${new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: state.answers.monedaBase || "USD",
            maximumFractionDigits: 0,
          }).format(asset.amount)}</td>
          <td>${asset.risk}</td>
          <td class="conviction ${normalizeText(asset.conviction)}">${asset.conviction}</td>
          <td>${asset.reason}</td>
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
      <h3>${title}</h3>
      <p><strong>Probabilidad:</strong> ${scenario.probability}</p>
      <p><strong>Impacto:</strong> ${scenario.impact}</p>
      <p><strong>Acciones recomendadas:</strong> ${scenario.actions}</p>
    </article>
  `;
}

function renderRecommendationsCard(recommendations) {
  return `
    <article class="reco-card">
      <h3>Recomendaciones ejecutivas</h3>
      <p><strong>Qué comprar hoy:</strong> ${recommendations.buy.map((asset) => asset.ticker).join(", ") || "Nada hasta completar datos"}</p>
      <p><strong>Qué evitar hoy:</strong> ${recommendations.avoid.map((asset) => asset.ticker).join(", ") || "Nada específico"}</p>
      <p><strong>Qué vender hoy:</strong> Revisar activos que hoy quedan con convicción baja o que rompen tu tolerancia al riesgo.</p>
      <p><strong>Qué mantener hoy:</strong> ${recommendations.hold.map((asset) => asset.ticker).join(", ") || "Caja defensiva"}</p>
      <p><strong>Qué vigilar durante los próximos 30 días:</strong> ${recommendations.watch.join("; ")}</p>
      <p><strong>Evento económico más importante:</strong> La señal de la FED y la trayectoria de inflación local.</p>
      <p><strong>Próxima fecha de revisión:</strong> 30 días o antes si cambia el contexto de tasas, tipo de cambio o regulación.</p>
    </article>
  `;
}

function summarizeProfile() {
  const capital = formatMoney(state.answers.capitalDisponible);
  const horizon = state.answers.horizonteTemporal;
  const risk = state.answers.toleranciaRiesgo;
  const objective = state.answers.objetivosFinancieros || "";
  const liquidity = state.answers.necesidadesLiquidez || "";
  return `Tu patrimonio muestra un capital invertible de ${capital}, con horizonte ${horizon} y tolerancia al riesgo ${risk}. Tus objetivos principales apuntan a ${objective.toLowerCase() || "definir mejor los objetivos"}. La liquidez próxima a resolver es ${liquidity.toLowerCase() || "pendiente de aclaración"}.`;
}

function detectStrengths() {
  const strengths = [];
  if (Number(state.answers.ahorroMensual || 0) > 0) strengths.push("Capacidad de ahorro activa que permite construir cartera por aportes periódicos");
  if (state.answers.horizonteTemporal !== "Menos de 1 año") strengths.push("Horizonte suficiente para diversificar y absorber volatilidad");
  if (normalizeText(state.answers.monedaBase).includes("usd")) strengths.push("Base en moneda dura o cercanía conceptual a una moneda fuerte");
  if (state.answers.experienciaPrevias && state.answers.experienciaPrevias !== "Ninguna") strengths.push("Experiencia previa que puede ayudar con disciplina operativa");
  return strengths.length ? strengths.join(". ") + "." : "Todavía no aparecen fortalezas operativas claras.";
}

function detectWeaknesses() {
  const weaknesses = [];
  if (normalizeText(state.answers.residenciaFiscal).includes("argentina")) weaknesses.push("Residencia fiscal argentina eleva el peso del riesgo cambiario, político y regulatorio");
  if (normalizeText(state.answers.toleranciaRiesgo).includes("baja")) weaknesses.push("Tolerancia al riesgo limitada frente a activos volátiles");
  if (normalizeText(state.answers.necesidadesLiquidez).includes("emergencia")) weaknesses.push("Necesidad de liquidez que obliga a reservar caja defensiva");
  if (Number(state.answers.ingresosMensuales || 0) && Number(state.answers.ahorroMensual || 0) / Number(state.answers.ingresosMensuales || 1) < 0.15) {
    weaknesses.push("Ahorro mensual relativamente bajo frente al patrimonio objetivo posible");
  }
  if (!state.answers.inversionesActuales) weaknesses.push("No se identificó cartera actual, lo que limita el análisis de costos de oportunidad y concentración");
  return weaknesses.length ? weaknesses.join(". ") + "." : "No hay debilidades obvias, pero conviene validar concentración y liquidez.";
}

function evaluateMacroText() {
  return `
    <ul class="tag-row" style="padding-left:0; list-style:none;">
      <li class="tag high">EE. UU. - inflación, tasas y FED monitorizados</li>
      <li class="tag medium">Global - ciclo, commodities, geopolítica y tecnología</li>
      <li class="tag low">Argentina - riesgo país, cambiario y regulatorio en foco</li>
    </ul>
  `;
}

function buildAnalysisIfPossible() {
  buildAnalysis();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function attachEvents() {
  nodes.nextBtn.addEventListener("click", nextQuestion);
  nodes.backBtn.addEventListener("click", previousQuestion);
  nodes.startInterviewBtn.addEventListener("click", () => {
    state.currentIndex = 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  nodes.loadExampleBtn.addEventListener("click", exampleProfile);
  nodes.resetBtnTop.addEventListener("click", resetAll);
  nodes.analyzeBtn.addEventListener("click", buildAnalysisIfPossible);
}

function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  state.currentIndex = 0;
  state.answers = {};
  state.analysisBuilt = false;
  nodes.sessionLabel.textContent = "Sin guardar";
  render();
}

function init() {
  attachEvents();
  if (Object.keys(state.answers).length) {
    nodes.sessionLabel.textContent = "Guardada localmente";
  }
  render();
}

init();