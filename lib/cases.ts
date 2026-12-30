// Case-study text for each project (provided by Aymane). Keys match Project.n.

export type Solution = string | { label: string; text: string }[];
export type Case = { intro: string; problem: string; solution: Solution; results: string };

export const cases: Record<string, { en: Case; fr: Case }> = {
  "01": {
    en: {
      intro: "The Central Portal is a student-built entry point to EMSI news, services and resources.",
      problem: "Useful information was spread across groups, documents and separate sites. The goal was to bring news, services and links into one responsive place.",
      solution: "A fast static site in HTML, CSS and vanilla JavaScript. News, services and resources each have their own script, and the portal links to StudyHub, Connect and Delegation. Student requests are collected through forms, so there is no server to maintain.",
      results: "One place for students to find EMSI news, tools and resources.",
    },
    fr: {
      intro: "Le Portail Central est un point d'entrée, créé par des étudiants, vers les actualités, services et ressources EMSI.",
      problem: "Les informations utiles étaient dispersées entre groupes, documents et sites séparés. L'objectif : réunir actualités, services et liens dans un seul espace responsive.",
      solution: "Un site statique rapide en HTML, CSS et JavaScript vanilla. Actualités, services et ressources ont chacun leur script, et le portail renvoie vers StudyHub, Connect et Delegation. Les demandes des étudiants passent par des formulaires : aucun serveur à maintenir.",
      results: "Un seul endroit où les étudiants trouvent actualités, outils et ressources EMSI.",
    },
  },
  "02": {
    en: {
      intro: "EMSI Connect helps students find someone to swap campus or group with, and find housing near their campus.",
      problem: "Swap requests and housing offers were lost in group chats. The goal was to make them easy to publish and search.",
      solution: "Three boards in HTML, Tailwind CSS and vanilla JavaScript share one data module written for Supabase, with row-level security rules so only the author can delete a listing. Without a database, the site runs in a clearly labelled demo mode that keeps listings in the browser.",
      results: "Students can filter listings by city and campus instead of scrolling through chats.",
    },
    fr: {
      intro: "EMSI Connect aide les étudiants à trouver avec qui échanger de campus ou de groupe, et à se loger près de leur campus.",
      problem: "Les demandes d'échange et les offres de logement se perdaient dans les groupes de discussion. L'objectif : les rendre faciles à publier et à retrouver.",
      solution: "Trois espaces en HTML, Tailwind CSS et JavaScript vanilla partagent un module de données conçu pour Supabase, avec des règles de sécurité par ligne pour que seul l'auteur puisse supprimer son annonce. Sans base de données, le site fonctionne en mode démo, clairement indiqué, et garde les annonces dans le navigateur.",
      results: "Les étudiants filtrent les annonces par ville et campus au lieu de parcourir des conversations.",
    },
  },
  "03": {
    en: {
      intro: "StudyHub is a library of course materials for EMSI students.",
      problem: "Course files were shared in scattered chats and folders, and were hard to find before exams.",
      solution: "A static HTML, CSS and JavaScript site that organises Google Drive resources by programme, year and module. Files stay on Drive, so the site is light and has no server to fail during exams.",
      results: "Students reach the materials for their module in a few clicks.",
    },
    fr: {
      intro: "StudyHub est une bibliothèque de supports de cours pour les étudiants de l'EMSI.",
      problem: "Les fichiers de cours étaient dispersés entre conversations et dossiers, et difficiles à retrouver avant les examens.",
      solution: "Un site statique en HTML, CSS et JavaScript qui classe des ressources Google Drive par filière, année et module. Les fichiers restent sur Drive : le site est léger et n'a pas de serveur qui puisse tomber pendant les examens.",
      results: "Les étudiants accèdent aux supports de leur module en quelques clics.",
    },
  },
  "04": {
    en: {
      intro: "EMSI Delegation explains what class representatives do and how to become one.",
      problem: "Students did not know what the role involved or which steps to follow.",
      solution: "A static, responsive HTML and CSS site covering the role towards the administration, teachers and students, then the nomination process step by step. Applications to the council go through an online form.",
      results: "The whole process is described in one place that can be shared with any class.",
    },
    fr: {
      intro: "EMSI Delegation explique le rôle des délégués de classe et comment le devenir.",
      problem: "Les étudiants ne connaissaient ni le contenu du rôle ni les étapes à suivre.",
      solution: "Un site statique et responsive en HTML et CSS qui présente le rôle auprès de l'administration, des professeurs et des étudiants, puis la procédure de nomination étape par étape. Les candidatures au conseil passent par un formulaire en ligne.",
      results: "Toute la procédure est décrite à un seul endroit, facile à partager avec chaque classe.",
    },
  },
  "05": {
    en: {
      intro: "The Solar System Explorer is an interactive front-end application focused on data visualization and educational rendering.",
      problem: "To present the planets in an engaging way while testing the limits of HTML and CSS, without a framework.",
      solution: "Every planet, orbit and panel is HTML and CSS: 3D transforms place the planets, and hidden form controls switch between them and open the reading panels. No JavaScript and no library to load.",
      results: "An interactive 3D scene that shows how far CSS alone can go.",
    },
    fr: {
      intro: "Solar System Explorer est une application front-end interactive centrée sur la visualisation de données et le rendu pédagogique.",
      problem: "Présenter les planètes de façon attrayante tout en testant les limites de HTML et CSS, sans framework.",
      solution: "Chaque planète, orbite et panneau est en HTML et CSS : des transformations 3D placent les planètes, et des contrôles de formulaire masqués permettent de passer de l'une à l'autre et d'ouvrir les textes. Aucun JavaScript, aucune bibliothèque à charger.",
      results: "Une scène 3D interactive qui montre jusqu'où peut aller le CSS seul.",
    },
  },
  "06": {
    en: {
      intro: "The Offline Chatbot & Rule Editor is a standalone application built to demonstrate mastery of client-side logic and state persistence.",
      problem: "To create a functional, customizable chatbot that operates entirely client-side, proving strong command over core JavaScript fundamentals, parsing, and data manipulation.",
      solution: "A Vanilla JavaScript application where conversational rules are defined and managed within a JSON structure. A custom front-end editor lets users define new rule patterns and responses, stored locally (via localStorage or IndexedDB, enabling offline capability). The core technical challenge was developing efficient logic to parse user input against the dynamic rule set.",
      results: "A clean, functional demonstration of fundamental JavaScript logic, JSON processing, and reliable client-side state management — skills essential for any modern front-end developer.",
    },
    fr: {
      intro: "Offline Chatbot & Rule Editor est une application autonome conçue pour démontrer la maîtrise de la logique côté client et de la persistance d'état.",
      problem: "Créer un chatbot fonctionnel et personnalisable qui tourne entièrement côté client, et prouver une bonne maîtrise des bases de JavaScript, de l'analyse de texte et de la manipulation de données.",
      solution: "Une application JavaScript vanilla où les règles de conversation sont définies et gérées dans une structure JSON. Un éditeur front-end sur mesure permet de créer de nouveaux motifs de règles et de réponses, stockés localement (via localStorage ou IndexedDB, ce qui permet le mode hors ligne). Le principal défi technique : une logique efficace pour analyser la saisie de l'utilisateur par rapport à un ensemble de règles dynamique.",
      results: "Une démonstration claire et fonctionnelle de la logique JavaScript fondamentale, du traitement JSON et d'une gestion d'état côté client fiable — des compétences essentielles pour tout développeur front-end moderne.",
    },
  },
  "07": {
    en: {
      intro: "WebSlide Generator was conceived in direct response to the surge of AI-driven presentation tools. While these tools offer speed, they often compromise on design control, thematic coherence, and portability of the final asset.",
      problem: "To provide a robust, developer-centric solution: a declarative template system built on Next.js. The architecture guarantees a \"high-fidelity, dependency-free HTML/CSS export\", giving the user aesthetic mastery and technical longevity that automated tools cannot match.",
      solution: "Uses a Next.js framework with TypeScript for type-safe rendering of complex, nested slide structures. Implements a custom export mechanism to generate clean, self-contained HTML/CSS packaged as a ZIP file. The generated code is dependency-free, promoting portability and longevity.",
      results: "A professional-grade presentation tool highly valued by developers and designers who require full control over their output without heavy third-party software.",
    },
    fr: {
      intro: "WebSlide Generator est né en réponse directe à l'essor des outils de présentation pilotés par l'IA. Rapides, ces outils sacrifient souvent le contrôle du design, la cohérence thématique et la portabilité du livrable final.",
      problem: "Proposer une solution robuste, pensée pour les développeurs : un système de modèles déclaratifs construit sur Next.js. L'architecture garantit un « export HTML/CSS haute fidélité et sans dépendances », qui donne à l'utilisateur une maîtrise esthétique et une longévité technique que les outils automatisés ne peuvent pas offrir.",
      solution: "Utilise Next.js avec TypeScript pour un rendu typé de structures de diapositives complexes et imbriquées. Un mécanisme d'export sur mesure génère un HTML/CSS propre et autonome, livré dans une archive ZIP. Le code généré est sans dépendances, ce qui favorise la portabilité et la durabilité.",
      results: "Un outil de présentation de niveau professionnel, très apprécié des développeurs et designers qui veulent un contrôle total sur leur résultat sans logiciel tiers lourd.",
    },
  },
  "08": {
    en: {
      intro: "The Arduino Student Lab bridges the gap between theoretical electrical/physical concepts and practical application. It serves as a comprehensive educational resource for students interested in hardware programming and IoT.",
      problem: "Existing Arduino tutorials are often fragmented or overly technical. The goal was to create a single, clear, highly visual learning path using a project-based approach to master fundamental concepts like digital/analog I/O, PWM, and sensor integration.",
      solution: "Developed using pure HTML5, CSS3, and JavaScript (Vanilla JS) for maximum compatibility and lightweight performance. Features detailed, step-by-step tutorials with embedded circuit diagrams and runnable code snippets, making complex concepts accessible.",
      results: "Provides a reliable starting point for physical computing, demonstrating the ability to translate technical knowledge into clear, structured, and user-friendly documentation.",
    },
    fr: {
      intro: "The Arduino Student Lab fait le lien entre les concepts théoriques d'électricité et de physique et leur application pratique. C'est une ressource éducative complète pour les étudiants intéressés par la programmation matérielle et l'IoT.",
      problem: "Les tutoriels Arduino existants sont souvent fragmentés ou trop techniques. L'objectif : créer un parcours d'apprentissage unique, clair et très visuel, par projets, pour maîtriser les concepts fondamentaux comme les E/S numériques et analogiques, la PWM et l'intégration de capteurs.",
      solution: "Développé en HTML5, CSS3 et JavaScript pur (Vanilla JS) pour une compatibilité maximale et des performances légères. Propose des tutoriels détaillés, pas à pas, avec schémas de circuits intégrés et extraits de code exécutables, pour rendre accessibles des concepts complexes.",
      results: "Un point de départ fiable en informatique physique, qui montre la capacité à transformer un savoir technique en documentation claire, structurée et agréable à utiliser.",
    },
  },
  "09": {
    en: {
      intro: "ExamBuilder (L'Examen Parfait) is an AI-driven solution designed to streamline the workflow for demanding educators. By leveraging large language models, it removes the friction of manual exam drafting and formatting.",
      problem: "Teachers spend significant time creating balanced exam questions and managing layout. The goal was to build a tool that generates high-quality content instantly while ensuring a clean, printable output.",
      solution: "A React and TypeScript editor with a live A4 preview, backed by an Express API and a MySQL database. The AI assistant runs through the server on Groq, so the API key never reaches the browser. Teachers can reuse questions from a bank, save versions, share a read-only link and export to PDF or Word. The interface works in French, English and Arabic, including right-to-left layout.",
      results: "One tool covers the whole path from a blank page to a printable exam and its answer key.",
    },
    fr: {
      intro: "ExamBuilder (L'Examen Parfait) est une solution propulsée par l'IA qui simplifie le quotidien des enseignants exigeants. Grâce aux grands modèles de langage, elle supprime la lourdeur de la rédaction et de la mise en forme manuelles des examens.",
      problem: "Les enseignants passent beaucoup de temps à créer des questions d'examen équilibrées et à gérer la mise en page. L'objectif : un outil qui génère instantanément du contenu de qualité tout en garantissant un résultat propre et imprimable.",
      solution: "Un éditeur React et TypeScript avec aperçu A4 en direct, relié à une API Express et à une base MySQL. L'assistant IA passe par le serveur avec Groq : la clé API n'atteint jamais le navigateur. Les enseignants réutilisent les questions d'une banque, enregistrent des versions, partagent un lien en lecture seule et exportent en PDF ou Word. L'interface fonctionne en français, anglais et arabe, y compris de droite à gauche.",
      results: "Un seul outil couvre tout le parcours, de la page blanche à l'examen imprimable et son corrigé.",
    },
  },
  "10": {
    en: {
      intro: "InternIQ was built to disrupt the inefficient manual internship search process. It provides an automated, intelligence-driven bridge between students and recruiters in the Moroccan market (Rekrute.ma, Emploi.ma, LinkedIn).",
      problem: "Most students use generic applications that yield low response rates. The goal was to build a tool that provides \"10x speed\" by automating the search, analysis, and customization phases of the job hunt.",
      solution: [
        { label: "AI Engine", text: "Integrated Groq AI for ultra-fast natural language processing to score CVs against job descriptions and generate personalized cover letters in seconds." },
        { label: "Smart Scraping", text: "Developed a simultaneous search mechanism for major Moroccan and international job boards." },
        { label: "Backend Architecture", text: "Leveraged Supabase for secure user data management and application tracking, with Vercel Serverless functions for scalable backend logic." },
        { label: "User Experience", text: "Built with React and Vite for a high-performance, minimalist UI that includes a centralized dashboard for tracking application status." },
      ],
      results: "A free-to-use platform that empowers students with data-driven insights and professional-grade application materials, significantly increasing their chances of landing a PFA or stage.",
    },
    fr: {
      intro: "InternIQ a été créé pour bousculer la recherche de stage manuelle et peu efficace. Il offre un pont automatisé et intelligent entre les étudiants et les recruteurs du marché marocain (Rekrute.ma, Emploi.ma, LinkedIn).",
      problem: "La plupart des étudiants envoient des candidatures génériques qui obtiennent peu de réponses. L'objectif : un outil qui apporte une « vitesse x10 » en automatisant les phases de recherche, d'analyse et de personnalisation.",
      solution: [
        { label: "Moteur d'IA", text: "Intégration de Groq AI pour un traitement du langage naturel ultra-rapide : évaluer les CV par rapport aux offres et générer des lettres de motivation personnalisées en quelques secondes." },
        { label: "Scraping intelligent", text: "Mécanisme de recherche simultanée sur les principaux sites d'emploi marocains et internationaux." },
        { label: "Architecture backend", text: "Supabase pour la gestion sécurisée des données utilisateur et le suivi des candidatures, avec des fonctions serverless Vercel pour une logique backend évolutive." },
        { label: "Expérience utilisateur", text: "Construit avec React et Vite pour une interface minimaliste et performante, avec un tableau de bord centralisé pour suivre l'état des candidatures." },
      ],
      results: "Une plateforme gratuite qui donne aux étudiants des analyses basées sur les données et des documents de candidature de niveau professionnel, et augmente nettement leurs chances de décrocher un PFA ou un stage.",
    },
  },
  "11": {
    en: {
      intro: "TIPE CPGE is a coaching platform built to support French preparatory-class (CPGE) students through their TIPE — a mandatory personal research project that plays a major role in admission to top engineering schools (Grandes Écoles).",
      problem: "TIPE season is high-stakes and time-constrained: students need to design an experimental setup, produce simulations, and defend their subject orally, often without structured guidance. The goal was to package that guidance into a self-serve platform.",
      solution: "Built with React and Vite for a fast, minimal SPA experience. The platform offers experimental simulation walkthroughs (physics/engineering models rendered with Python-style scientific tooling), an oral-defense preparation track, a \"Guide TIPE\" resource library, and yearly-specific content (e.g. CNC exam session). Positioned as an independent side project run alongside my engineering studies.",
      results: "Has supported 200+ students preparing their TIPE, with a reported 95% success rate and students admitted to 50+ Grandes Écoles.",
    },
    fr: {
      intro: "TIPE CPGE est une plateforme de coaching qui accompagne les étudiants de classes préparatoires (CPGE) dans leur TIPE — un projet de recherche personnel obligatoire qui pèse lourd dans l'admission aux grandes écoles d'ingénieurs.",
      problem: "La saison des TIPE est à fort enjeu et sous contrainte de temps : les étudiants doivent concevoir un montage expérimental, produire des simulations et défendre leur sujet à l'oral, souvent sans accompagnement structuré. L'objectif : intégrer cet accompagnement dans une plateforme en libre-service.",
      solution: "Construite avec React et Vite pour une expérience SPA rapide et minimale. La plateforme propose des parcours de simulations expérimentales (modèles de physique et d'ingénierie rendus avec des outils scientifiques de type Python), un parcours de préparation à l'oral, une bibliothèque de ressources « Guide TIPE » et du contenu propre à chaque année (par exemple la session du concours CNC). Pensée comme un projet personnel indépendant, mené en parallèle de mes études d'ingénieur.",
      results: "A accompagné plus de 200 étudiants dans la préparation de leur TIPE, avec un taux de réussite annoncé de 95 % et des étudiants admis dans plus de 50 grandes écoles.",
    },
  },
  "13": {
    en: {
      intro: "A digital register for the Province of Sidi Kacem that tracks administrative files and mail from the first day to the last, shared by agents and citizens. Built as my PFA project in 2026.",
      problem: "Administrative files and mail pass through several divisions, and citizens have no simple way to know where their file stands. The goal was a single, traceable register where every step is recorded, citizens can follow progress without creating an account, and sensitive data stays protected.",
      solution: [
        { label: "How it works", text: "A file is registered at the counter, by mail or from the citizen portal and receives a tracking code automatically (format SK-YYYY-NNNNNN). The responsible division processes it and forwards it if needed, and every step is logged in the history. The citizen follows progress at any time with the code." },
        { label: "Security by design", text: "Access is restricted by role and by division at database level with PostgreSQL Row Level Security, not only in the interface. The history is append-only: events can never be edited or deleted. The citizen portal never shows phone, email or national ID, only the progress of the file." },
        { label: "Smart assistance", text: "Each new file is analysed and a suggested type and priority are offered to the agent, always editable before validation. After a number of exchanges, a factual summary is generated automatically to speed up taking a file back over." },
        { label: "Bilingual interface", text: "French and Arabic, with a layout adapted to each reading direction. Roles: agent, division head and administrator, each seeing only what belongs to their function." },
      ],
      results: "A working, deployed platform delivered as my 2026 PFA project for the Province of Sidi Kacem, combining a public tracking portal for citizens with a secured workspace for agents.",
    },
    fr: {
      intro: "Un registre numérique pour la Province de Sidi Kacem qui suit les dossiers et le courrier administratifs du premier au dernier jour, partagé entre agents et citoyens. Réalisé dans le cadre de mon PFA en 2026.",
      problem: "Les dossiers et le courrier administratifs passent par plusieurs divisions, et les citoyens n'ont aucun moyen simple de savoir où en est leur dossier. L'objectif : un registre unique et traçable où chaque étape est enregistrée, où le citoyen suit l'avancement sans créer de compte, et où les données sensibles restent protégées.",
      solution: [
        { label: "Fonctionnement", text: "Un dossier est enregistré au guichet, par courrier ou depuis le portail citoyen et reçoit automatiquement un code de suivi (format SK-AAAA-NNNNNN). La division concernée l'instruit et le transmet si besoin, et chaque étape est journalisée dans l'historique. Le citoyen suit l'avancement à tout moment avec son code." },
        { label: "Sécurité par conception", text: "L'accès est restreint par rôle et par division au niveau de la base de données avec PostgreSQL Row Level Security, et pas seulement dans l'interface. L'historique est en ajout seul : aucun événement ne peut être modifié ni supprimé. Le portail citoyen n'affiche jamais téléphone, email ou CIN, uniquement l'avancement du dossier." },
        { label: "Aide intelligente", text: "Chaque nouveau dossier est analysé et une suggestion de type et de priorité est proposée à l'agent, toujours modifiable avant validation. Passé un certain nombre d'échanges, un résumé factuel se génère automatiquement pour accélérer la reprise d'un dossier." },
        { label: "Interface bilingue", text: "Français et arabe, avec une mise en page adaptée au sens de lecture de chaque langue. Rôles : agent, chef de division et administrateur, chacun n'accédant qu'à ce qui relève de sa fonction." },
      ],
      results: "Une plateforme fonctionnelle et déployée, livrée dans le cadre de mon PFA 2026 pour la Province de Sidi Kacem, qui associe un portail public de suivi pour les citoyens à un espace sécurisé pour les agents.",
    },
  },
  "12": {
    en: {
      intro: "RAG Track is a set of three retrieval-augmented generation (RAG) assistants that anyone can download and run on their own computer, plus the website that presents and distributes them. Each assistant answers with sources.",
      problem: "The goal was to let someone download a RAG assistant, add their own API key and ask their documents, with the key staying on their own computer and never passing through a website.",
      solution: [
        { label: "Three assistants", text: "A Knowledge Assistant that reads PDF, Word, Markdown, text, CSV and EPUB files and cites the file and the page or section; a Research Paper Assistant that answers with page-level citations over 18 arXiv papers; and an Agentic Research Assistant that plans, uses tools and checks its own answer." },
        { label: "Local launcher", text: "A launcher (START.command on macOS, START.bat on Windows) installs what is needed, asks for the provider and the API key once, and saves the key in a .env file on the user's computer. Projects 02 and 03 use Docker." },
        { label: "Download site", text: "Built with React, Vite, TypeScript and Tailwind CSS and published as a static site: six packages, each with its size and SHA-256, a note that the key is never sent to the site, and a version that still offers the downloads without JavaScript." },
        { label: "Quality checks", text: "Automated browser tests (Playwright) and accessibility checks (axe) run on the site, in light and dark themes." },
      ],
      results: "Published online with six downloadable packages (three projects, for macOS and Windows). The site has no analytics, cookies, forms or backend, and no field for an API key. The launchers have not yet been tested on every platform.",
    },
    fr: {
      intro: "RAG Track est un ensemble de trois assistants de génération augmentée par la recherche (RAG) que chacun peut télécharger et exécuter sur son propre ordinateur, avec le site qui les présente et les distribue. Chaque assistant répond en citant ses sources.",
      problem: "L'objectif : permettre de télécharger un assistant RAG, d'ajouter sa propre clé API et d'interroger ses documents, la clé restant sur son ordinateur sans jamais passer par un site web.",
      solution: [
        { label: "Trois assistants", text: "Un Knowledge Assistant qui lit les fichiers PDF, Word, Markdown, texte, CSV et EPUB et cite le fichier et la page ou la section ; un Research Paper Assistant qui répond avec des citations au niveau de la page sur 18 articles arXiv ; et un Agentic Research Assistant qui planifie, utilise des outils et vérifie sa propre réponse." },
        { label: "Lanceur local", text: "Un lanceur (START.command sur macOS, START.bat sur Windows) installe ce qu'il faut, demande une seule fois le fournisseur et la clé API, et enregistre la clé dans un fichier .env sur l'ordinateur de l'utilisateur. Les projets 02 et 03 utilisent Docker." },
        { label: "Site de téléchargement", text: "Construit avec React, Vite, TypeScript et Tailwind CSS et publié comme site statique : six paquets, chacun avec sa taille et son SHA-256, une mention que la clé n'est jamais envoyée au site, et une version qui propose toujours les téléchargements sans JavaScript." },
        { label: "Contrôles qualité", text: "Des tests de navigateur automatisés (Playwright) et des contrôles d'accessibilité (axe) sont exécutés sur le site, en thèmes clair et sombre." },
      ],
      results: "Publié en ligne avec six paquets à télécharger (trois projets, pour macOS et Windows). Le site n'a ni analytics, ni cookies, ni formulaires, ni backend, et aucun champ pour une clé API. Les lanceurs n'ont pas encore été testés sur toutes les plateformes.",
    },
  },
};
