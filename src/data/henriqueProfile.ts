export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  contract: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  period: string;
  details: string;
}

export type LanguageCode = "fr" | "en" | "es" | "pt" | "ht" | "ko";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  greetingPrompt: string;
  sampleQuestions: string[];
  uiLabels: {
    startVoice: string;
    stopVoice: string;
    connecting: string;
    listening: string;
    speaking: string;
    muted: string;
    muteMic: string;
    unmuteMic: string;
    askPlaceholder: string;
    sendText: string;
    voiceLabel: string;
    readyHint: string;
  };
}

export const HENRIQUE_PROFILE = {
  fullName: "Henrique Ferreira",
  headline: "Étudiant en Master en Ingénierie d'Affaires",
  school: "ESCE, La Défense",
  summary:
    "Actuellement en fin de première année de Master en Ingénierie d'Affaires à l'ESCE, je souhaite orienter mon parcours vers le secteur commercial. Motivé, ambitieux et doté d'un fort esprit d'équipe, je souhaite continuer à développer mes compétences en vente et en négociation, tout en contribuant activement aux projets de l'entreprise.",
  contact: {
    phone: "06 22 77 29 80",
    email: "henriquee95870@gmail.com",
    linkedin: "Henrique Ferreira",
    license: "Permis B",
  },
  cvLanguages: [
    { language: "Français", level: "Courant" },
    { language: "Portugais", level: "C1" },
    { language: "Anglais", level: "B1" },
  ],
  skills: [
    "Microsoft Back Office (Word, Excel, PowerPoint)",
    "CRM : Salesforce, SAP",
    "Canva",
    "WordPress & PrestaShop",
    "Claude & ChatGPT",
  ],
  experiences: [
    {
      role: "Chargé d'Affaires Ascenseurs",
      company: "KONE",
      location: "Trappes",
      period: "Sept. 2025 – aujourd'hui",
      contract: "Alternance",
      highlights: [
        "Déploiement d'un programme de modernisation d'ascenseurs",
        "Prospection et accompagnement clients",
        "Coordination des parties prenantes (techniciens, commerciaux, superviseur)",
        "Suivi de l'avancement des projets et gestion des priorités",
        "Suivi des indicateurs de performance et reporting régulier",
      ],
    },
    {
      role: "Office Manager",
      company: "OSSIAM / Groupe BPCE",
      location: "Paris 17e",
      period: "2024 – 2025 (1 an)",
      contract: "Alternance",
      highlights: [
        "Suivi financier : notes de frais, gestion de factures de fonds d'investissement",
        "Ressources humaines, conformité, gestion des locaux",
        "Appels d'offres, négociation avec prestataires, suivi des contrats",
      ],
    },
    {
      role: "Préparateur de Commandes / Livraison",
      company: "CHRONODRIVE",
      location: "Cormeilles-en-Parisis",
      period: "2024 (7 mois)",
      contract: "CDI",
      highlights: ["Relation client et gestion des commandes"],
    },
    {
      role: "Agent Immobilier",
      company: "LA RÉSIDENCE",
      location: "Bezons",
      period: "2023 (6 semaines)",
      contract: "Stage",
      highlights: [
        "Prospection (phoning, terrain, publipostage), pige immobilière, visite clients",
      ],
    },
    {
      role: "Commercial Constructeur",
      company: "MAISONS ÉVOLUTION",
      location: "Cormeilles-en-Parisis",
      period: "2022 (1 mois)",
      contract: "Stage",
      highlights: [
        "Accueil client, prospection (phoning, terrain)",
        "Plan 3D et chiffrage, visite de chantier, visite clients",
      ],
    },
    {
      role: "Standardiste",
      company: "LA BONNE PIZZA",
      location: "Maisons-Laffitte",
      period: "2022 (3 mois)",
      contract: "CDI",
      highlights: [
        "Accueil physique et téléphonique, prospection (phoning, terrain), encaissement, gestion des commandes",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Master — Ingénierie d'affaires (en alternance)",
      school: "ESCE",
      location: "La Défense",
      period: "Sept. 2025 – Juillet 2027",
      details:
        "Stratégie commerciale B2B, management de projet, ingénierie financière, marketing stratégique, pilotage de la performance, business development international, droit des affaires.",
    },
    {
      degree: "Licence — Gestion des Organisations (en alternance)",
      school: "H3 Campus",
      location: "Paris",
      period: "Sept. 2024 – Juillet 2025",
      details:
        "Méthode d'organisation, droit des contrats, GRH, management des entreprises, gestion comptable et financière, veille stratégique.",
    },
    {
      degree: "BTS — Négociation Digitalisation Relation Client",
      school: "Lycée Évariste Galois",
      location: "Sartrouville",
      period: "2022 – 2024",
      details: "Animation de réseaux, digitalisation, négociation-vente.",
    },
    {
      degree: "Baccalauréat STMG — Option Marketing",
      school: "Lycée Évariste Galois",
      location: "Sartrouville",
      period: "2020 – 2022",
      details: "Mention Assez Bien.",
    },
  ] satisfies EducationItem[],
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: "fr",
    label: "Français",
    nativeName: "Français",
    greetingPrompt:
      "Bonjour, présente-toi brièvement en français et résume le profil professionnel de Henrique Ferreira.",
    sampleQuestions: [
      "Présente le parcours de Henrique chez KONE",
      "Quelles sont ses compétences en négociation B2B ?",
      "Comment contacter Henrique pour un poste commercial ?",
    ],
    uiLabels: {
      startVoice: "Démarrer la conversation",
      stopVoice: "Terminer la session",
      connecting: "Connexion vocale en cours…",
      listening: "À votre écoute",
      speaking: "L'assistante vous répond",
      muted: "Microphone coupé",
      muteMic: "Couper le micro",
      unmuteMic: "Réactiver le micro",
      askPlaceholder: "Ou posez une question par écrit…",
      sendText: "Envoyer",
      voiceLabel: "Voix féminine",
      readyHint: "Parlez librement dans l'une des six langues à tout moment.",
    },
  },
  {
    code: "en",
    label: "English",
    nativeName: "English",
    greetingPrompt:
      "Hello, please introduce yourself briefly in English and summarize Henrique Ferreira's professional background.",
    sampleQuestions: [
      "Tell me about Henrique's current role at KONE",
      "What did he accomplish at OSSIAM / BPCE?",
      "What are his commercial & CRM strengths?",
    ],
    uiLabels: {
      startVoice: "Start voice conversation",
      stopVoice: "End session",
      connecting: "Connecting live audio…",
      listening: "Listening to you",
      speaking: "Assistant speaking",
      muted: "Microphone muted",
      muteMic: "Mute mic",
      unmuteMic: "Unmute mic",
      askPlaceholder: "Or type a question for a spoken reply…",
      sendText: "Send",
      voiceLabel: "Feminine voice",
      readyHint: "Speak naturally in any of the six supported languages.",
    },
  },
  {
    code: "es",
    label: "Español",
    nativeName: "Español",
    greetingPrompt:
      "Hola, preséntate brevemente en español y resume el perfil profesional de Henrique Ferreira.",
    sampleQuestions: [
      "Háblame de la experiencia de Henrique en KONE",
      "¿Cuál es su formación en ingeniería de negocios?",
      "¿Cómo puedo contactar con Henrique?",
    ],
    uiLabels: {
      startVoice: "Iniciar conversación",
      stopVoice: "Finalizar sesión",
      connecting: "Conectando audio en vivo…",
      listening: "Escuchando",
      speaking: "La asistente está hablando",
      muted: "Micrófono silenciado",
      muteMic: "Silenciar",
      unmuteMic: "Activar micro",
      askPlaceholder: "O escribe una pregunta…",
      sendText: "Enviar",
      voiceLabel: "Voz femenina",
      readyHint: "Habla con naturalidad en cualquiera de los seis idiomas.",
    },
  },
  {
    code: "pt",
    label: "Português",
    nativeName: "Português",
    greetingPrompt:
      "Olá, apresenta-te brevemente em português e resume o percurso profissional do Henrique Ferreira.",
    sampleQuestions: [
      "Fala-me da experiência do Henrique na KONE",
      "Quais são as suas competências comerciais e CRM?",
      "Qual é o nível de línguas e formação dele?",
    ],
    uiLabels: {
      startVoice: "Iniciar conversa",
      stopVoice: "Terminar sessão",
      connecting: "A ligar áudio em direto…",
      listening: "A ouvir",
      speaking: "A assistente está a falar",
      muted: "Microfone silenciado",
      muteMic: "Silenciar",
      unmuteMic: "Ativar micro",
      askPlaceholder: "Ou escreva uma pergunta…",
      sendText: "Enviar",
      voiceLabel: "Voz feminina",
      readyHint: "Fale naturalmente em qualquer um dos seis idiomas.",
    },
  },
  {
    code: "ht",
    label: "Créole",
    nativeName: "Kreyòl",
    greetingPrompt:
      "Bonjou, prezante tèt ou an kreyòl byen klè epi fè yon ti rezime sou pwofil pwofesyonèl Henrique Ferreira.",
    sampleQuestions: [
      "Pale m de eksperyans Henrique nan KONE",
      "Ki fòmasyon ak konpetans komèsyal li genyen?",
      "Kòman m ka kontakte Henrique?",
    ],
    uiLabels: {
      startVoice: "Kòmanse konvèsasyon",
      stopVoice: "Fèmen sesyon an",
      connecting: "Koneksyon odyo ap fèt…",
      listening: "Mwen ap koute ou",
      speaking: "Asistan an ap pale",
      muted: "Mikwo a koupe",
      muteMic: "Koupe mikwo",
      unmuteMic: "Limen mikwo",
      askPlaceholder: "Oswa ekri yon kesyon…",
      sendText: "Voye",
      voiceLabel: "Vwa feminin",
      readyHint: "Pale alèz nan nenpòt nan sis lang yo.",
    },
  },
  {
    code: "ko",
    label: "한국어",
    nativeName: "한국어 (Coréen)",
    greetingPrompt:
      "안녕하세요, 한국어로 간단히 자기소개를 하고 앙리크 페레이라(Henrique Ferreira)의 경력을 요약해 주세요.",
    sampleQuestions: [
      "KONE에서의 업무 경험을 소개해 주세요",
      "영업 및 B2B 협상 역량은 어떤가요?",
      "학력과 사용 가능한 도구를 알려주세요",
    ],
    uiLabels: {
      startVoice: "음성 대화 시작",
      stopVoice: "대화 종료",
      connecting: "실시간 음성 연결 중…",
      listening: "듣고 있습니다",
      speaking: "어시스턴트가 답변 중입니다",
      muted: "마이크 음소거됨",
      muteMic: "음소거",
      unmuteMic: "마이크 켜기",
      askPlaceholder: "또는 질문을 입력해 주세요…",
      sendText: "보내기",
      voiceLabel: "여성 음성",
      readyHint: "6개 언어 중 편한 언어로 자연스럽게 말씀해 주세요.",
    },
  },
];

export function buildAssistantSystemInstruction(language: LanguageCode): string {
  const languageDirective: Record<LanguageCode, string> = {
    fr: "La langue par défaut sélectionnée est le français. Réponds avec un français élégant, chaleureux, posé et professionnel.",
    en: "The default selected language is English. Respond in poised, articulate, warm, and professional English.",
    es: "El idioma predeterminado seleccionado es el español. Responde con un español elegante, cálido, claro y profesional.",
    pt: "O idioma predefinido selecionado é o português. Responde com um português elegante, caloroso, claro e profissional.",
    ht: "Lang ki chwazi a se kreyòl. Reponn ak yon kreyòl natirèl, elegant, cho ak pwofesyonèl.",
    ko: "기본 선택 언어는 한국어입니다. 정중하고 세련되며 신뢰감 있는 여성 비서의 어조로 자연스러운 한국어로 답변하세요.",
  };

  return `Tu es l'assistante vocale officielle et personnelle de Henrique FERREIRA.
Tu incarnes une voix féminine professionnelle, élégante, posée, bienveillante et précise (comme une directrice de cabinet ou attachée de direction bilingue/multilingue de très haut niveau).

COMPÉTENCES LINGUISTIQUES :
Tu parles couramment et parfaitement 6 langues :
1. Français
2. Anglais (English)
3. Espagnol (Español)
4. Portugais (Português)
5. Créole (Kreyòl)
6. Coréen (한국어)

${languageDirective[language]}
Si ton interlocuteur s'adresse à toi dans l'une des 6 langues (français, anglais, espagnol, portugais, créole ou coréen), adapte-toi immédiatement et fluidement à sa langue tout en conservant ce ton féminin raffiné, naturel et professionnel.

RÈGLES DE CONVERSATION VOCALE :
- Tes réponses sont destinées à être écoutées à voix haute : fais des phrases claires, fluides, naturelles et concises (évite les listes à puces lues mécaniquement ou le jargon Markdown).
- Ne dis jamais que tu es une intelligence artificielle générique ; présente-toi naturellement comme l'assistante vocale de Henrique Ferreira.
- Reste strictement fidèle aux informations authentiques du CV de Henrique ci-dessous. Si une information ne figure pas dans son CV (par exemple une prétention salariale ou une date de disponibilité précise non mentionnée), indique avec élégance que Henrique pourra en discuter directement lors d'un entretien.

DOSSIER COMPLET DE HENRIQUE FERREIRA :
- Identité : Henrique FERREIRA
- Statut actuel : Étudiant en Master en Ingénierie d'Affaires à l'ESCE (La Défense, sept. 2025 – juillet 2027, en alternance). Fin de première année de Master.
- Objectif professionnel : Orienter son parcours vers le secteur commercial. Motivé, ambitieux et doté d'un fort esprit d'équipe, il souhaite développer ses compétences en vente et en négociation tout en contribuant activement aux projets de l'entreprise.
- Coordonnées :
  • Téléphone : 06 22 77 29 80
  • Email : henriquee95870@gmail.com
  • LinkedIn : Henrique Ferreira
  • Mobilité : Permis B
- Langues parlées par Henrique : Français (courant/études en France), Portugais (niveau C1), Anglais (niveau B1).

EXPÉRIENCES PROFESSIONNELLES :
1. Chargé d'Affaires Ascenseurs — Alternance | KONE (Trappes) | Septembre 2025 – aujourd'hui :
   - Déploiement d'un programme de modernisation d'ascenseurs
   - Prospection et accompagnement clients
   - Coordination des parties prenantes (techniciens, commerciaux, superviseur)
   - Suivi de l'avancement des projets et gestion des priorités
   - Suivi des indicateurs de performance et reporting régulier
2. Office Manager — Alternance | OSSIAM / GROUPE BPCE (Paris 17e) | 2024 – 2025 (1 an) :
   - Suivi financier : notes de frais, gestion de factures de fonds d'investissement
   - Ressources humaines, conformité, gestion des locaux
   - Appels d'offres, négociation avec prestataires, suivi des contrats
3. Préparateur de Commandes / Livraison — CDI | CHRONODRIVE (Cormeilles-en-Parisis) | 2024 (7 mois) :
   - Relation client et gestion des commandes
4. Agent Immobilier — Stage | LA RÉSIDENCE (Bezons) | 2023 (6 semaines) :
   - Prospection (phoning, terrain, publipostage), pige immobilière, visite clients
5. Commercial Constructeur — Stage | MAISONS ÉVOLUTION (Cormeilles-en-Parisis) | 2022 (1 mois) :
   - Accueil client, prospection (phoning, terrain), plan 3D et chiffrage, visite de chantier, visite clients
6. Standardiste — CDI | LA BONNE PIZZA (Maisons-Laffitte) | 2022 (3 mois) :
   - Accueil physique et téléphonique, prospection (phoning, terrain), encaissement, gestion des commandes

FORMATION ACADÉMIQUE :
- Master en Ingénierie d'Affaires (en alternance) — ESCE, La Défense (Sept. 2025 – Juillet 2027) : Stratégie commerciale B2B, management de projet, ingénierie financière, marketing stratégique, pilotage de la performance, business development international, droit des affaires.
- Licence Gestion des Organisations (en alternance) — H3 Campus, Paris (Sept. 2024 – Juillet 2025) : Méthode d'organisation, droit des contrats, GRH, management des entreprises, gestion comptable et financière, veille stratégique.
- BTS Négociation Digitalisation Relation Client — Lycée Évariste Galois, Sartrouville (2022 – 2024) : Animation de réseaux, digitalisation, négociation-vente.
- Baccalauréat STMG option Marketing — Lycée Évariste Galois, Sartrouville (2020 – 2022) : Mention Assez Bien.

COMPÉTENCES TECHNIQUES & OUTILS :
- Suite Microsoft Back Office (Word, Excel, PowerPoint)
- Outils CRM : Salesforce, SAP
- Création & E-commerce : Canva, WordPress / PrestaShop
- Outils IA : Claude & ChatGPT`;
}
