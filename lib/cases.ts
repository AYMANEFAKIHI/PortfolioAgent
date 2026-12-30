// Case-study text for each project (provided by Aymane). Keys match Project.n.

export type Solution = string | { label: string; text: string }[];
export type Case = { intro: string; problem: string; solution: Solution; results: string; facts?: { value: string; label: string }[]; limits?: string };

export const cases: Record<string, { en: Case; fr: Case }> = {
  "01": {
    en: {
      intro: "The Central Portal is the entry point to EMSI news, services and resources. Built with Yassine Ezziani.",
      problem: "Useful information was spread across groups, documents and separate sites. The goal was to bring news, services and links into one responsive place.",
      solution: "A fast static site in HTML, CSS and vanilla JavaScript. News, services and resources each have their own script, and the portal links to StudyHub, Connect and Delegation. Student requests are collected through forms, so there is no server to maintain.",
      results: "One place for students to find EMSI news, tools and resources.",
    },
    fr: {
      intro: "Le Portail Central est le point d'entrée vers les actualités, services et ressources EMSI. Réalisé avec Yassine Ezziani.",
      problem: "Les informations utiles étaient dispersées entre groupes, documents et sites séparés. L'objectif : réunir actualités, services et liens dans un seul espace responsive.",
      solution: "Un site statique rapide en HTML, CSS et JavaScript vanilla. Actualités, services et ressources ont chacun leur script, et le portail renvoie vers StudyHub, Connect et Delegation. Les demandes des étudiants passent par des formulaires : aucun serveur à maintenir.",
      results: "Un seul endroit où les étudiants trouvent actualités, outils et ressources EMSI.",
    },
  },
  "02": {
    en: {
      intro: "EMSI Connect helps students find someone to swap campus or group with, and find housing near their campus. Built with Yassine Ezziani.",
      problem: "Swap requests and housing offers were lost in group chats. The goal was to make them easy to publish and search.",
      solution: "Three boards in HTML, Tailwind CSS and vanilla JavaScript share one data module written for Supabase, with row-level security rules so only the author can delete a listing. Without a database, the site runs in a clearly labelled demo mode that keeps listings in the browser.",
      results: "Students can filter listings by city and campus instead of scrolling through chats.",
    },
    fr: {
      intro: "EMSI Connect aide les étudiants à trouver avec qui échanger de campus ou de groupe, et à se loger près de leur campus. Réalisé avec Yassine Ezziani.",
      problem: "Les demandes d'échange et les offres de logement se perdaient dans les groupes de discussion. L'objectif : les rendre faciles à publier et à retrouver.",
      solution: "Trois espaces en HTML, Tailwind CSS et JavaScript vanilla partagent un module de données conçu pour Supabase, avec des règles de sécurité par ligne pour que seul l'auteur puisse supprimer son annonce. Sans base de données, le site fonctionne en mode démo, clairement indiqué, et garde les annonces dans le navigateur.",
      results: "Les étudiants filtrent les annonces par ville et campus au lieu de parcourir des conversations.",
    },
  },
  "03": {
    en: {
      intro: "StudyHub is a library of course materials for EMSI students. Built with Yassine Ezziani.",
      problem: "Course files were shared in scattered chats and folders, and were hard to find before exams.",
      solution: "A static HTML, CSS and JavaScript site that organises Google Drive resources by programme, year and module. Files stay on Drive, so the site is light and has no server to fail during exams.",
      results: "Students reach the materials for their module in a few clicks.",
    },
    fr: {
      intro: "StudyHub est une bibliothèque de supports de cours pour les étudiants de l'EMSI. Réalisé avec Yassine Ezziani.",
      problem: "Les fichiers de cours étaient dispersés entre conversations et dossiers, et difficiles à retrouver avant les examens.",
      solution: "Un site statique en HTML, CSS et JavaScript qui classe des ressources Google Drive par filière, année et module. Les fichiers restent sur Drive : le site est léger et n'a pas de serveur qui puisse tomber pendant les examens.",
      results: "Les étudiants accèdent aux supports de leur module en quelques clics.",
    },
  },
  "04": {
    en: {
      intro: "EMSI Delegation explains what class representatives do and how to become one. Built with Yassine Ezziani.",
      problem: "Students did not know what the role involved or which steps to follow.",
      solution: "A static, responsive HTML and CSS site covering the role towards the administration, teachers and students, then the nomination process step by step. Applications to the council go through an online form.",
      results: "The whole process is described in one place that can be shared with any class.",
    },
    fr: {
      intro: "EMSI Delegation explique le rôle des délégués de classe et comment le devenir. Réalisé avec Yassine Ezziani.",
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
      intro: "A chatbot that answers from rules you write yourself. It runs entirely in the browser, with no server and no account.",
      problem: "I wanted a chatbot whose answers anyone could read, change and understand, and that needs no AI service to work.",
      solution: [
        { label: "Rule engine", text: "Each rule has text patterns, possible answers and optional conditions. The first pattern that matches the message wins, and a fallback answers the rest." },
        { label: "Context", text: "The bot can remember a name or a pending question and use it in later answers." },
        { label: "Editor", text: "Rules can be added, edited, deleted, imported and exported as JSON from the page." },
      ],
      results: "A working demo with 11 starter rules. Rules, history and usage counts stay in the visitor's own browser (localStorage).",
    },
    fr: {
      intro: "Un chatbot qui répond à partir de règles que vous écrivez vous-même. Il tourne entièrement dans le navigateur, sans serveur ni compte.",
      problem: "Je voulais un chatbot dont chacun peut lire, modifier et comprendre les réponses, et qui n'a besoin d'aucun service d'IA pour fonctionner.",
      solution: [
        { label: "Moteur de règles", text: "Chaque règle contient des motifs de texte, des réponses possibles et des conditions facultatives. Le premier motif qui correspond au message l'emporte ; une réponse par défaut couvre le reste." },
        { label: "Contexte", text: "Le bot peut retenir un nom ou une question en attente et s'en servir dans les réponses suivantes." },
        { label: "Éditeur", text: "Les règles s'ajoutent, se modifient, se suppriment, s'importent et s'exportent en JSON depuis la page." },
      ],
      results: "Une démo fonctionnelle avec 11 règles de départ. Règles, historique et statistiques restent dans le navigateur du visiteur (localStorage).",
    },
  },
  "07": {
    en: {
      intro: "A tool that turns simple forms into responsive HTML/CSS presentations you can download and keep.",
      problem: "Slide tools often lock the result inside their own format. I wanted presentations that stay plain HTML and CSS, open anywhere and can be edited by hand.",
      solution: "Each template is a folder with its fields (JSON), its HTML and its CSS. The Next.js app builds an editing form from those fields, shows a live preview and exports the whole presentation as a ZIP or a PDF. An admin page adds new templates.",
      results: "18 slide templates for introductions, content and conclusions, with themes for colours and fonts.",
    },
    fr: {
      intro: "Un outil qui transforme de simples formulaires en présentations HTML/CSS responsives, à télécharger et à garder.",
      problem: "Les outils de présentation enferment souvent le résultat dans leur propre format. Je voulais des présentations en HTML et CSS simples, lisibles partout et modifiables à la main.",
      solution: "Chaque modèle est un dossier avec ses champs (JSON), son HTML et son CSS. L'application Next.js construit le formulaire à partir de ces champs, affiche un aperçu en direct et exporte la présentation en ZIP ou en PDF. Une page d'administration permet d'ajouter des modèles.",
      results: "18 modèles de diapositives pour les introductions, contenus et conclusions, avec des thèmes de couleurs et de polices.",
    },
  },
  "08": {
    en: {
      intro: "A free course of 100 Arduino projects, from a first LED to sensors and alarms.",
      problem: "Arduino tutorials are scattered, and many skip the wiring or the reasons behind it. The goal was one path a beginner can follow in order.",
      solution: "Every project page has the same four parts: the concept, the list of components, the wiring pin by pin and the full code with a copy button. A roadmap and a glossary connect the projects. It is plain HTML, CSS and JavaScript, so it loads fast and needs no server.",
      results: "100 projects online in one consistent format, free and without an account.",
    },
    fr: {
      intro: "Un cours gratuit de 100 projets Arduino, de la première LED aux capteurs et aux alarmes.",
      problem: "Les tutoriels Arduino sont dispersés, et beaucoup passent vite sur le câblage ou ses raisons. L'objectif : un seul parcours qu'un débutant peut suivre dans l'ordre.",
      solution: "Chaque page de projet a les mêmes quatre parties : le concept, la liste des composants, le câblage broche par broche et le code complet avec un bouton de copie. Une feuille de route et un glossaire relient les projets. Le site est en HTML, CSS et JavaScript simples : il se charge vite et n'a pas besoin de serveur.",
      results: "100 projets en ligne dans un format unique, gratuits et sans compte.",
    },
  },
  "09": {
    en: {
      intro: "ExamBuilder helps teachers write, lay out and export an exam from one page, with an AI assistant that suggests questions.",
      problem: "Preparing an exam means writing balanced questions, then fighting with the layout in a word processor. The goal was one tool for both, usable in French, English and Arabic.",
      solution: [
        { label: "Editor", text: "Blocks are dragged into place next to a live A4 preview. It is built with React and TypeScript." },
        { label: "AI through the server", text: "The assistant writes questions, reviews an exam and drafts the answer key. Requests go through the Express API, so the Groq key never reaches the browser." },
        { label: "Access control", text: "Every exam, version and score is checked against its owner on the server. Someone else's exam answers as if it did not exist." },
        { label: "Fair daily limit", text: "The limit is checked and counted in a single database update, so sending many requests at once cannot get around it." },
      ],
      results: "Online and usable from a blank page to a printable exam and its answer key. In a test with 45 AI requests sent at the same moment, exactly 30 were accepted.",
      facts: [
        { value: "29", label: "types of exam block, from multiple choice to graphs and formulas" },
        { value: "3", label: "interface languages, including right-to-left Arabic" },
        { value: "30", label: "AI requests a day per teacher, enforced by the server" },
      ],
      limits: "The project has no automated test suite yet, and nothing stops one person from opening several accounts. Those are the next two things to fix.",
    },
    fr: {
      intro: "ExamBuilder aide les enseignants à rédiger, mettre en page et exporter un examen depuis une seule page, avec un assistant IA qui propose des questions.",
      problem: "Préparer un examen, c'est rédiger des questions équilibrées, puis se battre avec la mise en page dans un traitement de texte. L'objectif : un seul outil pour les deux, en français, anglais et arabe.",
      solution: [
        { label: "Éditeur", text: "Les blocs se placent par glisser-déposer à côté d'un aperçu A4 en direct. Il est construit avec React et TypeScript." },
        { label: "IA via le serveur", text: "L'assistant rédige des questions, relit un examen et prépare le corrigé. Les demandes passent par l'API Express : la clé Groq n'atteint jamais le navigateur." },
        { label: "Contrôle d'accès", text: "Chaque examen, version et note est vérifié côté serveur par rapport à son propriétaire. L'examen d'un autre répond comme s'il n'existait pas." },
        { label: "Limite quotidienne fiable", text: "La limite est vérifiée et comptée en une seule mise à jour de la base : envoyer beaucoup de demandes à la fois ne permet pas de la contourner." },
      ],
      results: "En ligne et utilisable de la page blanche à l'examen imprimable et son corrigé. Lors d'un test avec 45 demandes IA envoyées au même moment, exactement 30 ont été acceptées.",
      facts: [
        { value: "29", label: "types de blocs d'examen, du QCM aux graphiques et formules" },
        { value: "3", label: "langues d'interface, dont l'arabe de droite à gauche" },
        { value: "30", label: "demandes IA par jour et par enseignant, contrôlées par le serveur" },
      ],
      limits: "Le projet n'a pas encore de tests automatisés, et rien n'empêche une personne d'ouvrir plusieurs comptes. Ce sont les deux prochains points à corriger.",
    },
  },
  "10": {
    en: {
      intro: "InternIQ helps Moroccan students find internships: it gathers offers, scores them against a CV and drafts the cover letter.",
      problem: "Internship offers in Morocco are spread over many job boards, and students end up sending the same generic letter everywhere. The goal was one place to search, compare and apply.",
      solution: [
        { label: "Search", text: "One search queries 13 sources in parallel, including Rekrute, Emploi.ma, Stagiaire.ma and LinkedIn. If a site is slow or down, the others still answer, and duplicate offers are removed." },
        { label: "Matching", text: "Groq scores each offer against the CV and gives the reasons for and against, so the student sees why an offer fits." },
        { label: "Applications", text: "Cover letters, interview preparation and outreach emails are drafted from the CV and the offer. A tracker follows each application." },
        { label: "Data protection", text: "Accounts and data live in Supabase with Row Level Security. Recruiter contacts are only served to signed-in users." },
      ],
      results: "Online and free, with more than 60 registered accounts.",
      facts: [
        { value: "13", label: "job sources searched at the same time" },
        { value: "60+", label: "registered accounts" },
        { value: "8 s", label: "at most to wait for a slow job board" },
      ],
      limits: "Reading job boards depends on their page layout, so a redesign can break a source until it is updated. Automated checks on each source would be the next step.",
    },
    fr: {
      intro: "InternIQ aide les étudiants marocains à trouver un stage : il rassemble les offres, les note par rapport au CV et prépare la lettre de motivation.",
      problem: "Au Maroc, les offres de stage sont dispersées sur de nombreux sites, et les étudiants finissent par envoyer partout la même lettre générique. L'objectif : un seul endroit pour chercher, comparer et postuler.",
      solution: [
        { label: "Recherche", text: "Une recherche interroge 13 sources en parallèle, dont Rekrute, Emploi.ma, Stagiaire.ma et LinkedIn. Si un site est lent ou en panne, les autres répondent quand même, et les doublons sont retirés." },
        { label: "Correspondance", text: "Groq note chaque offre par rapport au CV et donne les points forts et les écarts : l'étudiant voit pourquoi une offre lui convient." },
        { label: "Candidatures", text: "Lettres de motivation, préparation d'entretien et emails de contact sont rédigés à partir du CV et de l'offre. Un tableau suit chaque candidature." },
        { label: "Protection des données", text: "Comptes et données sont dans Supabase avec Row Level Security. Les contacts des recruteurs ne sont visibles que par les utilisateurs connectés." },
      ],
      results: "En ligne et gratuit, avec plus de 60 comptes inscrits.",
      facts: [
        { value: "13", label: "sources d'offres interrogées en même temps" },
        { value: "60+", label: "comptes inscrits" },
        { value: "8 s", label: "d'attente au maximum pour un site lent" },
      ],
      limits: "La lecture des sites d'emploi dépend de leur mise en page : une refonte peut bloquer une source jusqu'à sa mise à jour. Des contrôles automatiques par source seraient la prochaine étape.",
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
        { label: "Smart assistance", text: "Each new file is analysed and a suggested type and priority are offered to the agent, always editable before validation. After four events, a factual summary is generated automatically to speed up taking a file back over." },
        { label: "Hardest problem", text: "Two access rules ended up calling each other in a loop. Testing with real user sessions instead of the administrator key exposed it, and dedicated database functions fixed it." },
        { label: "Bilingual interface", text: "French and Arabic, with a layout adapted to each reading direction. Roles: agent, division head and administrator, each seeing only what belongs to their function." },
      ],
      results: "Deployed and delivered as my 2026 PFA, with a public tracking portal for citizens and a secured workspace for agents. After the first release I added legal deadlines, approval by the division head, reply templates and a monthly report.",
      facts: [
        { value: "6 weeks", label: "from the first idea to a deployed platform" },
        { value: "11", label: "database tables, each protected by access rules" },
        { value: "2", label: "languages on the public pages, French and right-to-left Arabic" },
      ],
      limits: "Checks were done by hand with demo accounts: automated tests and an external security review are the next steps.",
    },
    fr: {
      intro: "Un registre numérique pour la Province de Sidi Kacem qui suit les dossiers et le courrier administratifs du premier au dernier jour, partagé entre agents et citoyens. Réalisé dans le cadre de mon PFA en 2026.",
      problem: "Les dossiers et le courrier administratifs passent par plusieurs divisions, et les citoyens n'ont aucun moyen simple de savoir où en est leur dossier. L'objectif : un registre unique et traçable où chaque étape est enregistrée, où le citoyen suit l'avancement sans créer de compte, et où les données sensibles restent protégées.",
      solution: [
        { label: "Fonctionnement", text: "Un dossier est enregistré au guichet, par courrier ou depuis le portail citoyen et reçoit automatiquement un code de suivi (format SK-AAAA-NNNNNN). La division concernée l'instruit et le transmet si besoin, et chaque étape est journalisée dans l'historique. Le citoyen suit l'avancement à tout moment avec son code." },
        { label: "Sécurité par conception", text: "L'accès est restreint par rôle et par division au niveau de la base de données avec PostgreSQL Row Level Security, et pas seulement dans l'interface. L'historique est en ajout seul : aucun événement ne peut être modifié ni supprimé. Le portail citoyen n'affiche jamais téléphone, email ou CIN, uniquement l'avancement du dossier." },
        { label: "Aide intelligente", text: "Chaque nouveau dossier est analysé et une suggestion de type et de priorité est proposée à l'agent, toujours modifiable avant validation. Après quatre événements, un résumé factuel se génère automatiquement pour accélérer la reprise d'un dossier." },
        { label: "Problème le plus difficile", text: "Deux règles d'accès s'appelaient en boucle. Les tests avec de vraies sessions utilisateur, plutôt qu'avec la clé administrateur, l'ont révélé, et des fonctions dédiées en base de données l'ont corrigé." },
        { label: "Interface bilingue", text: "Français et arabe, avec une mise en page adaptée au sens de lecture de chaque langue. Rôles : agent, chef de division et administrateur, chacun n'accédant qu'à ce qui relève de sa fonction." },
      ],
      results: "Déployée et livrée pour mon PFA 2026, avec un portail public de suivi pour les citoyens et un espace sécurisé pour les agents. Après la première version, j'ai ajouté les délais légaux, la validation par le chef de division, les modèles de réponse et un rapport mensuel.",
      facts: [
        { value: "6 semaines", label: "de la première idée à une plateforme déployée" },
        { value: "11", label: "tables de base de données, chacune protégée par des règles d'accès" },
        { value: "2", label: "langues sur les pages publiques, le français et l'arabe de droite à gauche" },
      ],
      limits: "Les vérifications ont été faites à la main avec des comptes de démonstration : des tests automatisés et une revue de sécurité externe sont les prochaines étapes.",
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
      results: "Published online with six downloadable packages. The site has no analytics, cookies, forms or backend, and no field for an API key.",
      facts: [
        { value: "3", label: "assistants that cite their sources" },
        { value: "6", label: "downloads, for macOS and Windows" },
        { value: "18", label: "arXiv papers in the research assistant" },
      ],
      limits: "The launchers have not yet been tested on every platform.",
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
      results: "Publié en ligne avec six paquets à télécharger. Le site n'a ni analytics, ni cookies, ni formulaires, ni backend, et aucun champ pour une clé API.",
      facts: [
        { value: "3", label: "assistants qui citent leurs sources" },
        { value: "6", label: "téléchargements, pour macOS et Windows" },
        { value: "18", label: "articles arXiv dans l'assistant de recherche" },
      ],
      limits: "Les lanceurs n'ont pas encore été testés sur toutes les plateformes.",
    },
  },
};
