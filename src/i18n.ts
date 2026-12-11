export const langs = ["en", "pt", "es"] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = { en: "en", pt: "pt-BR", es: "es" };
export const langName: Record<Lang, string> = { en: "English", pt: "Português", es: "Español" };
export const path: Record<Lang, string> = { en: "/", pt: "/pt/", es: "/es/" };

const repo = "https://github.com/Brunovncs/opendoo";

const en = {
  title: "OpenDoo: your AI talks too much. Here, it works.",
  description:
    "Free, open source Windows app. Stop copying and pasting chatbot answers: here the AI you already pay for actually works on your PC, and only after you say so.",
  home: "OpenDoo, home",
  download: "Download",
  hero: {
    title: ["Your AI talks too much.", "Here, it works."],
    lead: "Stop copying and pasting chatbot answers. Here the AI actually works on your PC, and only after you say so.",
    download: "Download for Windows",
    github: "Read the code",
    news: "What's new in version",
    chips: ["Free", "Open source", "No account", "Windows 10 and 11"],
  },
  app: {
    nav: ["Home", "Store", "My actions", "History"],
    settings: "Settings",
    question: "What should we fix?",
    placeholder: "Tell me what's going on",
    examples: ["My computer is slow", "I got a message asking for a bank transfer", "The internet went down again"],
    quick: "Quick access",
    greet: ["Good evening", "Good morning", "Good afternoon"],
    allActions: "All your actions",
    recommended: "Recommended for you",
    seeStore: "See the store",
    model: "Default model",
    add: "Add",
    ask: "I got this on WhatsApp: “Your account will be blocked today. Settle it with a transfer at regulariza-conta.com”",
    tool: "Opening the link without running anything and checking when the site was created",
    verdict: "This is a scam",
    verdictSub: "The link imitates a bank and the site was created 3 days ago.",
    signsTitle: "The signs",
    signs: ["Asks for money in a hurry", "The link doesn't go to any bank's own site", "Domain registered on 12/04/2026"],
    next: "See if my passwords leaked",
  },
  story: {
    steps: [
      ["You press.", "Every key is a reviewed script with an exact list of what the AI may touch. No improvising."],
      ["The AI works.", "It measures your PC, network and files with real tools. You get charts, not essays."],
      ["You approve.", "Nothing changes without your yes. Deleted files go to the Recycle Bin. Windows tweaks come with undo."],
    ],
    ask: "Why is my PC slow?",
    tools: ["Reading processor, memory and disks", "Listing programs that open with Windows", "Checking crashes and blue screens"],
    verdict: "Memory is at 87% and 12 programs open with Windows",
    verdictSub: "The processor is at 23%: it isn't the culprit.",
    memory: "Using memory now",
    rows: [
      ["Chrome · 34 tabs", "3.4 GB"],
      ["Teams", "1.6 GB"],
      ["Windows and the rest", "7.1 GB"],
    ],
    startup: "Stop opening with Windows",
    careful: "Careful",
    remove: "Remove 3 from startup",
    done: "Done. You can undo this anytime.",
  },
  actions: {
    label: "ready-made actions. And the list keeps growing.",
    note: "Slow PC, scam texts, bad Wi-Fi, sketchy bills. Bundle your favorites into a collection and send it to whoever keeps calling you for tech support.",
  },
  ai: {
    title: "Bring the AI you already pay for.",
    lead: "Sign in with your own account. OpenDoo doesn't charge a cent and doesn't sit in the middle.",
    apiKey: "API key",
  },
  privacy: {
    statement: "No server. No account. No telemetry. We have nowhere to keep your data, and we don't want it.",
    facts: [
      ["Keys in the Windows vault", "In Credential Manager. Not in a .txt on your desktop."],
      ["Your password never reaches the AI", "Only 5 characters of a code derived from it go to Have I Been Pwned. The password stays with you."],
      ["The log stays here", "What ran and why it failed. Never what you wrote. It never leaves your PC."],
    ],
  },
  cta: {
    title: "Your PC won't fix itself.",
    version: "Version",
  },
  footer: {
    license: "Open source, MIT license.",
    trademarks: "OpenDoo is not affiliated with OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor or OpenRouter.",
    news: "What's new",
    newsUrl: `${repo}/blob/main/changelog/en.md`,
    issue: "Report a problem",
  },
};

type Texts = typeof en;

const pt: Texts = {
  title: "OpenDoo: sua IA fala demais. Aqui ela trabalha.",
  description:
    "App grátis e de código aberto para Windows. Chega de copiar e colar resposta de chatbot: aqui a IA que você já paga mexe no seu PC de verdade, e só depois que você deixa.",
  home: "OpenDoo, início",
  download: "Baixar",
  hero: {
    title: ["Sua IA fala demais.", "Aqui ela trabalha."],
    lead: "Chega de copiar e colar resposta de chatbot. Aqui a IA mexe no seu PC de verdade, e só depois que você deixa.",
    download: "Baixar para Windows",
    github: "Ver o código",
    news: "Novidades da versão",
    chips: ["Grátis", "Código aberto", "Sem conta", "Windows 10 e 11"],
  },
  app: {
    nav: ["Início", "Loja", "Minhas ações", "Histórico"],
    settings: "Configurações",
    question: "O que vamos resolver?",
    placeholder: "Conte o que está acontecendo",
    examples: ["Meu computador está lento", "Recebi uma mensagem pedindo PIX", "A internet caiu de novo"],
    quick: "Acesso rápido",
    greet: ["Boa noite", "Bom dia", "Boa tarde"],
    allActions: "Todas as suas ações",
    recommended: "Recomendadas para você",
    seeStore: "Ver a loja",
    model: "Modelo padrão",
    add: "Adicionar",
    ask: "Recebi isso no WhatsApp: “Seu CPF será bloqueado hoje. Regularize pelo PIX em regulariza-cpf.com”",
    tool: "Abrindo o link sem rodar nada e vendo quando o site foi criado",
    verdict: "É golpe",
    verdictSub: "O link imita um banco e o site foi criado há 3 dias.",
    signsTitle: "Os sinais",
    signs: ["Pede PIX com pressa", "O link não leva ao site de nenhum banco", "Domínio registrado em 04/12/2026"],
    next: "Ver se minhas senhas vazaram",
  },
  story: {
    steps: [
      ["Você aperta.", "Cada tecla é um roteiro revisado, com a lista exata do que a IA pode tocar. Nada de improviso."],
      ["A IA trabalha.", "Ela mede o PC, a rede e os arquivos com ferramentas de verdade. E entrega gráfico, não redação."],
      ["Você aprova.", "Nada muda sem o seu sim. Arquivo apagado vai para a Lixeira. Ajuste do Windows tem desfazer."],
    ],
    ask: "Por que meu PC está lento?",
    tools: ["Lendo processador, memória e discos", "Listando o que abre com o Windows", "Conferindo travamentos e telas azuis"],
    verdict: "A memória está em 87% e 12 programas abrem com o Windows",
    verdictSub: "O processador está em 23%: não é ele.",
    memory: "Usando a memória agora",
    rows: [
      ["Chrome · 34 abas", "3,4 GB"],
      ["Teams", "1,6 GB"],
      ["Windows e o resto", "7,1 GB"],
    ],
    startup: "Deixar de abrir com o Windows",
    careful: "Cuidado",
    remove: "Tirar 3 da inicialização",
    done: "Pronto. Dá para desfazer quando quiser.",
  },
  actions: {
    label: "ações prontas. E a lista só cresce.",
    note: "PC lento, golpe no WhatsApp, Wi-Fi ruim, boleto suspeito. Junte as suas favoritas numa coleção e mande para quem vive te pedindo ajuda com o computador.",
  },
  ai: {
    title: "Traga a IA que você já paga.",
    lead: "Entre com a sua própria conta. O OpenDoo não cobra um centavo e não fica no meio.",
    apiKey: "Chave de API",
  },
  privacy: {
    statement: "Sem servidor. Sem conta. Sem telemetria. Não temos onde guardar os seus dados, nem queremos.",
    facts: [
      ["Chaves no cofre do Windows", "No Gerenciador de Credenciais. Não num .txt na área de trabalho."],
      ["Sua senha não vai para a IA", "Só 5 caracteres de um código tirado dela vão ao Have I Been Pwned. A senha fica com você."],
      ["O registro fica aqui", "O que rodou e por que falhou. Nunca o que você escreveu. Não sai do seu PC."],
    ],
  },
  cta: {
    title: "Seu PC não vai se consertar sozinho.",
    version: "Versão",
  },
  footer: {
    license: "Código aberto, licença MIT.",
    trademarks: "O OpenDoo não é afiliado a OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor ou OpenRouter.",
    news: "Novidades",
    newsUrl: `${repo}/blob/main/CHANGELOG.md`,
    issue: "Relatar um problema",
  },
};

const es: Texts = {
  title: "OpenDoo: tu IA habla demasiado. Aquí, trabaja.",
  description:
    "App gratis y de código abierto para Windows. Basta de copiar y pegar respuestas de chatbot: aquí la IA que ya pagas trabaja de verdad en tu PC, y solo después de que lo permitas.",
  home: "OpenDoo, inicio",
  download: "Descargar",
  hero: {
    title: ["Tu IA habla demasiado.", "Aquí, trabaja."],
    lead: "Basta de copiar y pegar respuestas de chatbot. Aquí la IA trabaja de verdad en tu PC, y solo después de que lo permitas.",
    download: "Descargar para Windows",
    github: "Ver el código",
    news: "Novedades de la versión",
    chips: ["Gratis", "Código abierto", "Sin cuenta", "Windows 10 y 11"],
  },
  app: {
    nav: ["Inicio", "Tienda", "Mis acciones", "Historial"],
    settings: "Configuración",
    question: "¿Qué resolvemos?",
    placeholder: "Cuéntame qué está pasando",
    examples: ["Mi computadora está lenta", "Recibí un mensaje pidiendo una transferencia", "Se cayó el internet otra vez"],
    quick: "Acceso rápido",
    greet: ["Buenas noches", "Buenos días", "Buenas tardes"],
    allActions: "Todas tus acciones",
    recommended: "Recomendadas para ti",
    seeStore: "Ver la tienda",
    model: "Modelo predeterminado",
    add: "Agregar",
    ask: "Me llegó esto por WhatsApp: “Tu cuenta será bloqueada hoy. Regulariza con una transferencia en regulariza-cuenta.com”",
    tool: "Abriendo el enlace sin ejecutar nada y viendo cuándo se creó el sitio",
    verdict: "Es una estafa",
    verdictSub: "El enlace imita a un banco y el sitio se creó hace 3 días.",
    signsTitle: "Las señales",
    signs: ["Pide dinero con prisa", "El enlace no lleva al sitio de ningún banco", "Dominio registrado el 04/12/2026"],
    next: "Ver si mis contraseñas se filtraron",
  },
  story: {
    steps: [
      ["Tú presionas.", "Cada tecla es un guion revisado, con la lista exacta de lo que la IA puede tocar. Nada de improvisar."],
      ["La IA trabaja.", "Mide la PC, la red y los archivos con herramientas de verdad. Te da gráficos, no redacciones."],
      ["Tú apruebas.", "Nada cambia sin tu sí. Lo que se borra va a la Papelera. Los ajustes de Windows se pueden deshacer."],
    ],
    ask: "¿Por qué mi PC está lenta?",
    tools: ["Leyendo procesador, memoria y discos", "Viendo qué se abre con Windows", "Revisando bloqueos y pantallas azules"],
    verdict: "La memoria está al 87% y 12 programas se abren con Windows",
    verdictSub: "El procesador está al 23%: no es él.",
    memory: "Usando la memoria ahora",
    rows: [
      ["Chrome · 34 pestañas", "3,4 GB"],
      ["Teams", "1,6 GB"],
      ["Windows y el resto", "7,1 GB"],
    ],
    startup: "Que no se abran con Windows",
    careful: "Cuidado",
    remove: "Quitar 3 del inicio",
    done: "Listo. Se puede deshacer cuando quieras.",
  },
  actions: {
    label: "acciones listas. Y la lista sigue creciendo.",
    note: "PC lenta, estafas por WhatsApp, Wi-Fi malo, facturas sospechosas. Junta tus favoritas en una colección y mándala a quien siempre te pide ayuda con la computadora.",
  },
  ai: {
    title: "Trae la IA que ya pagas.",
    lead: "Entra con tu propia cuenta. OpenDoo no cobra un centavo y no se mete en el medio.",
    apiKey: "Clave de API",
  },
  privacy: {
    statement: "Sin servidor. Sin cuenta. Sin telemetría. No tenemos dónde guardar tus datos, ni los queremos.",
    facts: [
      ["Claves en la bóveda de Windows", "En el Administrador de credenciales. No en un .txt en el escritorio."],
      ["Tu contraseña no llega a la IA", "Solo 5 caracteres de un código sacado de ella van a Have I Been Pwned. La contraseña se queda contigo."],
      ["El registro se queda aquí", "Qué se ejecutó y por qué falló. Nunca lo que escribiste. No sale de tu PC."],
    ],
  },
  cta: {
    title: "Tu PC no se va a arreglar sola.",
    version: "Versión",
  },
  footer: {
    license: "Código abierto, licencia MIT.",
    trademarks: "OpenDoo no está afiliado a OpenAI, Google, Anthropic, GitHub, Microsoft, Cursor ni OpenRouter.",
    news: "Novedades",
    newsUrl: `${repo}/blob/main/changelog/es.md`,
    issue: "Reportar un problema",
  },
};

export const texts: Record<Lang, Texts> = { en, pt, es };
export const repoUrl = repo;
