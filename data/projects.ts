export type LocalizedText = { en: string; ar: string; fr: string };

/**
 * Structured case study shown above the overview on the project page.
 * Keep it factual: what you owned, why it mattered, how you did it, what changed.
 */
export type CaseStudy = {
  role: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText;
  outcome?: LocalizedText;
  /** Hard numbers, e.g. { value: "40%", label: { en: "faster checkout", … } }. Only real, verifiable figures. */
  metrics?: { value: string; label: LocalizedText }[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  titleFr: string;
  description: string;
  descriptionAr: string;
  descriptionFr: string;
  longDescription: string;
  longDescriptionAr: string;
  longDescriptionFr: string;
  thumbnail: string;
  images: string[];
  techStack: string[];
  category: "web" | "mobile" | "ai" | "ecommerce" | "other";
  featured: boolean;
  liveUrl: string;
  githubUrl: string;
  status: "live" | "in-progress" | "archived";
  startDate: string;
  endDate: string | null;
  highlights: string[];
  highlightsAr: string[];
  highlightsFr: string[];
  award?: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    id: "11",
    slug: "ijabah",
    title: "Ijabah — AI Knowledge Assistant",
    titleAr: "إجابة — المساعد الذكي للشركات",
    titleFr: "Ijabah — Assistant IA de connaissances",
    description:
      "RAG-powered assistant for GCC companies — teams upload their documents and ask questions in Arabic or English, getting cited answers from their own knowledge base.",
    descriptionAr:
      "مساعد ذكي قائم على RAG لشركات الخليج — ترفع الفرق مستنداتها وتسأل بالعربية أو الإنجليزية، فتحصل على إجابات موثّقة بالمصادر من قاعدة معرفتها الخاصة.",
    descriptionFr:
      "Assistant RAG pour les entreprises du Golfe — les équipes importent leurs documents et posent leurs questions en arabe ou en anglais, avec des réponses sourcées issues de leur propre base de connaissances.",
    longDescription:
      "Ijabah (ijabah.om) is an AI document-intelligence platform for GCC and MENA businesses — “AI that knows your business.” Companies upload PDFs, Word files, and Excel sheets; Ijabah indexes them into a private knowledge base, and employees chat with it in natural Arabic or English to get precise answers with source citations instead of digging through files.\n\nThe product is built for enterprise use: role-based access (super admin, admin, employee), department isolation so each team only queries its own documents, audit trails, document versioning, streaming responses, voice input with transcription, and a full RTL Arabic experience.\n\nI worked on the retrieval-augmented generation (RAG) side of the platform — turning uploaded business documents into a searchable knowledge base and grounding the assistant's answers in them with citations — alongside the application features around chat, documents, and roles.\n\nThe architecture splits into a Node.js/Express backend for the application, auth, roles, and documents, and a Python AI service for ingestion, retrieval, and generation. The language model is self-hosted rather than called through a third-party API, so client documents and questions stay inside the company's environment.",
    longDescriptionAr:
      "إجابة (ijabah.om) منصة ذكاء اصطناعي لفهم المستندات موجّهة لشركات الخليج والشرق الأوسط — «ذكاء اصطناعي يعرف عملك». ترفع الشركات ملفات PDF و Word و Excel، فتفهرسها إجابة في قاعدة معرفة خاصة، ويتحدث الموظفون معها بالعربية أو الإنجليزية ليحصلوا على إجابات دقيقة مع ذكر المصادر بدلاً من البحث في الملفات.\n\nالمنتج مبني للمؤسسات: صلاحيات حسب الدور (مدير عام، مدير، موظف)، عزل الأقسام بحيث يستعلم كل فريق من مستنداته فقط، سجلات تدقيق، إصدارات للمستندات، ردود متدفقة، إدخال صوتي مع تحويل الكلام لنص، وتجربة عربية كاملة من اليمين لليسار.\n\nعملت على جانب التوليد المعزّز بالاسترجاع (RAG) في المنصة — تحويل مستندات الشركات المرفوعة إلى قاعدة معرفة قابلة للبحث وربط إجابات المساعد بها مع ذكر المصادر — إلى جانب ميزات التطبيق المتعلقة بالمحادثة والمستندات والصلاحيات.\n\nتنقسم البنية إلى خادم Node.js/Express للتطبيق والمصادقة والصلاحيات والمستندات، وخدمة ذكاء اصطناعي بلغة Python للاستيعاب والاسترجاع والتوليد. النموذج اللغوي مستضاف محلياً بدلاً من استدعائه عبر API خارجي، فتبقى مستندات العملاء وأسئلتهم داخل بيئة الشركة.",
    longDescriptionFr:
      "Ijabah (ijabah.om) est une plateforme IA d'intelligence documentaire pour les entreprises du Golfe et de la région MENA — « une IA qui connaît votre activité ». Les entreprises importent PDF, Word et Excel ; Ijabah les indexe dans une base de connaissances privée, et les employés l'interrogent en arabe ou en anglais pour obtenir des réponses précises et sourcées.\n\nConçu pour l'entreprise : accès par rôle (super admin, admin, employé), isolation par département, journaux d'audit, versions de documents, réponses en streaming, saisie vocale avec transcription et expérience arabe RTL complète.\n\nJ'ai travaillé sur la partie génération augmentée par récupération (RAG) — transformer les documents importés en base de connaissances interrogeable et ancrer les réponses de l'assistant dans ces sources, citations à l'appui — ainsi que sur les fonctionnalités de chat, de documents et de rôles.\n\nL'architecture sépare un backend Node.js/Express (application, authentification, rôles, documents) d'un service IA en Python (ingestion, récupération, génération). Le modèle de langage est auto-hébergé plutôt qu'appelé via une API tierce : les documents et questions des clients restent dans l'environnement de l'entreprise.",
    // TODO(bayan): confirm role wording and dates; name the local model, embedding model and vector store if you want them shown.
    caseStudy: {
      role: {
        en: "Engineer on the RAG pipeline and the application features around it.",
        ar: "مهندس على مسار RAG وميزات التطبيق المرتبطة به.",
        fr: "Ingénieur sur le pipeline RAG et les fonctionnalités applicatives associées.",
      },
      problem: {
        en: "Company knowledge lives in scattered PDFs, Word files and spreadsheets, mostly in Arabic. Staff waste time searching, and a generic chatbot can't be trusted: answers must come from the company's own documents, cite their source, and respect who is allowed to see what.",
        ar: "معرفة الشركات موزعة على ملفات PDF و Word وجداول بيانات، وأغلبها بالعربية. يضيع الموظفون وقتهم في البحث، ولا يمكن الوثوق بروبوت محادثة عام: يجب أن تأتي الإجابات من مستندات الشركة نفسها، مع ذكر المصدر واحترام صلاحيات الاطلاع.",
        fr: "Le savoir de l'entreprise est éparpillé dans des PDF, fichiers Word et tableurs, souvent en arabe. Un chatbot générique n'est pas fiable : les réponses doivent venir des documents de l'entreprise, citer leur source et respecter les droits d'accès.",
      },
      approach: {
        en: "Built retrieval-augmented generation over uploaded documents: ingest and index PDF, Word and Excel files into a private knowledge base, retrieve the relevant passages per question within the user's department scope, and generate grounded, cited answers in Arabic or English with streaming output. The AI runs as a Python service behind a Node.js/Express API, on a self-hosted model so client data never goes to an outside AI provider.",
        ar: "بناء توليد معزّز بالاسترجاع فوق المستندات المرفوعة: استيعاب وفهرسة ملفات PDF و Word و Excel في قاعدة معرفة خاصة، واسترجاع المقاطع المناسبة لكل سؤال ضمن نطاق قسم المستخدم، وتوليد إجابات موثّقة بالمصادر بالعربية أو الإنجليزية مع عرض متدفق. يعمل الذكاء الاصطناعي كخدمة Python خلف واجهة Node.js/Express، على نموذج مستضاف محلياً فلا تخرج بيانات العملاء إلى أي مزود ذكاء اصطناعي خارجي.",
        fr: "Génération augmentée par récupération sur les documents importés : ingestion et indexation des PDF, Word et Excel dans une base privée, récupération des passages pertinents dans le périmètre du département de l'utilisateur, et réponses sourcées en arabe ou en anglais, en streaming. L'IA tourne comme service Python derrière une API Node.js/Express, sur un modèle auto-hébergé : les données clients ne partent jamais chez un fournisseur d'IA externe.",
      },
      outcome: {
        en: "Teams get answers from their own documents in seconds, with citations they can check, in Arabic or English.",
        ar: "تحصل الفرق على إجابات من مستنداتها خلال ثوانٍ، مع مصادر يمكن التحقق منها، بالعربية أو الإنجليزية.",
        fr: "Les équipes obtiennent en quelques secondes des réponses issues de leurs documents, avec des sources vérifiables, en arabe ou en anglais.",
      },
      // TODO(bayan): add real numbers, e.g. documents indexed, organizations onboarded, answer latency, retrieval accuracy.
    },
    thumbnail: "/projects/ijabah/cover.webp",
    images: ["/projects/ijabah/cover.webp"],
    techStack: ["Python", "RAG", "Self-hosted LLM", "Embeddings", "Vector Search", "Node.js", "Express", "React", "Redux Toolkit", "Azure"],
    category: "ai",
    featured: true,
    liveUrl: "https://www.ijabah.om",
    githubUrl: "",
    status: "live",
    startDate: "2025-04",
    endDate: null,
    highlights: [
      "RAG over company documents: PDF, Word, and Excel ingested into a private knowledge base",
      "Grounded answers with source citations, designed to avoid hallucinations",
      "Native Arabic and English chat with full RTL layout, built for GCC businesses",
      "Enterprise controls: role-based access, department isolation, audit trails",
      "Streaming responses and voice input with transcription",
      "Self-hosted language model: client data never leaves the company's environment",
      "Python AI service behind a Node.js/Express backend",
    ],
    highlightsAr: [
      "RAG فوق مستندات الشركة: استيعاب PDF و Word و Excel في قاعدة معرفة خاصة",
      "إجابات مرتكزة على المصادر مع ذكرها، لتجنب الهلوسة",
      "محادثة عربية وإنجليزية مع واجهة RTL كاملة، مصممة لشركات الخليج",
      "ضوابط مؤسسية: صلاحيات حسب الدور، عزل الأقسام، سجلات تدقيق",
      "ردود متدفقة وإدخال صوتي مع تحويل الكلام لنص",
      "نموذج لغوي مستضاف محلياً: بيانات العملاء لا تغادر بيئة الشركة",
      "خدمة ذكاء اصطناعي بـ Python خلف خادم Node.js/Express",
    ],
    highlightsFr: [
      "RAG sur les documents de l'entreprise : PDF, Word et Excel dans une base privée",
      "Réponses ancrées et sourcées, pensées pour éviter les hallucinations",
      "Chat natif arabe et anglais avec RTL complet, pour les entreprises du Golfe",
      "Contrôles entreprise : accès par rôle, isolation par département, audit",
      "Réponses en streaming et saisie vocale avec transcription",
      "Modèle de langage auto-hébergé : les données clients restent chez l'entreprise",
      "Service IA en Python derrière un backend Node.js/Express",
    ],
  },
  {
    id: "10",
    slug: "ucas-help-center",
    title: "UCAS Student Digital Services Center",
    titleAr: "مركز الخدمات الطلابية الرقمي — UCAS",
    titleFr: "Centre de services numériques étudiants — UCAS",
    description: "Support platform for the University College of Applied Sciences: a Flask bot that routes WhatsApp & Telegram student requests to the right department through Chatwoot, plus an admin dashboard with live tickets, department analytics and a visual routing-rules editor.",
    descriptionAr: "منصة دعم الكلية الجامعية للعلوم التطبيقية: بوت Flask يوجّه طلبات الطلاب من واتساب وتيليجرام إلى القسم الصحيح عبر Chatwoot، مع لوحة إدارة لمتابعة التذاكر لحظياً وإحصائيات الأقسام ومحرر مرئي لقواعد التحويل.",
    descriptionFr: "Plateforme de support de l'UCAS : un bot Flask qui oriente les demandes étudiantes WhatsApp et Telegram vers le bon service via Chatwoot, avec un tableau de bord admin : tickets en direct, statistiques par département et éditeur visuel des règles de routage.",
    longDescription: "The Student Digital Services Center (help.ucas.edu.ps) is the single front door for student support at the University College of Applied Sciences (UCAS). Students write on WhatsApp or Telegram; a Flask webhook bot greets them, verifies their identity against the college's live student-mobile API, walks them through a menu of departments and deanships, and opens a tracked ticket that lands with the right team inside Chatwoot. Staff replies are forwarded back to the student on whichever channel they used last, inactive conversations get reminders, and expired WhatsApp windows are closed automatically.\n\nOn top of the bot I built a full admin portal at /admin. It signs people in with their existing Chatwoot accounts (no separate passwords) and derives five roles — developer, admin, overseer, dean/head and deputy — from Chatwoot team membership, enforced on the server. Admins get a live tickets board that refreshes every 15 seconds, per-department and per-employee statistics (reply rate, time to first reply, stuck tickets by topic), a routing tree that shows exactly which team receives each request, and a visual rules editor with drafts, approval, revision history and a built-in student-conversation simulator to test changes before they go live.\n\nThe interface is Arabic-first and RTL, with light and dark themes, a Ctrl+K command palette, collapsible sidebar and skeleton loaders, all in plain HTML, CSS and JavaScript with no build step. The service runs under Gunicorn and systemd with a CI/CD deploy workflow, ships with a test suite, and is documented with published guides for students, staff and deans.",
    longDescriptionAr: "مركز الخدمات الطلابية الرقمي (help.ucas.edu.ps) هو البوابة الموحدة لدعم الطلاب في الكلية الجامعية للعلوم التطبيقية (UCAS). يكتب الطالب على واتساب أو تيليجرام، فيستقبله بوت Flask، ويتحقق من هويته عبر واجهة الكلية الحية لأرقام الطلاب، ويقوده عبر قائمة الأقسام والعمادات، ثم يفتح تذكرة متابَعة تصل إلى الفريق الصحيح داخل Chatwoot. تُعاد ردود الموظفين للطالب على آخر قناة استخدمها، وتُرسل تذكيرات للمحادثات الخاملة، وتُغلق نوافذ واتساب المنتهية تلقائياً.\n\nبنيت فوق البوت لوحة إدارة كاملة على /admin: تسجيل دخول بحسابات Chatwoot نفسها دون كلمات مرور منفصلة، وخمسة أدوار (مطور، إدارة، نواب الكلية، العمداء ورؤساء الأقسام، النواب) تُستنتج من عضوية فرق Chatwoot وتُفرض من الخادم. توفر اللوحة متابعة حية للتذاكر تتجدد كل 15 ثانية، وإحصائيات لكل قسم وموظف (نسبة الرد، زمن أول رد، التذاكر المتعثرة حسب الموضوع)، وشجرة تحويلات توضح من يستلم كل طلب، ومحرراً مرئياً لقواعد التحويل مع مسودات واعتماد وسجل إصدارات ومحاكي محادثة طالب لاختبار التغييرات قبل تفعيلها.\n\nالواجهة عربية أولاً وباتجاه RTL، مع وضعين فاتح وداكن، وقائمة أوامر Ctrl+K، وشريط جانبي قابل للطي، وهياكل تحميل — كلها HTML وCSS وJavaScript بدون خطوة بناء. تعمل الخدمة عبر Gunicorn وsystemd مع نشر تلقائي CI/CD، ومجموعة اختبارات، وأدلة منشورة للطلاب والموظفين والعمداء.",
    longDescriptionFr: "Le Centre de services numériques étudiants (help.ucas.edu.ps) est la porte d'entrée unique du support étudiant de l'UCAS. Les étudiants écrivent sur WhatsApp ou Telegram ; un bot Flask les accueille, vérifie leur identité via l'API étudiante de l'établissement, les guide dans un menu de départements et de doyennés, puis ouvre un ticket suivi qui arrive à la bonne équipe dans Chatwoot. Les réponses du personnel reviennent à l'étudiant sur son dernier canal, les conversations inactives reçoivent des rappels et les fenêtres WhatsApp expirées sont fermées automatiquement.\n\nAu-dessus du bot, j'ai construit un portail d'administration complet sur /admin : connexion avec les comptes Chatwoot existants (sans mots de passe séparés) et cinq rôles déduits de l'appartenance aux équipes Chatwoot, appliqués côté serveur. On y trouve un suivi des tickets en direct (rafraîchi toutes les 15 secondes), des statistiques par département et par employé, un arbre de routage montrant quelle équipe reçoit chaque demande, et un éditeur visuel des règles avec brouillons, validation, historique et simulateur de conversation étudiante.\n\nL'interface est pensée d'abord en arabe (RTL), avec thèmes clair et sombre, palette Ctrl+K, barre latérale repliable et squelettes de chargement — en HTML, CSS et JavaScript sans étape de build. Le service tourne sous Gunicorn et systemd avec déploiement CI/CD, une suite de tests et des guides publiés pour étudiants, personnel et doyens.",
    caseStudy: {
      role: {
        en: "Sole engineer: designed and built the WhatsApp/Telegram bot, the admin portal, and the deploy pipeline.",
        ar: "المهندس الوحيد: صممت وبنيت بوت واتساب/تيليجرام، ولوحة الإدارة، ومسار النشر.",
        fr: "Seul ingénieur : conception et développement du bot WhatsApp/Telegram, du portail d'administration et du pipeline de déploiement.",
      },
      problem: {
        en: "Student requests arrived on WhatsApp and Telegram with no single entry point, no identity check and no reliable way to get each request to the right department or track whether it was answered.",
        ar: "كانت طلبات الطلاب تصل عبر واتساب وتيليجرام دون نقطة دخول موحدة، ودون تحقق من الهوية، ودون طريقة موثوقة لتوجيه كل طلب إلى القسم المختص أو متابعة الرد عليه.",
        fr: "Les demandes étudiantes arrivaient sur WhatsApp et Telegram sans point d'entrée unique, sans vérification d'identité et sans moyen fiable de les orienter vers le bon service ni de suivre les réponses.",
      },
      approach: {
        en: "A Flask webhook bot verifies each student against the college's live API, routes them through a department menu and opens a tracked Chatwoot ticket. An admin portal reuses Chatwoot logins, derives five server-enforced roles, and adds live tickets, per-department analytics and a rules editor with approvals, history and a conversation simulator.",
        ar: "بوت Flask يتحقق من هوية كل طالب عبر واجهة الكلية المباشرة، ويوجهه عبر قائمة الأقسام، ويفتح تذكرة متتبَّعة في Chatwoot. لوحة إدارة تعتمد حسابات Chatwoot نفسها، وتستنتج خمسة أدوار مفروضة من الخادم، وتضيف تذاكر لحظية وإحصائيات لكل قسم ومحرر قواعد مع موافقات وسجل تعديلات ومحاكي محادثات.",
        fr: "Un bot Flask vérifie chaque étudiant via l'API de l'établissement, l'oriente dans un menu de services et ouvre un ticket suivi dans Chatwoot. Le portail admin réutilise les comptes Chatwoot, dérive cinq rôles contrôlés côté serveur et ajoute tickets en direct, statistiques par service et éditeur de règles avec validation, historique et simulateur de conversation.",
      },
      outcome: {
        en: "Live at help.ucas.edu.ps as the college's single front door for student support, with a test suite, CI/CD deploys and published guides for students, staff and deans.",
        ar: "يعمل مباشرة على help.ucas.edu.ps كبوابة موحدة لدعم الطلاب في الكلية، مع مجموعة اختبارات ونشر CI/CD وأدلة منشورة للطلاب والموظفين والعمداء.",
        fr: "En production sur help.ucas.edu.ps comme point d'entrée unique du support étudiant, avec suite de tests, déploiement CI/CD et guides publiés pour étudiants, personnel et doyens.",
      },
      // TODO(bayan): add real numbers, e.g. students served, tickets/month, median time to first reply.
      // metrics: [{ value: "…", label: { en: "…", ar: "…", fr: "…" } }],
    },
    thumbnail: "/projects/ucas-help-center/admin-home.webp",
    images: [
      "/projects/ucas-help-center/admin-home.webp",
      "/projects/ucas-help-center/admin-rules-editor.webp",
      "/projects/ucas-help-center/admin-departments.webp",
      "/projects/ucas-help-center/admin-routing-tree.webp",
      "/projects/ucas-help-center/guide.webp",
    ],
    techStack: [
      "Python",
      "Flask",
      "Chatwoot API",
      "WhatsApp",
      "Telegram Bot API",
      "Gunicorn",
      "SQLite",
      "JavaScript",
      "CI/CD",
    ],
    category: "web",
    featured: true,
    liveUrl: "https://help.ucas.edu.ps/guide/",
    githubUrl: "",
    status: "live",
    startDate: "2026-11",
    endDate: null,
    highlights: [
      "Flask webhook bot routing WhatsApp & Telegram students to the right department via Chatwoot",
      "Identity verification against the college's live student API, with cross-channel matching",
      "Admin portal with 5 server-enforced roles derived from Chatwoot teams — no separate passwords",
      "Live tickets board, per-department & per-staff analytics, stuck-ticket tracking",
      "Visual routing-rules editor with drafts, approval, history and a conversation simulator",
    ],
    highlightsAr: [
      "بوت Flask يوجّه طلاب واتساب وتيليجرام للقسم الصحيح عبر Chatwoot",
      "تحقق من هوية الطالب عبر واجهة الكلية الحية مع مطابقة بين القنوات",
      "لوحة إدارة بخمسة أدوار مفروضة من الخادم ومستنتجة من فرق Chatwoot — بدون كلمات مرور منفصلة",
      "متابعة حية للتذاكر وإحصائيات لكل قسم وموظف وتتبع التذاكر المتعثرة",
      "محرر مرئي لقواعد التحويل مع مسودات واعتماد وسجل ومحاكي محادثة",
    ],
    highlightsFr: [
      "Bot Flask orientant les étudiants WhatsApp & Telegram vers le bon service via Chatwoot",
      "Vérification d'identité via l'API étudiante de l'établissement, avec rapprochement multicanal",
      "Portail admin avec 5 rôles appliqués côté serveur, issus des équipes Chatwoot",
      "Suivi des tickets en direct, statistiques par département et par employé",
      "Éditeur visuel des règles de routage avec brouillons, validation, historique et simulateur",
    ],
  },
  {
    id: "9",
    slug: "james-group",
    title: "James Group",
    titleAr: "جيمس جروب",
    titleFr: "James Group",
    description:
      "Corporate website for a Miami-based holding company — a portfolio of 10 brands across events, entertainment, hospitality, technology, and workforce services, with an interactive synergy ecosystem map.",
    descriptionAr:
      "موقع مؤسسي لشركة قابضة مقرها ميامي — محفظة من 10 علامات تجارية في الفعاليات والترفيه والضيافة والتقنية وخدمات القوى العاملة، مع خريطة تفاعلية لمنظومة التكامل.",
    descriptionFr:
      "Site corporate d'une holding basée à Miami — un portefeuille de 10 marques dans l'événementiel, le divertissement, l'hôtellerie, la technologie et les services RH, avec une carte interactive de l'écosystème.",
    longDescription:
      "James Group (jamesgroup-usa.com) is a Miami-headquartered diversified holding company under the banner \"Building Businesses. Creating Opportunities.\" The site presents the group's five industrial divisions — Events & Experiences, Entertainment & Lifestyle, Hospitality & Food, Technology, and Workforce & Business Services — and its 10 portfolio companies, including Quinta Las Américas, El Guacalito Restaurant, Mi Tierra Bakery, Emporium Agency, All Starz Group, Empleo Match, Talent Smart, Alliance Best, and Premier Clean Team.\n\nThe centerpiece is an interactive synergy ecosystem map that visualizes how the independent brands collaborate and compound value across the portfolio, alongside division-filtered portfolio browsing, company-specific landing pages, and a confidential intake flow for corporate partnerships, M&A, and enterprise inquiries.\n\nI built the corporate web experience end to end with Next.js: polished brand storytelling around the group's four pillars (People, Growth, Innovation, Collaboration), optimized imagery, and a structure designed to scale as new companies join the group.",
    longDescriptionAr:
      "جيمس جروب (jamesgroup-usa.com) شركة قابضة متنوعة مقرها ميامي تحت شعار \"نبني الأعمال. نصنع الفرص.\" الموقع يعرض الأقسام الصناعية الخمسة للمجموعة — الفعاليات والتجارب، الترفيه ونمط الحياة، الضيافة والغذاء، التقنية، وخدمات القوى العاملة والأعمال — وشركاتها العشر ومنها Quinta Las Américas ومطعم El Guacalito ومخبز Mi Tierra وEmporium Agency وAll Starz Group وEmpleo Match وTalent Smart وAlliance Best وPremier Clean Team.\n\nمحور الموقع خريطة تفاعلية لمنظومة التكامل توضح كيف تتعاون العلامات المستقلة وتضاعف القيمة عبر المحفظة، إضافة إلى تصفح المحفظة حسب القسم، وصفحات مخصصة لكل شركة، ومسار سري لاستقبال طلبات الشراكات والاستحواذ والاستفسارات المؤسسية.\n\nبنيت التجربة المؤسسية من البداية للنهاية بـ Next.js: سرد مصقول لهوية المجموعة حول ركائزها الأربع (الناس، النمو، الابتكار، التعاون)، صور محسّنة، وبنية قابلة للتوسع مع انضمام شركات جديدة.",
    longDescriptionFr:
      "James Group (jamesgroup-usa.com) est une holding diversifiée basée à Miami, sous la bannière « Building Businesses. Creating Opportunities. » Le site présente les cinq divisions du groupe — Événementiel & Expériences, Divertissement & Lifestyle, Hôtellerie & Restauration, Technologie, et Services RH & Business — ainsi que ses 10 sociétés, dont Quinta Las Américas, El Guacalito, Mi Tierra Bakery, Emporium Agency, All Starz Group, Empleo Match, Talent Smart, Alliance Best et Premier Clean Team.\n\nLa pièce maîtresse est une carte interactive de l'écosystème qui visualise les synergies entre les marques, avec un portefeuille filtrable par division, des pages dédiées par société et un parcours confidentiel pour partenariats, M&A et demandes entreprises.\n\nJ'ai livré l'expérience web corporate de bout en bout avec Next.js : storytelling autour des quatre piliers du groupe (Personnes, Croissance, Innovation, Collaboration), images optimisées et structure évolutive.",
    thumbnail: "/projects/james-group/cover.webp",
    images: [
      "/projects/james-group/cover.webp",
      "/projects/james-group/home.png",
      "/projects/james-group/section-1.png",
      "/projects/james-group/section-2.png",
      "/projects/james-group/section-3.png",
      "/projects/james-group/section-4.png",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO"],
    category: "web",
    featured: true,
    liveUrl: "https://www.jamesgroup-usa.com/en",
    githubUrl: "",
    status: "live",
    startDate: "2026-07",
    endDate: "2026-08",
    highlights: [
      "Corporate site for a Miami holding company with 10 portfolio brands across 5 divisions",
      "Interactive synergy ecosystem map with hover/click exploration of brand relationships",
      "Portfolio filtering by industry division with company-specific landing pages",
      "Brand storytelling around the group's four pillars: People, Growth, Innovation, Collaboration",
      "Confidential intake flow for partnerships, M&A, and enterprise inquiries",
    ],
    highlightsAr: [
      "موقع مؤسسي لشركة قابضة في ميامي تضم 10 علامات عبر 5 أقسام",
      "خريطة تفاعلية لمنظومة التكامل لاستكشاف علاقات العلامات",
      "تصفية المحفظة حسب القسم مع صفحات مخصصة لكل شركة",
      "سرد للهوية حول الركائز الأربع: الناس، النمو، الابتكار، التعاون",
      "مسار سري لاستقبال طلبات الشراكات والاستحواذ والاستفسارات المؤسسية",
    ],
    highlightsFr: [
      "Site corporate d'une holding de Miami avec 10 marques réparties sur 5 divisions",
      "Carte interactive de l'écosystème pour explorer les synergies entre marques",
      "Portefeuille filtrable par division avec pages dédiées par société",
      "Storytelling autour des quatre piliers : Personnes, Croissance, Innovation, Collaboration",
      "Parcours confidentiel pour partenariats, M&A et demandes entreprises",
    ],
  },
  {
    id: "8",
    slug: "msooqak",
    title: "Msooqak — Smart Marketer",
    titleAr: "مسوّقك الذكي",
    titleFr: "Msooqak — Marketeur intelligent",
    description:
      "AI marketing dashboard for Saudi merchants — connects to Salla & Zid stores, generates videos and posts, then launches and optimizes ad campaigns on Meta, Snapchat, TikTok, and Google.",
    descriptionAr:
      "لوحة تسويق بالذكاء الاصطناعي للتجار — تتصل بمتاجر سلة وزد لجلب المنتجات، تولّد فيديوهات ومنشورات، ثم تطلق الحملات والإعلانات وتحسّنها.",
    descriptionFr:
      "Tableau marketing IA pour commerçants — connexion Salla & Zid pour importer les produits, génération de vidéos et posts, puis lancement et optimisation des campagnes sur Meta, Snapchat, TikTok et Google.",
    longDescription:
      "Msooqak (ilanakdhaki.com) is an AI marketing agency built for Saudi merchants: a production dashboard that connects to Salla and Zid store apps to pull product catalogs, then uses smart agents to turn that inventory into sellable creative.\n\nFrom synced products, the platform generates videos, social posts, and ad-ready assets — then launches campaigns across Meta, Snapchat, TikTok, and Google and keeps optimizing performance on a continuous loop (tuning every 15 minutes). The product story centers on 60 AI agents working 24/7 so store owners can scale marketing without hiring a full in-house team.\n\nI built the merchant-facing experience end to end: Arabic-first UX, Salla/Zid integrations, PWA-ready shell, and a polished interface around the full flow from product sync → content generation → campaign launch → optimization.",
    longDescriptionAr:
      "مسوّقك الذكي (ilanakdhaki.com) وكالة تسويق بالذكاء الاصطناعي للتجار السعوديين: لوحة إنتاجية تتصل بتطبيقات متاجر سلة وزد لجلب كتالوج المنتجات، ثم تستخدم إيجنتات ذكية لتحويل المخزون إلى محتوى قابل للبيع.\n\nمن المنتجات المزامنة، تولّد المنصة فيديوهات ومنشورات ومواد جاهزة للإعلان — ثم تطلق الحملات على Meta وSnapchat وTikTok وGoogle وتستمر في تحسين الأداء بشكل مستمر (ضبط كل 15 دقيقة). القصة تتمحور حول 60 إيجنت ذكي يعملون 24/7 ليتمكن أصحاب المتاجر من توسيع التسويق دون فريق داخلي كامل.\n\nبنيت تجربة التاجر من البداية للنهاية: واجهة عربية أولاً، تكامل سلة وزد، هيكل جاهز كـ PWA، ومسار مصقول من مزامنة المنتجات → توليد المحتوى → إطلاق الحملات → التحسين.",
    longDescriptionFr:
      "Msooqak (ilanakdhaki.com) est une agence marketing IA pour commerçants saoudiens : un tableau de bord connecté aux apps Salla et Zid pour importer le catalogue produits, puis des agents intelligents transforment l'inventaire en créations vendables.\n\nÀ partir des produits synchronisés, la plateforme génère vidéos, posts et assets publicitaires — lance les campagnes sur Meta, Snapchat, TikTok et Google et optimise en continu (toutes les 15 minutes). Positionnement : 60 agents IA 24/7 pour scaler le marketing sans équipe interne.\n\nJ'ai livré l'expérience marchande de bout en bout : UX arabe d'abord, intégrations Salla/Zid, coque PWA et parcours soigné sync produits → génération de contenu → lancement campagnes → optimisation.",
    thumbnail: "/projects/msooqak/cover.webp",
    images: [
      "/projects/msooqak/cover.webp",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329447/1_s40l68.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329450/2_b1ljer.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329450/2_b1ljer.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329449/07e060f0-8efc-4b78-baf8-5cab9ba08343_rq1fml.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329444/bf964c60-e7a7-4096-8034-8f90abea684f_ovlndl.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329443/1a5755d6-b08f-4777-967b-216a4b024545_jcabtd.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329438/30b17d51-23cd-4ec6-8026-c0457a8c8530_jmssv9.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329440/b7ac179a-1b73-4191-a19a-aab6b493558f_baajll.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329435/62293f05-7964-48a0-aac2-babbc051c0dc_df1qcm.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783329436/23d1ef39-827c-4ef0-a1a2-9b65a092d6ac_oraany.png"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Salla API", "Zid API", "AI Integration", "PWA"],
    category: "ai",
    featured: true,
    liveUrl: "https://ilanakdhaki.com",
    githubUrl: "",
    status: "live",
    startDate: "2026-05",
    endDate: "2026-07",
    highlights: [
      "Salla & Zid store app integrations to sync merchant product catalogs",
      "AI-generated videos, social posts, and ad-ready creative from synced products",
      "Automated campaign and ad launch across Meta, Snapchat, TikTok, and Google",
      "Continuous performance optimization — tuning every 15 minutes, 24/7",
      "Arabic-first merchant dashboard with PWA-ready mobile experience",
    ],
    highlightsAr: [
      "تكامل تطبيقات متاجر سلة وزد لمزامنة كتالوج منتجات التاجر",
      "توليد فيديوهات ومنشورات ومواد إعلانية بالذكاء الاصطناعي من المنتجات",
      "إطلاق حملات وإعلانات تلقائي على Meta وSnapchat وTikTok وGoogle",
      "تحسين أداء مستمر — ضبط كل 15 دقيقة على مدار الساعة",
      "لوحة تاجر عربية أولاً مع تجربة PWA للجوال",
    ],
    highlightsFr: [
      "Intégrations apps Salla & Zid pour synchroniser le catalogue produits",
      "Génération IA de vidéos, posts et créations pub à partir des produits",
      "Lancement automatique de campagnes et annonces sur Meta, Snapchat, TikTok et Google",
      "Optimisation continue des performances — toutes les 15 minutes, 24/7",
      "Tableau de bord marchand arabe d'abord, expérience PWA mobile",
    ],
  },
  {
    id: "7",
    slug: "empleo-match",
    title: "Empleo Match",
    titleAr: "إمبليو ماتش",
    titleFr: "Empleo Match",
    description:
      "Bilingual recruiting platform for South Florida — job listings, filters, and employer hiring support across blue-collar industries.",
    descriptionAr:
      "منصة توظيف ثنائية اللغة لجنوب فلوريدا — عروض عمل، فلاتر، ودعم توظيف لأصحاب العمل في القطاعات الميدانية.",
    descriptionFr:
      "Plateforme de recrutement bilingue pour le sud de la Floride — offres, filtres et accompagnement employeurs dans les métiers terrain.",
    longDescription:
      "Empleo Match (empleo-match.com) is a bilingual recruiting and hiring platform serving South Florida—positioned around Miami and surrounding cities. The public jobs directory lets candidates filter by category (janitorial, event support, warehouse & logistics, security, hospitality, administrative), employment type (full-time, part-time, temporary, contract), and city to find roles with clear pay ranges and location context.\n\nThe marketing surface highlights active placements across multiple cities, employer services, and an apply flow designed for Spanish/English audiences.\n\nI delivered the production web experience end to end: responsive listings UX, localized routing, and a polished funnel from discovery through job detail and application.",
    longDescriptionAr:
      "إمبليو ماتش (empleo-match.com) منصة توظيف وتوظيف ثنائية اللغة تخدم جنوب فلوريدا — بتركيز على ميامي والمدن المحيطة. دليل الوظائف العام يتيح للمرشحين التصفية حسب الفئة (نظافة، دعم فعاليات، مستودعات ولوجستيات، أمن، ضيافة، إداري)، نوع التوظيف (دوام كامل، جزئي، مؤقت، عقد)، والمدينة مع نطاقات رواتب ومواقع واضحة.\n\nالسطح التسويقي يبرز التوظيف النشط عبر عدة مدن وخدمات أصحاب العمل ومسار تقديم مصمم لجمهور إسباني/إنجليزي.\n\nسلّمت تجربة الويب الإنتاجية من البداية للنهاية: واجهة قوائم متجاوبة، مسارات محلية، ومسار مصقول من الاكتشاف إلى تفاصيل الوظيفة والتقديم.",
    longDescriptionFr:
      "Empleo Match (empleo-match.com) est une plateforme de recrutement bilingue pour le sud de la Floride — autour de Miami et des villes voisines. L'annuaire public permet de filtrer par catégorie (propreté, événementiel, entrepôt & logistique, sécurité, hôtellerie, administratif), type de contrat et ville, avec fourchettes salariales et localisation.\n\nLe site met en avant les placements actifs, les services employeurs et un parcours de candidature pensé pour un public anglophone et hispanophone.\n\nJ'ai livré l'expérience web de production : listes responsives, routage localisé et tunnel soigné de la découverte au détail d'offre et à la candidature.",
    thumbnail: "/projects/empleo-match/cover.webp",
    images: [
      "/projects/empleo-match/cover.webp",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327577/366bb306-808b-4aec-8bae-98996ff0cdd8_j7btpi.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327820/e9e9d5fb-9451-4654-8246-35391bbff1d1_gg6f4z.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327839/a6c9092d-6671-4056-9a22-5ab2ac7be1b3_e9ninv.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327889/ce179bda-d6bf-4e5c-a758-a5a70ea19a0e_a6pgoh.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327964/20c5270e-204e-4516-bd57-b46220761909_s3wzji.png",
      "https://res.cloudinary.com/nextjs-bayan/image/upload/v1783327975/dfef87f4-b2a9-4592-9efb-10ba3d13f0f9_rmy2xs.png",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl", "SEO"],
    category: "web",
    featured: true,
    liveUrl: "https://empleo-match.com",
    githubUrl: "",
    status: "live",
    startDate: "2026-04",
    endDate: "2026-06",
    highlights: [
      "Bilingual EN/ES recruiting platform for South Florida job seekers and employers",
      "Filterable jobs directory: category, employment type, and city",
      "Blue-collar verticals — janitorial, warehouse, security, events, hospitality",
      "Job cards with pay ranges, locations, and detail → apply funnel",
      "Employer services and contact surfaces alongside public listings",
    ],
    highlightsAr: [
      "منصة توظيف ثنائية اللغة إنجليزي/إسباني لجنوب فلوريدا",
      "دليل وظائف قابل للتصفية: فئة، نوع توظيف، ومدينة",
      "قطاعات ميدانية: نظافة، مستودعات، أمن، فعاليات، ضيافة",
      "بطاقات وظائف بنطاق رواتب ومواقع ومسار تفاصيل → تقديم",
      "خدمات أصحاب عمل وصفحات تواصل بجانب القوائم العامة",
    ],
    highlightsFr: [
      "Plateforme bilingue EN/ES pour candidats et employeurs du sud de la Floride",
      "Annuaire filtrable : catégorie, type de contrat et ville",
      "Métiers terrain : propreté, entrepôt, sécurité, événementiel, hôtellerie",
      "Fiches avec fourchette salariale, lieu et tunnel détail → candidature",
      "Services employeurs et contact aux côtés des offres publiques",
    ],
  },
  {
    id: "0",
    slug: "qader-platform",
    title: "Qader Platform",
    titleAr: "منصة قادر",
    titleFr: "Plateforme Qader",
    description:
      "Core educational SaaS platform focused on learning, assessments, and real-time student interaction.",
    descriptionAr:
      "منصة تعليمية SaaS للتعلم والاختبارات والتفاعل اللحظي بين الطلاب والمدرسين.",
    descriptionFr:
      "Plateforme SaaS éducative centrée sur l'apprentissage, les évaluations et l'interaction en temps réel.",
    longDescription:
      "Qader (qader.com) positions itself as a companion for assessments and learning—an educational ecosystem where students engage with structured content, tests, and performance insights.\n\nI worked as a Next.js frontend developer on the main production platform: stabilizing large legacy areas of the UI, fixing critical production bugs, and refactoring for maintainability. I contributed to real-time group chat used by study and trading communities, built and improved assessment flows, and helped integrate AI-assisted score analysis so educators get faster, clearer feedback.\n\nThe work emphasized performance, resilience, and UX quality across a high-traffic SaaS surface.",
    longDescriptionAr:
      "منصة قادر (qader.com) تقدّم نفسها كرفيق للاختبارات والتعلّم: منظومة تعليمية يتفاعل فيها الطلاب مع محتوى منظم واختبارات ورؤى أداء.\n\nعملت كمطوّر واجهات Next.js على المنصة الإنتاجية الرئيسية: تثبيت أجزاء واسعة من الواجهة القديمة، إصلاح أعطال حرجة في الإنتاج، وإعادة هيكلة لسهولة الصيانة. ساهمت في دردشة جماعية فورية لمجتمعات دراسية وتداول، وبناء وتحسين مسارات التقييم، ودعم دمج تحليل الدرجات بمساعدة الذكاء الاصطناعي ليتلقى المعلّمون ملاحظات أسرع أوضح.\n\nركّز العمل على الأداء والاستقرار وجودة تجربة المستخدم على واجهة SaaS مزدحمة.",
    longDescriptionFr:
      "Qader (qader.com) se présente comme un compagnon pour les évaluations et l'apprentissage : un écosystème où les étudiants accèdent à du contenu structuré, des tests et des indicateurs de performance.\n\nJ'ai travaillé en Next.js sur la plateforme de production : stabilisation de larges zones héritées, correction de bugs critiques et refactorisation pour la maintenabilité. J'ai contribué au chat de groupe temps réel (communautés d'étude et de trading), aux modules d'évaluation et à l'intégration d'analyses de scores assistées par l'IA pour des retours plus rapides aux enseignants.\n\nPriorité à la performance, la résilience et l'UX sur une SaaS à fort trafic.",
    caseStudy: {
      role: {
        en: "Next.js frontend developer on the main production platform.",
        ar: "مطور واجهات Next.js على المنصة الإنتاجية الرئيسية.",
        fr: "Développeur frontend Next.js sur la plateforme de production principale.",
      },
      problem: {
        en: "A high-traffic learning and assessment SaaS with large legacy areas of UI that were producing critical production bugs and slowing down new feature work.",
        ar: "منصة SaaS للتعلم والاختبارات ذات حركة مرور عالية، فيها أجزاء قديمة كبيرة من الواجهة تسبب أعطالاً حرجة في الإنتاج وتبطئ تطوير الميزات الجديدة.",
        fr: "Une SaaS d'apprentissage et d'évaluation à fort trafic, avec de larges zones d'interface héritées qui causaient des bugs critiques en production et ralentissaient les nouvelles fonctionnalités.",
      },
      approach: {
        en: "Stabilized and refactored legacy screens for maintainability, fixed critical production bugs, built and improved assessment flows, contributed to the real-time group chat, and integrated AI-assisted score analysis.",
        ar: "ثبّت وأعدت هيكلة الشاشات القديمة لتسهيل صيانتها، وأصلحت أعطالاً حرجة في الإنتاج، وبنيت وحسّنت مسارات الاختبارات، وساهمت في الدردشة الجماعية الفورية، ودمجت تحليل الدرجات بمساعدة الذكاء الاصطناعي.",
        fr: "Stabilisation et refactorisation des écrans hérités, correction de bugs critiques en production, création et amélioration des parcours d'évaluation, contribution au chat de groupe temps réel et intégration de l'analyse de scores assistée par IA.",
      },
      outcome: {
        en: "Educators get faster, clearer feedback from AI score analysis, and the frontend is more stable and easier to extend.",
        ar: "يحصل المعلمون على ملاحظات أسرع وأوضح من تحليل الدرجات بالذكاء الاصطناعي، وأصبحت الواجهة أكثر استقراراً وأسهل في التطوير.",
        fr: "Les enseignants obtiennent des retours plus rapides et plus clairs grâce à l'analyse IA, et le frontend est plus stable et plus simple à faire évoluer.",
      },
      // TODO(bayan): add real numbers, e.g. bugs closed, Lighthouse/LCP before → after, daily active students.
      // metrics: [{ value: "…", label: { en: "…", ar: "…", fr: "…" } }],
    },
    thumbnail: "/projects/qader-platform/cover.webp",
    images: [
      "/projects/qader-platform/cover.webp",
      "/projects/qader-platform/dashboard-study.webp",
      "/projects/qader-platform/dashboard-statistics.webp",
      "/projects/qader-platform/ai-assistant.webp",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React Query",
      "WebSockets",
      "State Management",
      "AI Integration",
      "Performance Optimization",
    ],
    category: "web",
    featured: true,
    liveUrl: "https://qader.com",
    githubUrl: "",
    status: "live",
    startDate: "2025-12",
    endDate: "2026-02",
    highlights: [
      "Production-grade educational SaaS (assessments & learning companion positioning)",
      "Frontend stability, bug fixes, and large-scale legacy refactor",
      "Real-time group chat for study & trading communities",
      "Assessment modules: flows, UX, and reliability",
      "AI-assisted score analysis integration",
      "Performance tuning and UX polish under load",
    ],
    highlightsAr: [
      "منصة SaaS تعليمية للإنتاج (اختبارات وتعلّم)",
      "استقرار الواجهة، إصلاح الأعطال، وإعادة هيكلة واسعة",
      "دردشة جماعية فورية لمجتمعات دراسية وتداول",
      "وحدات تقييم: مسارات وتجربة مستخدم وموثوقية",
      "دمج تحليل الدرجات بمساعدة الذكاء الاصطناعي",
      "ضبط الأداء وتحسين الواجهة تحت الضغط",
    ],
    highlightsFr: [
      "SaaS éducative production (évaluations & apprentissage)",
      "Stabilité frontend, correctifs et refactor legacy à grande échelle",
      "Chat de groupe temps réel (étude & trading)",
      "Modules d'évaluation : parcours, UX, fiabilité",
      "Intégration d'analyse de scores assistée par IA",
      "Performance et finitions UX sous charge",
    ],
  },
  {
    id: "1",
    slug: "jmaa-store",
    title: "Jmaa Store",
    titleAr: "متجر جمعة",
    titleFr: "Jmaa Store",
    description:
      "Saudi group-buying e-commerce — join or start a group, unlock lower prices, with installments via Tamara.",
    descriptionAr:
      "تجارة إلكترونية سعودية للشراء الجماعي — انضم أو أنشئ جمعة واحصل على سعر أقل، مع تقسيط عبر تمارا.",
    descriptionFr:
      "E-commerce saoudien d'achat groupé — rejoignez ou créez un groupe pour payer moins, avec paiement fractionné (Tamara).",
    longDescription:
      "Jmaa (jmaa.sa) is a Saudi group-buying marketplace: shoppers team up on the same SKU so everyone benefits from a lower group price once the pool fills—positioned as “Buy together. Save more.” The storefront showcases electronics and more, with clear regular vs Jmaa pricing and Tamara installment messaging.\n\nOn the engineering side I contributed across NestJS services and Next.js UI: payment integrations (including NowLater, Paymob, Amwal Tech), refactors, and critical bug fixes to keep checkout and group flows reliable at scale.",
    longDescriptionAr:
      "جمعة (jmaa.sa) سوق سعودي للشراء الجماعي: يتجمّع المشترون على نفس المنتج ليحصل الجميع على سعر أقل عند اكتمال المجموعة — بشعار «اشترِ معاً ووفّر أكثر». المتجر يعرض إلكترونيات وغيرها مع مقارنة واضحة بين السعر العادي وسعر جمعة ورسائل تقسيط تمارا.\n\nعلى الصعيد التقني ساهمت عبر خدمات NestJS وواجهة Next.js: تكاملات دفع (منها NowLater وPaymob وAmwal Tech)، إعادة هيكلة، وإصلاح أعطال حرجة للحفاظ على موثوقية الدفع ومسارات المجموعة على نطاق واسع.",
    longDescriptionFr:
      "Jmaa (jmaa.sa) est une place de marché d'achat groupé : les acheteurs se regroupent sur un même produit pour obtenir un prix de groupe une fois le quota atteint — « Achetez ensemble. Économisez plus. » Le site met en avant l'électronique avec prix normal vs prix groupe et mentions Tamara.\n\nCôté technique : contributions NestJS et Next.js, intégrations paiement (NowLater, Paymob, Amwal Tech), refactorisations et corrections pour fiabiliser checkout et flux de groupe.",
    caseStudy: {
      role: {
        en: "Full-stack developer across the NestJS services and the Next.js storefront.",
        ar: "مطور full-stack على خدمات NestJS وواجهة المتجر بـ Next.js.",
        fr: "Développeur full-stack sur les services NestJS et la boutique Next.js.",
      },
      problem: {
        en: "Group buying only works if checkout and group flows are dependable: shoppers commit money to a pool, and payments come through several local gateways and installment providers.",
        ar: "لا ينجح الشراء الجماعي إلا إذا كانت عمليات الدفع ومسارات المجموعات موثوقة: المتسوقون يلتزمون بالدفع ضمن مجموعة، والمدفوعات تمر عبر عدة بوابات محلية ومزودي تقسيط.",
        fr: "L'achat groupé ne fonctionne que si le paiement et les parcours de groupe sont fiables : les acheteurs s'engagent dans un groupe, et les paiements passent par plusieurs passerelles locales et solutions de paiement fractionné.",
      },
      approach: {
        en: "Integrated NowLater, Paymob and Amwal Tech payments, refactored the services behind checkout and group flows, and fixed critical production bugs.",
        ar: "دمجت مدفوعات NowLater و Paymob و Amwal Tech، وأعدت هيكلة الخدمات الخاصة بالدفع ومسارات المجموعات، وأصلحت أعطالاً حرجة في الإنتاج.",
        fr: "Intégration des paiements NowLater, Paymob et Amwal Tech, refactorisation des services derrière le paiement et les parcours de groupe, et correction de bugs critiques en production.",
      },
      outcome: {
        en: "More payment options for Saudi shoppers and more reliable checkout and group flows on jmaa.sa.",
        ar: "خيارات دفع أكثر للمتسوقين في السعودية، ومسارات دفع ومجموعات أكثر موثوقية على jmaa.sa.",
        fr: "Plus d'options de paiement pour les acheteurs saoudiens et des parcours de paiement et de groupe plus fiables sur jmaa.sa.",
      },
      // TODO(bayan): add real numbers, e.g. gateways shipped, checkout error rate before → after, orders/month.
      // metrics: [{ value: "3", label: { en: "payment gateways integrated", ar: "بوابات دفع مدمجة", fr: "passerelles de paiement intégrées" } }],
    },
    thumbnail: "/projects/jmaa-store/cover.webp",
    images: [
      "/projects/jmaa-store/cover.webp"],
    techStack: ["Next.js", "NestJS", "TypeScript", "Paymob", "NowLater", "Amwal Tech"],
    category: "ecommerce",
    featured: true,
    liveUrl: "https://jmaa.sa",
    githubUrl: "",
    status: "live",
    startDate: "2026-02",
    endDate: "2026-03",
    highlights: [
      "Group-buy model: join/create groups, tiered pricing when the pool fills",
      "Featured catalog (e.g. electronics) with regular vs group price UX",
      "Multiple payment gateways & installment journeys (Tamara messaging on PDP)",
      "Full-stack delivery: NestJS APIs + Next.js storefront",
      "Reliability work: refactors and production bug fixes at scale",
    ],
    highlightsAr: [
      "نموذج شراء جماعي: الانضمام أو إنشاء مجموعة وسعر أفضل عند الاكتمال",
      "كتالوج مميز مع مقارنة سعر عادي مقابل سعر جمعة",
      "عدة بوابات دفع ومسارات تقسيط (تمارا على صفحة المنتج)",
      "تسليم full-stack: NestJS + Next.js",
      "موثوقية: إعادة هيكلة وإصلاح أعطال على نطاق واسع",
    ],
    highlightsFr: [
      "Achat groupé : rejoindre/créer un groupe, prix débloqué à complétion",
      "Catalogue avec prix barré vs prix groupe",
      "Passerelles de paiement et fractionnement (Tamara)",
      "Full-stack NestJS + Next.js",
      "Fiabilisation : refactor et correctifs en production",
    ],
  },
  {
    id: "2",
    slug: "survey-genius",
    title: "Survey Genius App",
    titleAr: "تطبيق Survey Genius",
    titleFr: "Survey Genius App",
    description:
      "AI-powered survey builder and analytics—create, distribute, and turn responses into actionable insights.",
    descriptionAr:
      "منصة استطلاعات مع تحليلات بالذكاء الاصطناعي — أنشئ، وزّع، وحوّل الإجابات إلى قرارات.",
    descriptionFr:
      "Création de sondages et analyses IA — créez, diffusez, transformez les réponses en décisions.",
    longDescription:
      "SurveyGenius (surveygenius.app) markets a simple survey builder with smarter analysis: AI-assisted analytics, customizable themes, and dashboards aimed at teams who need fast, honest signal from respondents.\n\nBuilt for the National AI Hackathon (1st place): Next.js frontend with a no-code style survey editor, live previews, and rich analytics surfaces (graphical, textual, numerical).\n\nThe product story emphasizes security, customization, and turning raw replies into recommendations—not just charts.",
    longDescriptionAr:
      "SurveyGenius (surveygenius.app) يقدّم منشئ استطلاعات بسيطاً مع تحليل أذكى: تحليلات مدعومة بالذكاء الاصطناعي، قوالب قابلة للتخصيص، ولوحات معلومات للفرق التي تحتاج إشارة سريعة من المستجيبين.\n\nبُني لصالح هاكاثون الذكاء الاصطناعي الوطني (المركز الأول): واجهة Next.js مع محرر استطلاع يشبه الـ no-code، معاينات حية، وتحليلات غنية (رسومية ونصية ورقمية).\n\nالقصة التسويقية تؤكد الأمان والتخصيص وتحويل الردود الخام إلى توصيات لا مجرد رسوم بيانية.",
    longDescriptionFr:
      "SurveyGenius (surveygenius.app) propose un éditeur de sondages simple avec analyse plus intelligente : analytics IA, personnalisation et tableaux de bord pour les équipes pressées.\n\nConçu pour le hackathon IA national (1er prix) : frontend Next.js avec éditeur type no-code, prévisualisations et analytics riches (graphiques, texte, chiffres).\n\nL'accent est mis sur sécurité, personnalisation et transformation des réponses brutes en recommandations.",
    thumbnail: "https://res.cloudinary.com/nextjs-bayan/image/upload/v1776941492/Gemini_Generated_Image_g7qnrvg7qnrvg7qn_zh8isr.webp",
    images: [],
    techStack: ["Next.js", "TypeScript", "AI/ML", "Drag & Drop", "Analytics Dashboard"],
    category: "ai",
    featured: true,
    liveUrl: "https://surveygenius.app",
    githubUrl: "",
    status: "live",
    startDate: "2025-05",
    endDate: "2025-07",
    highlights: [
      "1st Place — National AI Hackathon (Techno Park)",
      "AI-powered survey analysis & insight positioning on the marketing site",
      "No-code / drag-and-drop survey authoring with live preview",
      "Dashboards for graphical, textual, and numerical reporting",
      "Security- and customization-forward product narrative",
    ],
    highlightsAr: [
      "المركز الأول — هاكاثون الذكاء الاصطناعي الوطني (Techno Park)",
      "تحليل استطلاعات بالذكاء الاصطناعي كما يظهر في الموقع",
      "محرر استطلاع بالسحب والإفلات مع معاينة حية",
      "لوحات للتقارير الرسومية والنصية والرقمية",
      "تركيز على الأمان والتخصيص في الرسالة التسويقية",
    ],
    highlightsFr: [
      "1er prix — Hackathon IA national (Techno Park)",
      "Analyse de sondages IA (positionnement site marketing)",
      "Éditeur drag-and-drop avec prévisualisation",
      "Tableaux graphiques, textuels et numériques",
      "Discours produit axé sécurité & personnalisation",
    ],
    award: "1st Place — National AI Hackathon",
  },
  {
    id: "3",
    slug: "rabt-alkhayal-store",
    title: "Rabt Alkhayal Store",
    titleAr: "متجر ربط الخيال",
    titleFr: "Rabt Alkhayal Store",
    description:
      "Full-stack print & merchandise platform—design editor, orders, and operational workflows for Rabt Alkhayal.",
    descriptionAr:
      "منصة متكاملة للطباعة والمنتجات — محرر تصميم، طلبات، وسير عمل تشغيلي لربط الخيال.",
    descriptionFr:
      "Plateforme print & merch full-stack — éditeur, commandes et workflows pour Rabt Alkhayal.",
    longDescription:
      "Rab-t.com presents Rabt Alkhayal as a creative shopfront: featured products, company stats (projects delivered, satisfaction, clients, tenure), and a services layer pitched as secure, fast, and supported.\n\nTechnically the build pairs a responsive Next.js client with NestJS APIs—covering a real-time style design editor so customers tweak text, imagery, and colors without design tools, plus order management, inventory, payments, and print workflow tracking end to end.",
    longDescriptionAr:
      "rab-t.com يعرض رابط الخيال كواجهة متجر إبداعية: منتجات مميزة، أرقام للشركة (مشاريع منجزة، رضا، عملاء، خبرة)، وطبقة خدمات تُسوَّق كآمنة وسريعة ومدعومة.\n\nتقنياً الربط بين Next.js متجاوب وواجهات NestJS — يشمل محرر تصميم يشبه الوقت الفعلي ليعدّل العملاء النص والصور والألوان دون أدوات تصميم، مع إدارة طلبات ومخزون ودفع وتتبع سير عمل الطباعة من البداية للنهاية.",
    longDescriptionFr:
      "rab-t.com présente Rabt Alkhayal comme vitrine créative : produits vedettes, chiffres clés (projets, satisfaction, clients, ancienneté) et services sécurité/perf/support.\n\nCôté stack : Next.js responsive et APIs NestJS — éditeur temps réel pour texte/images/couleurs sans logiciel de design, plus commandes, stock, paiement et suivi du flux d'impression.",
    thumbnail: "https://res.cloudinary.com/nextjs-bayan/image/upload/v1776944084/Gemini_Generated_Image_d3wdz0d3wdz0d3wd_asl6ni.webp",
    images: [],
    techStack: ["Next.js", "NestJS", "TypeScript", "Real-time Editor", "Payment Integration"],
    category: "ecommerce",
    featured: true,
    liveUrl: "https://rab-t.com",
    githubUrl: "",
    status: "live",
    startDate: "2025-09",
    endDate: "2025-10",
    highlights: [
      "Marketing site highlights catalog, stats, and premium services positioning",
      "Real-time design customization (text, imagery, colors) for non-designers",
      "Order management: inventory, payments, fulfillment tracking",
      "Full-stack Next.js + NestJS + admin/ops surfaces",
      "Operational complexity translated into a clean shopper UX",
    ],
    highlightsAr: [
      "الموقع التسويقي يبرز الكتالوج والإحصاءات وخدمات مميزة",
      "تخصيص تصميم شبه فوري (نص، صور، ألوان) لغير المصممين",
      "إدارة طلبات: مخزون، دفع، تتبع التنفيذ",
      "Full-stack Next.js + NestJS ولوحات تشغيل",
      "ترجمة تعقيد العمليات إلى تجربة شراء واضحة",
    ],
    highlightsFr: [
      "Site vitrine : catalogue, stats, services premium",
      "Personnalisation temps réel (texte, visuels, couleurs)",
      "Commandes : stock, paiement, suivi logistique",
      "Full-stack Next.js + NestJS + back-office",
      "UX simple malgré la logique opérationnelle",
    ],
  },
  {
    id: "4",
    slug: "waiter-app",
    title: "Waiter App",
    titleAr: "تطبيق وايتر",
    titleFr: "Waiter App",
    description:
      "Saudi POS & mobile cashier product—launch a branded checkout experience in days without hiring developers.",
    descriptionAr:
      "منتج سعودي لنقاط البيع والصندوق المتنقل — أطلق تجربة صندوق بعلامتك خلال أيام دون مطوّر.",
    descriptionFr:
      "Produit POS / caisse mobile en Arabie — lancez votre caisse en marque en quelques jours sans dev dédié.",
    longDescription:
      "Waiter (waiter.sa) targets restaurants, cafés, and supermarkets that want a mobile-first cashier: POS hardware integration, bilingual UX, and a promise that businesses can go live quickly—often framed as launching within ~48 hours without needing an in-house developer.\n\nThe stack centers on Next.js with Styled Components, MUI, RTK, and next-i18n so Arabic/English experiences stay consistent while teams manage operations and statistics from one hub.",
    longDescriptionAr:
      "وايتر (waiter.sa) يستهدف المطاعم والمقاهي والسوبرماركت التي تريد صندوقاً يقدّم الجوال أولاً: تكامل أجهزة نقاط البيع، تجربة ثنائية اللغة، ووعد بإطلاق سريع—غالباً خلال نحو 48 ساعة دون مطوّر داخل المنظمة.\n\nالتقنية تمر عبر Next.js مع Styled Components وMUI وRTK وnext-i18n لتجربة عربي/إنجليزي متسقة مع إدارة العمليات والإحصاءات من لوحة واحدة.",
    longDescriptionFr:
      "Waiter (waiter.sa) cible restaurants, cafés et supermarchés avec une caisse mobile-first : intégration TPE, UX bilingue et mise en ligne rapide — souvent sous ~48 h sans développeur interne.\n\nStack Next.js, Styled Components, MUI, RTK et next-i18n pour parcours AR/EN homogènes et pilotage opérationnel centralisé.",
    thumbnail: "/projects/waiter-app/cover.webp",
    images: [
      "/projects/waiter-app/cover.webp"],
    techStack: ["Next.js", "Styled Components", "MUI", "Next i18n", "RTK", "TypeScript"],
    category: "web",
    featured: false,
    liveUrl: "https://waiter.sa",
    githubUrl: "",
    status: "live",
    startDate: "2024-08",
    endDate: "2024-10",
    highlights: [
      "Fast go-live positioning for SMB operators (minimal engineering overhead)",
      "POS device integration for in-venue workflows",
      "Arabic/English i18n across cashier flows",
      "State and UI toolkit: MUI + RTK for dependable dashboards",
      "Operations & statistics surfaces for owners and staff",
    ],
    highlightsAr: [
      "إطلاق سريع لأصحاب الأعمال (أقل اعتماداً على هندسة داخلية)",
      "تكامل أجهزة نقاط البيع لسير العمل داخل المحل",
      "عربي/إنجليزي عبر مسارات الصندوق",
      "واجهات MUI وRTK للوحات الموثوقة",
      "لوحات عمليات وإحصاءات للمالك والموظفين",
    ],
    highlightsFr: [
      "Mise en ligne rapide pour les PME (peu d'ingénierie interne)",
      "Intégration terminaux POS",
      "Parcours AR/EN sur la caisse",
      "MUI + RTK pour tableaux de bord fiables",
      "Pilotage opérationnel et statistiques",
    ],
  },
  {
    id: "5",
    slug: "albayan-charity",
    title: "AlBayan Charity",
    titleAr: "لوحة تحكم البيان الخيرية",
    titleFr: "AlBayan Charity",
    description:
      "Charity foundation portal—donations, projects, transparency, and secure RBAC-backed operations.",
    descriptionAr:
      "بوابة الجمعية الخيرية — تبرعات، مشروعات، شفافية، وعمليات آمنة مع صلاحيات RBAC.",
    descriptionFr:
      "Portail caritatif — dons, projets, transparence et back-office sécurisé RBAC.",
    longDescription:
      "Albayan Charity (albayancharity.org) showcases Al-Bayan Foundation’s mission: humanitarian aid for families (including Gaza-focused appeals), transparency narratives, beneficiary counters, volunteer footprint, and FAQs about how donations are used.\n\nEngineering-wise the dashboard pairs Next.js + ShadCN + Tailwind with a NestJS + MongoDB backend, OAuth2 flows, RBAC for staff roles, GitHub Actions CI/CD, Nginx reverse proxying, and multi-subdomain deployment on VPS infrastructure.",
    longDescriptionAr:
      "البيان الخيرية (albayancharity.org) تعرض رسالة مؤسسة البيان: مساعدات إنسانية للعائلات (منها نداءات تركز على غزة)، قصص شفافية، عدادات للمستفيدين، حضور المتطوعين، وأسئلة شائعة حول استخدام التبرعات.\n\nتقنياً تربط لوحة Next.js وShadCN وTailwind مع خلفية NestJS وMongoDB، وتدفقات OAuth2، وRBAC لأدوار الطاقم، وCI/CD عبر GitHub Actions، وNginx كوسيط عكسي، ونشر على عدة نطاقات فرعية على بنية VPS.",
    longDescriptionFr:
      "Albayan Charity (albayancharity.org) présente la fondation : aide humanitaire (appels dont Gaza), transparence, chiffres clés bénéficiaires/bénévoles, FAQ sur l'usage des dons.\n\nIngénierie : Next.js + ShadCN + Tailwind, backend NestJS + MongoDB, OAuth2, RBAC, CI/CD GitHub Actions, Nginx et sous-domaines sur VPS.",
    thumbnail: "/projects/albayan-charity/cover.webp",
    images: [
      "/projects/albayan-charity/cover.webp",
      "/projects/albayan-charity/dashboard.webp",
      "/projects/albayan-charity/dashboard-stories.webp",
      "/projects/albayan-charity/dashboard-projects.webp",
    ],
    techStack: [
      "Next.js",
      "NestJS",
      "MongoDB",
      "ShadCN",
      "TailwindCSS",
      "OAuth2",
      "RBAC",
      "GitHub Actions",
      "Nginx",
      "Zod",
    ],
    category: "web",
    featured: false,
    liveUrl: "https://albayancharity.org",
    githubUrl: "",
    status: "live",
    startDate: "2025-03",
    endDate: "2025-03",
    highlights: [
      "Public storytelling: sliders, donation CTAs, FAQ and impact counters",
      "OAuth2 authentication with granular RBAC for operational staff",
      "Secure NestJS + MongoDB APIs powering donor and admin flows",
      "GitHub Actions CI/CD + Nginx reverse proxy on Hostinger VPS",
      "Multi-subdomain deployment architecture",
    ],
    highlightsAr: [
      "سرد علني: شرائح، أزرار تبرع، أسئلة شائعة وأعداد تأثير",
      "OAuth2 مع RBAC دقيق لفريق العمليات",
      "واجهات NestJS + MongoDB آمنة للمتبرعين والإدارة",
      "CI/CD عبر GitHub Actions وNginx على VPS Hostinger",
      "بنية بعدة نطاقات فرعية",
    ],
    highlightsFr: [
      "Storytelling public : slides, dons, FAQ, chiffres d'impact",
      "OAuth2 + RBAC pour les équipes terrain",
      "APIs NestJS + MongoDB pour donateurs et admin",
      "CI/CD GitHub Actions + Nginx sur VPS Hostinger",
      "Architecture multi-sous-domaines",
    ],
  },
  {
    id: "6",
    slug: "hawaak-store",
    title: "Hawaak Store",
    titleAr: "متجر هواك",
    titleFr: "Hawaak Store",
    description:
      "Sudanese heritage e-commerce in KSA—seasonal promos, flagship categories, and nationwide customer love.",
    descriptionAr:
      "تجارة إلكترونية للتراث السوداني في السعودية — عروض موسمية، أقسام رئيسية، وثقة العملاء.",
    descriptionFr:
      "E-commerce du patrimoine soudanais en Arabie — promos saisonnières et catégories phares.",
    longDescription:
      "Hawaak (m-hawaak.com) celebrates Sudanese goods in Saudi Arabia: seasonal discounts (site banners cite limited-time percentage savings), flagship sections for staple foods and Sudanese creams/perfumes, Bankak payment cues, and social proof/testimonials baked into the homepage narrative.\n\nFull-stack delivery combines a modern Next.js + ShadCN + Tailwind storefront with NestJS REST services—catalog, checkout flows, profiles, and carefully modeled schemas for products and orders.",
    longDescriptionAr:
      "هواك (m-hawaak.com) يبرز البضائع السودانية في السعودية: تخفيضات موسمية (لافتات تذكر نسبة ولمدة محدودة)، أقسام رئيسية للمؤن الغذائية وللكريمات والعطور السودانية، إشارات لدفع بنكك، وشهادات عملاء في الصفحة الرئيسية.\n\nالتسليم full-stack يجمع واجهة Next.js وShadCN وTailwind مع خدمات NestJS REST — كتالوج، مسارات دفع، ملفات مستخدمين، ونمذجة دقيقة للمنتجات والطلبات.",
    longDescriptionFr:
      "Hawaak (m-hawaak.com) met en avant les produits soudanais en Arabie : promotions saisonnières, rayons alimentaires et cosmétiques/parfums, paiement Bankak, témoignages clients.\n\nFull-stack Next.js + ShadCN + Tailwind et APIs NestJS — catalogue, checkout, profils, schémas produits/commandes.",
    thumbnail: "https://res.cloudinary.com/nextjs-bayan/image/upload/v1776944082/Gemini_Generated_Image_j6vhuhj6vhuhj6vh_dzlrmh.webp",
    images: [],
    techStack: ["Next.js", "NestJS", "ShadCN", "Tailwind CSS", "TypeScript", "REST APIs"],
    category: "ecommerce",
    featured: false,
    liveUrl: "https://m-hawaak.com",
    githubUrl: "",
    status: "live",
    startDate: "2024-11",
    endDate: "2024-12",
    highlights: [
      "Seasonal promo storytelling + Sudan-focused merchandising sections",
      "Checkout UX aligned with regional payment norms (Bankak cues on-site)",
      "NestJS REST layer for catalog, checkout, and customer profiles",
      "ShadCN + Tailwind UI tuned for bilingual merchandising content",
      "Community proof and heritage positioning throughout the funnel",
    ],
    highlightsAr: [
      "عروض موسمية وأقسام تركز على الهوية السودانية",
      "تجربة دفع متوافقة مع طرق الدفع المحلية (إشارات بنكك)",
      "طبقة NestJS REST للكتالوج والدفع والملفات",
      "واجهة ShadCN + Tailwind لمحتوى تجاري ثنائي اللغة",
      "إثبات مجتمعي وهوية تراثية عبر مسار الشراء",
    ],
    highlightsFr: [
      "Promotions saisonnières et rayons patrimoine soudanais",
      "Checkout adapté aux paiements locaux (Bankak)",
      "APIs NestJS pour catalogue, paiement et profils",
      "UI ShadCN + Tailwind pour merchandising bilingue",
      "Preuve sociale et storytelling culturel",
    ],
  },
];
