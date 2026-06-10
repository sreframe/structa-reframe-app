const loginScreen = document.getElementById("login-screen");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const username = document.getElementById("username");
const password = document.getElementById("password");
const logoutBtn = document.getElementById("logout-btn");

const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const viewTitle = document.getElementById("view-title");

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatWindow = document.getElementById("chat-window");
const promptButtons = document.querySelectorAll("[data-prompt]");

const titles = {
  institucio: "Institució",
  metodologia: "Metodologia",
  ia: "IA Structa",
  configuracio: "Configuració"
};

const knowledge = [
  {
    keywords: ["canvi", "imposició", "framing", "marc", "resistència"],
    answer: "Per evitar que una eina es visqui com una imposició, treballa el marc abans d’introduir-la. Presenta-la com una ajuda a la coordinació docent, explica quin problema compartit resol i concreta quin ús mínim seria útil durant les primeres setmanes."
  },
  {
    keywords: ["escolten", "missatge", "comunicació", "elm", "saturat", "saturació"],
    answer: "Si el professorat està saturat, no assumeixis una ruta central de processament. Redueix càrrega cognitiva, mostra un exemple docent concret i explica com l’eina redueix ambigüitat o temps perdut, en lloc d’afegir burocràcia."
  },
  {
    keywords: ["ia", "intel·ligència", "inteligencia", "reflexió", "aprenentatge", "estudiant"],
    answer: "Per usar IA sense perdre reflexió pròpia, separa tres moments: intenció, procés i criteri. Primer defineix què vols aclarir; després identifica què aporta la IA i què valida el docent; finalment transforma el resultat en una decisió o pauta de coordinació."
  },
  {
    keywords: ["control", "locus", "autonomia", "marge", "agència individual"],
    answer: "Treballa el locus de control separant allò institucional, allò d’equip i allò individual. La pregunta útil és: què no pot controlar el docent, què pot influir el departament i quina microdecisió podem provar aquesta setmana?"
  },
  {
    keywords: ["rol", "identitat", "reconeixement", "amenaça", "legitimitat"],
    answer: "Quan una eina genera tensió, no miris només la funció tècnica. Identifica si toca autonomia docent, identitat professional o reconeixement. Després construeix un relat d’integració: l’eina acompanya el criteri docent, no el substitueix."
  },
  {
    keywords: ["líder", "lideratge", "representacions", "informal", "confiança"],
    answer: "En un context universitari, la legitimitat no depèn només del càrrec. Pregunta què significa innovar bé, coordinar-se bé o usar IA correctament per aquest grup, i quines figures poden facilitar l’adhesió."
  },
  {
    keywords: ["transferència", "agència", "postformació", "microacció", "pràctica", "feedback"],
    answer: "La transferència apareix quan una eina deixa de ser explicada i passa a ser usada amb criteri. Defineix una microacció docent, prova-la en una situació real, revisa evidències i ajusta la pauta en el següent seguiment."
  }
];

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (username.value.trim() === "01" && password.value.trim() === "1234") {
    loginError.textContent = "";
    loginScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
  } else {
    loginError.textContent = "Credencials incorrectes. Prova amb usuari 01 i contrasenya 1234.";
  }
});

logoutBtn.addEventListener("click", () => {
  appShell.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  password.value = "";
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.view;
    navItems.forEach((nav) => nav.classList.remove("active"));
    views.forEach((view) => view.classList.remove("active-view"));
    item.classList.add("active");
    document.getElementById(`view-${target}`).classList.add("active-view");
    viewTitle.textContent = titles[target];
  });
});

promptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.prompt;
    chatInput.focus();
  });
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(generateResponse(text), "bot");
  }, 450);
});

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  message.appendChild(bubble);
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function generateResponse(input) {
  const normalized = input.toLowerCase();
  const match = knowledge.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword))
  );

  if (match) return match.answer;

  return "Ho treballaria amb una seqüència simple: 1) identificar la situació docent o de coordinació, 2) escollir el marc Structa més útil, 3) definir una microconducta observable i 4) revisar-la en el seguiment. Aquesta és una resposta simulada del prototip.";
}
