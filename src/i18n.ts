export const langs = ["en", "pt", "es"] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = { en: "en", pt: "pt-BR", es: "es" };
export const langName: Record<Lang, string> = { en: "English", pt: "Português", es: "Español" };
export const path: Record<Lang, string> = { en: "/", pt: "/pt/", es: "/es/" };

const repo = "https://github.com/Brunovncs/opendoo";

const en = {
  title: "OpenDoo: make AI actually do things",
  description:
    "A free, open source Windows app full of ready-made actions that the AI you already pay for carries out on your own computer, asking before anything changes.",
  nav: { actions: "Actions", how: "How it works", privacy: "Privacy", download: "Download" },
  home: "OpenDoo, home",
  hero: {
    title: "Make AI actually do things.",
    lead: "OpenDoo is a Windows app full of ready-made actions that your AI carries out on your own computer. It shows what it finds as pictures instead of walls of text, and asks before anything changes.",
    download: "Download for Windows",
    code: "Code on GitHub",
    meta: "Free and open source. Windows 10 and 11, in English, Portuguese and Spanish.",
  },
  demo: {
    ask: "Why is my PC slow?",
    tool: "Reading processor, memory, disks and open programs",
    verdict: "Memory is at 87% and 12 programs open with Windows",
    verdictSub: "The processor is at 23%: it isn't the culprit.",
    memory: "What is using memory right now",
    of: "of 16 GB",
    rows: [
      ["Chrome · 34 tabs", "3.4 GB"],
      ["Teams", "1.6 GB"],
      ["Docker Desktop", "1.4 GB"],
      ["Windows and the rest", "7.1 GB"],
    ],
    startup: "Stop opening with Windows",
    careful: "Careful",
    remove: "Remove 3 from startup",
    undo: "You can undo this",
  },
  actions: {
    title: "51 ready-made actions, one key each",
    lead: "Each action is a short, reviewed script with the list of tools it is allowed to use. Group yours into collections and share them with a code.",
    categories: "Categories",
  },
  how: {
    title: "You press, the AI does it, you approve",
    tools: [
      "Reading processor, memory and disks",
      "Checking crashes and blue screens",
      "Looking at driver ages",
      "Measuring internet speed",
    ],
    toolsTitle: "Real tools",
    toolsText: "The AI reads your PC, network and files through tools built for the job, not by imitating clicks on the screen.",
    chart: "Blue screens per month",
    months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    chartTitle: "Pictures, not logs",
    chartText: "Results become charts, meters and timelines, drawn from what the tools returned.",
    confirm: "Move 3 files to the Recycle Bin",
    approve: "Approve",
    notNow: "Not now",
    confirmTitle: "Nothing changes without a yes",
    confirmText:
      "Approving a list allows that list and nothing more. Files go to the Recycle Bin, and Windows settings can be undone.",
  },
  ai: {
    title: "Use the AI you already pay for",
    lead: "Sign in with your own account. OpenDoo charges nothing and doesn't sit between you and your AI.",
    via: "via",
    apiKey: "API key",
    plan: "Pro plan",
    hours: "Last 5 hours",
    week: "This week",
    left: "left",
    usage: "How much of your plan is left, read straight from Claude Code, Codex or Antigravity.",
  },
  privacy: {
    title: "No server, no account, no telemetry",
    lead: "Opening OpenDoo contacts no one. The conversation goes only to the AI you connected, and anything else leaves your PC only when an action needs it.",
    facts: [
      ["Keys in the Windows vault", "They live in Credential Manager, never in a loose file."],
      [
        "Your password never reaches the AI",
        "To check whether it leaked, only 5 characters of a code derived from it go to Have I Been Pwned.",
      ],
      ["The log stays here", "It keeps what ran and why it failed, never what you wrote. It is never sent."],
    ],
  },
  cta: {
    title: "Download and press your first key",
    version: "Version",
    note: "The installer isn't digitally signed yet: if Windows warns you, choose More info and then Run anyway.",
  },
  footer: {
    license: "Open source, MIT license.",
    trademarks: "OpenDoo is not affiliated with OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor or OpenRouter.",
    news: "What's new",
    newsUrl: `${repo}/blob/main/changelog/en.md`,
    issue: "Report a problem",
    languages: "Languages",
  },
};

type Texts = typeof en;

const pt: Texts = {
  title: "OpenDoo: faça a IA fazer as coisas de verdade",
  description:
    "Um app grátis e de código aberto para Windows, com ações prontas que a IA que você já paga faz no seu computador, pedindo licença antes de mudar qualquer coisa.",
  nav: { actions: "Ações", how: "Como funciona", privacy: "Privacidade", download: "Baixar" },
  home: "OpenDoo, início",
  hero: {
    title: "Faça a IA fazer as coisas de verdade.",
    lead: "O OpenDoo é um app para Windows com ações prontas que a sua IA faz no seu computador. Ele mostra o que achou em desenhos, não em textão, e pergunta antes de mudar qualquer coisa.",
    download: "Baixar para Windows",
    code: "Código no GitHub",
    meta: "Grátis e de código aberto. Windows 10 e 11, em português, inglês e espanhol.",
  },
  demo: {
    ask: "Por que meu PC está lento?",
    tool: "Lendo processador, memória, discos e programas abertos",
    verdict: "A memória está em 87% e 12 programas abrem com o Windows",
    verdictSub: "O processador está em 23%: não é ele.",
    memory: "O que usa a memória agora",
    of: "de 16 GB",
    rows: [
      ["Chrome · 34 abas", "3,4 GB"],
      ["Teams", "1,6 GB"],
      ["Docker Desktop", "1,4 GB"],
      ["Windows e o resto", "7,1 GB"],
    ],
    startup: "Deixar de abrir com o Windows",
    careful: "Cuidado",
    remove: "Tirar 3 da inicialização",
    undo: "Dá para desfazer",
  },
  actions: {
    title: "51 ações prontas, uma tecla cada",
    lead: "Cada ação é um roteiro curto e revisado, com a lista das ferramentas que ela pode usar. Junte as suas em coleções e passe para alguém com um código.",
    categories: "Categorias",
  },
  how: {
    title: "Você aperta, a IA faz, você aprova",
    tools: [
      "Lendo processador, memória e discos",
      "Conferindo travamentos e telas azuis",
      "Vendo a idade dos drivers",
      "Medindo a velocidade da internet",
    ],
    toolsTitle: "Ferramentas de verdade",
    toolsText: "A IA lê o PC, a rede e os arquivos por ferramentas feitas para isso, não imitando cliques na tela.",
    chart: "Telas azuis por mês",
    months: ["jul", "ago", "set", "out", "nov", "dez"],
    chartTitle: "Desenhos, não registros",
    chartText: "O resultado vira gráfico, medidor e linha do tempo, montados com o que as ferramentas devolveram.",
    confirm: "Mover 3 arquivos para a Lixeira",
    approve: "Aprovar",
    notNow: "Agora não",
    confirmTitle: "Nada muda sem o seu sim",
    confirmText:
      "Aprovar uma lista libera aquela lista e nada mais. Arquivos vão para a Lixeira, e ajustes do Windows podem ser desfeitos.",
  },
  ai: {
    title: "Use a IA que você já paga",
    lead: "Entre com a sua própria conta. O OpenDoo não cobra nada e não fica no meio entre você e a sua IA.",
    via: "pelo",
    apiKey: "Chave de API",
    plan: "plano Pro",
    hours: "Últimas 5 horas",
    week: "Esta semana",
    left: "livre",
    usage: "Quanto do plano sobrou, lido direto do Claude Code, do Codex ou do Antigravity.",
  },
  privacy: {
    title: "Sem servidor, sem conta, sem telemetria",
    lead: "Abrir o OpenDoo não contata ninguém. A conversa vai só para a IA que você conectou, e o resto sai do seu PC apenas quando uma ação precisa.",
    facts: [
      ["Chaves no cofre do Windows", "Ficam no Gerenciador de Credenciais, nunca num arquivo solto."],
      [
        "Sua senha não vai para a IA",
        "Para saber se ela vazou, só 5 caracteres de um código tirado dela vão ao Have I Been Pwned.",
      ],
      ["O registro fica aqui", "Guarda o que rodou e por que falhou, nunca o que você escreveu. Não é enviado a ninguém."],
    ],
  },
  cta: {
    title: "Baixe e aperte a primeira tecla",
    version: "Versão",
    note: "O instalador ainda não tem assinatura digital: se o Windows avisar, clique em Mais informações e depois em Executar assim mesmo.",
  },
  footer: {
    license: "Código aberto, licença MIT.",
    trademarks: "O OpenDoo não é afiliado a OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor ou OpenRouter.",
    news: "Novidades",
    newsUrl: `${repo}/blob/main/CHANGELOG.md`,
    issue: "Relatar um problema",
    languages: "Idiomas",
  },
};

const es: Texts = {
  title: "OpenDoo: haz que la IA haga las cosas de verdad",
  description:
    "Una app gratis y de código abierto para Windows, con acciones listas que la IA que ya pagas hace en tu computadora, y pide permiso antes de cambiar cualquier cosa.",
  nav: { actions: "Acciones", how: "Cómo funciona", privacy: "Privacidad", download: "Descargar" },
  home: "OpenDoo, inicio",
  hero: {
    title: "Haz que la IA haga las cosas de verdad.",
    lead: "OpenDoo es una app para Windows con acciones listas que tu IA hace en tu computadora. Muestra lo que encontró en dibujos, no en párrafos, y pregunta antes de cambiar cualquier cosa.",
    download: "Descargar para Windows",
    code: "Código en GitHub",
    meta: "Gratis y de código abierto. Windows 10 y 11, en español, inglés y portugués.",
  },
  demo: {
    ask: "¿Por qué mi PC está lenta?",
    tool: "Leyendo procesador, memoria, discos y programas abiertos",
    verdict: "La memoria está al 87% y 12 programas se abren con Windows",
    verdictSub: "El procesador está al 23%: no es él.",
    memory: "Qué usa la memoria ahora",
    of: "de 16 GB",
    rows: [
      ["Chrome · 34 pestañas", "3,4 GB"],
      ["Teams", "1,6 GB"],
      ["Docker Desktop", "1,4 GB"],
      ["Windows y el resto", "7,1 GB"],
    ],
    startup: "Que no se abran con Windows",
    careful: "Cuidado",
    remove: "Quitar 3 del inicio",
    undo: "Se puede deshacer",
  },
  actions: {
    title: "51 acciones listas, una tecla cada una",
    lead: "Cada acción es un guion corto y revisado, con la lista de herramientas que puede usar. Junta las tuyas en colecciones y compártelas con un código.",
    categories: "Categorías",
  },
  how: {
    title: "Tú presionas, la IA lo hace, tú apruebas",
    tools: [
      "Leyendo procesador, memoria y discos",
      "Revisando bloqueos y pantallas azules",
      "Viendo la edad de los drivers",
      "Midiendo la velocidad de internet",
    ],
    toolsTitle: "Herramientas de verdad",
    toolsText: "La IA lee la PC, la red y los archivos con herramientas hechas para eso, no imitando clics en la pantalla.",
    chart: "Pantallas azules por mes",
    months: ["jul", "ago", "sep", "oct", "nov", "dic"],
    chartTitle: "Dibujos, no registros",
    chartText: "El resultado se vuelve gráfico, medidor y línea de tiempo, armados con lo que devolvieron las herramientas.",
    confirm: "Mover 3 archivos a la Papelera",
    approve: "Aprobar",
    notNow: "Ahora no",
    confirmTitle: "Nada cambia sin tu sí",
    confirmText:
      "Aprobar una lista permite esa lista y nada más. Los archivos van a la Papelera, y los ajustes de Windows se pueden deshacer.",
  },
  ai: {
    title: "Usa la IA que ya pagas",
    lead: "Entra con tu propia cuenta. OpenDoo no cobra nada y no se mete entre tú y tu IA.",
    via: "con",
    apiKey: "Clave de API",
    plan: "plan Pro",
    hours: "Últimas 5 horas",
    week: "Esta semana",
    left: "libre",
    usage: "Cuánto queda de tu plan, leído directo de Claude Code, Codex o Antigravity.",
  },
  privacy: {
    title: "Sin servidor, sin cuenta, sin telemetría",
    lead: "Abrir OpenDoo no contacta a nadie. La conversación va solo a la IA que conectaste, y lo demás sale de tu PC solo cuando una acción lo necesita.",
    facts: [
      ["Claves en la bóveda de Windows", "Se guardan en el Administrador de credenciales, nunca en un archivo suelto."],
      [
        "Tu contraseña no llega a la IA",
        "Para saber si se filtró, solo 5 caracteres de un código sacado de ella van a Have I Been Pwned.",
      ],
      ["El registro se queda aquí", "Guarda qué se ejecutó y por qué falló, nunca lo que escribiste. No se envía a nadie."],
    ],
  },
  cta: {
    title: "Descarga y presiona la primera tecla",
    version: "Versión",
    note: "El instalador todavía no tiene firma digital: si Windows te avisa, elige Más información y luego Ejecutar de todas formas.",
  },
  footer: {
    license: "Código abierto, licencia MIT.",
    trademarks: "OpenDoo no está afiliado a OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor ni OpenRouter.",
    news: "Novedades",
    newsUrl: `${repo}/blob/main/changelog/es.md`,
    issue: "Reportar un problema",
    languages: "Idiomas",
  },
};

export const texts: Record<Lang, Texts> = { en, pt, es };
export const repoUrl = repo;
