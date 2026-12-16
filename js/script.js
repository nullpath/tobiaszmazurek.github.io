/* =========================================================================
   Tobiasz Mazurek - portfolio
   Shared behavior for index.html and every portfolio/<slug>/index.html page.
   ========================================================================= */

/* ---------------------------------------------------------- mobile menu */
(function(){
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  if(!btn || !menu) return;
  // phones: PL/EN sits at the top of the menu instead of the crowded bar - a
  // copy, so the language code below wires up both toggles
  const lang = document.querySelector('.header-right .lang-toggle');
  if(lang){
    const row = document.createElement('div');
    row.className = 'mobile-lang';
    row.innerHTML = '<span data-i18n="menu-lang">Język</span>';
    row.appendChild(lang.cloneNode(true));
    menu.prepend(row);
  }
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
})();

/* ------------------------------------------------------- PL/EN language */
(function(){
  const EN = {
    'tag-calisthenics':'Calisthenics','tag-running':'Running','tag-travel':'Travel','name-editor-tools':'Editor Tools','name-route-system':'Route System','title-about':'About - Tobiasz Mazurek','title-career':'Experience - Tobiasz Mazurek','title-projects':'Projects - Tobiasz Mazurek','title-contact':'Contact - Tobiasz Mazurek','title-404':'Page not found - Tobiasz Mazurek','title-editor-tools':'Editor Tools - Tobiasz Mazurek','title-route-system':'Route System - Tobiasz Mazurek',
    'nav-start':'Home','nav-projects':'Projects','nav-about':'About','nav-career':'Experience',
    'nav-contact':'Contact','nav-productions':'Productions','nav-tools':'Tools','nav-games':'Games','nav-all':'All',
    'nav-software':'Software','nav-roadmap':'Roadmap','back-to-projects':'← All projects',
    'filter-all':'All','projects-h2':'12 projects - from game jams to Steam',
    'show-more':'Show all projects',
    'projects-page-h1':'Projects.',
    'projects-page-sub':'12 projects - from game jams to games shipped on Steam. Games made solo, in a team and at game jams, my own Unity tools that speed up day-to-day work, and a commercial route planning app for drivers.',

    'cap-kicker':'Specialization',
    'cap-h2':'What I do.',
    'cap-gameplay-h':'Gameplay systems',
    'cap-gameplay-p':'In Mr Toilet and Nerd Simulator I built gameplay systems from prototype to the Steam release. At Dream Eater I designed enemy AI - decision-making logic that reacts to the player.',
    'cap-network-h':'Multiplayer & networking',
    'cap-network-p':'I’ve built multiplayer layers from scratch: sessions, matchmaking, synchronization. I know dedicated servers and Unity Gaming Services relay and lobby. I’ve worked with NGO, PurrNet, Photon and FishNet.',
    'cap-arch-h':'Code architecture',
    'cap-arch-p':'I split features into independent modules with ECS. I hand repetitive code over to generators - I write my own tools with Source Generators and IL Weaving (Mono.Cecil).',
    'cap-tools-h':'Editor tooling',
    'cap-tools-p':'I write inspectors and drawers the whole team uses, not just me. QuickLoad (open source) cuts the scene-reload wait every time you enter Play Mode.',
    'cap-release-h':'From prototype to Steam',
    'cap-release-p':'On both games I was there from the first prototypes to launch. I know what it takes to get a game from “works on my machine” to “works for players”: optimization, stability and platform requirements.',
    'cap-ai-h':'Working with AI',
    'cap-ai-p':'I work with Claude, including directly inside the Unity editor via MCP - the AI sees the scene and the project code and speeds up routine work, while architecture and technical decisions stay with me.',
    'about-page-kicker':'About','about-page-h1':'Not just <em>code</em>.',
    'about-page-sub':'What drives me at work, how I spend my free time, and what I play when I’m not coding.',

    'side-status-label':'Status','side-focus-label':'Focus','side-tech-label':'Technologies',
    'type-game':'Game','type-tool':'Unity tool','type-app':'Application',
    'side-steam-btn':'View on Steam','next-project-eyebrow':'Next project',

    'side-status-1':'Released on Steam','side-focus-1':'Gameplay programming',
    'side-status-2':'Released on Steam','side-focus-2':'Gameplay & minigames',
    'side-status-8':'In development','side-focus-8':'Architecture / Source Generators',
    'side-status-9':'In development','side-focus-9':'Developer tooling',
    'side-status-10':'Internal use','side-focus-10':'Custom editor tools',
    'side-status-11':'Work in progress','side-focus-11':'Internal systems',
    'side-status-6':'Solo project','side-focus-6':'Full development',
    'side-status-blade':'Team project','side-focus-blade':'Combat & gameplay systems',
    'side-status-4':'Team project','side-focus-4':'Gameplay programming',
    'side-status-7':'Team project','side-focus-7':'Full gameplay',
    'side-status-5':'Team project','side-focus-5':'Lead programmer',
    'side-status-12':'Commercial project','side-focus-12':'App & navigation',


    'card-teaser-quickload':'A tool that speeds up scene reloading in Unity.',
    'side-status-quickload':'Stable','side-focus-quickload':'Unity editor tooling',
    'side-github-btn':'View on GitHub','side-code-btn':'Code on GitHub','side-itch-btn':'Play on itch.io',
    'section-how':'How it works','code-you-write':'You write','code-gen-creates':'Generator creates',

    'hero-loc':'open to remote / relocation',
    'hero-kicker':'Hey, great to have you here 👋',
    'hero-h1':'Software <em>Developer</em>.',
    'hero-sub':'I design and build games, tools and applications in Unity and .NET. I’ve shipped games on Steam, built multiplayer systems, and created custom tooling with Source Generators and IL Weaving.',
    'hero-code-based':'Poznań / remote','hero-code-avail':'full-time · available now',
    'hero-scroll':'Scroll',
    'u-avail':'Now · full-time',
    'variant-software':'Software','variant-gamedev':'Gamedev',
    'hero-cta-contact':'Get in touch','hero-cta-projects':'See projects','code-samples':'Code samples',
    'hero-avail':'Open to full-time roles · available immediately · Poznań / remote',
    'hero-stat-unity':'<strong>5+</strong> years in Unity',
    'hero-stat-commercial':'<strong>2.5+</strong> years professionally',
    'hero-stat-steam':'<strong>2</strong> games on Steam',
    'about-stat1':'years in Unity','about-stat2':'projects','about-stat3':'titles on Steam',

    'roadmap-eyebrow':'Roadmap',
    'roadmap-h3':"What's next",
    'roadmap-p':"What I'm currently working on, or planning to pick up soon:",
    'roadmap-status-0':'In production',
    'roadmap-status-1':'Still developing - aiming for the Unity Asset Store',
    'roadmap-status-2':'Still developing - aiming for the Unity Asset Store',

    'about-h-0':'This is my turf','about-h-1':'This is me','about-h-2':'What I play',
    'about-p-0':'I like simple solutions to hard problems. I don’t like code that only I understand.',
    'about-p-0b':'I stick to proven architecture principles and design patterns - and when I need to, I go deeper: Reflection, IL Weaving, Source Generators. I’ve built a fair number of dependency injection systems that the whole team uses, not just me.',
    'about-p-0b-split':'I get along well within a team - I’ve worked solo, in small teams (game jams, university projects), and in a production team. Communication has never been a problem for me.',
    'about-p-1':'Calisthenics and running keep me in enough shape that the screen hasn’t fully absorbed me yet - winning, for now. I watch my diet too, though I don’t always beat the midnight pizza.',
    'about-p-1b':'Gaming has always been a passion of mine - not just downtime, but inspiration for my own projects. I pick up a squash racket sometimes, and whenever I get the chance, I pack a bag and disappear somewhere new - the best reset I know.',
    'about-p-2-lead':'Gaming has been with me forever, long before I ever thought about writing code.',
    'about-p-2-rest':'I’ve played a ton of titles across genres, from soulslikes to shooters. Lately I’m most into FPS games and extraction shooters. I’m still waiting for a properly finished version of The Day Before to come out - probably in a different universe.',
    'about-steam-link':'My Steam profile ↗',
    'testimonials-kicker':'References',
    'about-quote':'“An engaged, eager learner - open to feedback and consistently leveling up, from writing clean code, to problem-solving, to working with a repo. A reliable, ambitious, trustworthy collaborator.”',
    'about-quote-cite':'- Radosław Kozaczuk, 2025',
    'about-quote2':'“You could always count on him - he was always happy to support other team members and share his knowledge. I can confidently recommend Tobiasz as an engaged, competent, and trustworthy person.”',
    'about-quote2-cite':'- reference, Radikate, 2026',

    'career-kicker':'Career',
    'career-h2':'Step by step, from a student club to Steam',
    'career-edu-kicker':'Education',
    'career-edu-h2':'Learning',
    'career-work-kicker':'Experience',
    'career-work-h2':'Work experience',
    'career-date-0':'2017 - 2021','career-title-0':'Technical school - Refrigeration &amp; Air Conditioning',
    'career-desc-0':'Transport-Electrical School Complex, Ostrów Wielkopolski. Before I started programming, I was training in a completely different trade.',
    'career-date-1':'March 2021 - March 2024','career-title-1':'University of Lower Silesia',
    'career-desc-1':'Computer Science, Game Programming track - where my journey really began.',
    'career-date-2':'May 2021 - March 2024','career-title-2':'Hello IT student club',
    'career-desc-2':'I joined a student tech club at university - my first real Unity projects, game jams (Popiel, Fluffy Savior), and my first taste of working in a team toward a shared goal.',
    'career-date-3':'11.2022 - 06.2023','career-title-3':'Dream Eater Interactive','career-meta-3':'Unity Developer · Oleśnica · remote',
    'career-desc-3':'I worked as a Unity programmer. I was responsible for the multiplayer layer: session management, matchmaking, and data sync between clients. I also designed and implemented enemy AI, including the decision logic driving their behavior toward the player. I built both systems from scratch, from architecture to a working implementation.',
    'career-date-4':'07.2024 - 04.2025','career-title-4':'New Ance Studios','career-meta-4':'Unity Developer · Warsaw · remote',
    'career-desc-4':'I worked as a Unity programmer on the networking layer of a cross-platform multiplayer battle royale, as part of a remote team.',
    'career-date-5':'04.2025 - 07.2026','career-title-5':'Radikate','career-meta-5':'Unity Developer · Warsaw · remote',
    'career-desc-5':'I worked as a programmer on <strong>Nerd Simulator</strong> and <strong>Mr Toilet</strong> - writing code from early prototypes through to finished features, and building custom inspectors to make the rest of the team’s work easier. Both games were released on Steam.',
    'career-date-6':'07.2026 - present','career-title-6':'Own game','career-meta-6':'Unity Developer · indie',
    'career-desc-6':'I’m developing my own game - working on it solo, aiming for a demo release in January 2027. More details closer to launch.',
    'career-date-7':'09.2025 - present','career-title-7':'PHU Ewa Mądrzak','career-meta-7':'Software Developer (IT Specialist) · Raszków','tag-automation':'Automation',
    'career-desc-7':'Designed and shipped an Android route-planning app with turn-by-turn navigation for the company’s drivers, streamlining daily route planning. Developed it in an AI-assisted workflow with Claude, owning the architecture, requirements, code review and testing. Provided hardware maintenance, diagnostics and end-user technical support.',

    'skills-kicker':'Skills',
    'skills-h2':'What I work with day to day',
    'skills-lbl1':'Languages','skills-lbl2':'Engines','skills-lbl3':'Tooling',
    'skills-lbl4':'Networking & Backend','skills-lbl5':'Plugins','skills-lbl6':'Workflow',
    'skills-lvl-basic':'basic',

    'card-eyebrow-1':'Gameplay Programmer · Steam','card-eyebrow-2':'Gameplay Programmer · Steam',
    'card-eyebrow-8':'Tools / Systems · Unity','card-eyebrow-9':'Unity Tooling · In development',
    'card-eyebrow-10':'Unity Tooling · Internal','card-eyebrow-11':'Tool · Work in progress',
    'card-eyebrow-6':'Game Programmer · Solo project','card-eyebrow-blade':'Gameplay Programmer · Team project',
    'card-eyebrow-4':'Gameplay Programmer · Team project','card-eyebrow-7':'Game Programmer · Team project',
    'card-eyebrow-5':'Game Programmer · Team project','card-eyebrow-12':'Software / Navigation · Commercial',
    'card-eyebrow-quickload':'Unity Tooling · Stable',

    'card-teaser-1':'A public restroom management simulator.',
    'card-teaser-2':'A comedic adventure about moving out of mom’s house.',
    'card-teaser-8':'A library for communication between game systems in Unity.',
    'card-teaser-9':'A developer console for testing code while the game runs.',
    'card-teaser-10':'A set of tools that speed up work in the Unity Editor.',
    'card-teaser-11':'Smaller support systems for day-to-day game dev work.',
    'card-teaser-6':'An arcade game about surviving the winter.',
    'card-teaser-blade':'A hack and slash about fighting waves of enemies.',
    'card-teaser-4':'A cyberpunk-styled Tower Defense.',
    'card-teaser-7':'An arcade game about saving a cat planet.',
    'card-teaser-7-jam':'An arcade game about saving a cat planet.',
    'card-teaser-5':'A game based on the legend of Popiel.',
    'card-teaser-12':'A route planning and navigation app for drivers.',
    'p11-p':'These aren’t big, standalone products - they’re smaller support systems that speed up my day-to-day game dev work. Once they hit a more stable version, I plan to release them publicly, for free:',
    'p11-list':'<li>LScene - a scene loader with network-loading support, built around a core / menu / map architecture</li><li>Storex - a game-state save system</li><li>Config Injector - reflection-based config injection from Resources</li><li>Hermes - my own opinionated DI architecture inspired by Zenject</li>',
    'p12-about':'Drivers collecting waste from many stops a day needed a clear stop order instead of planning the route by hand on a map. I built the app for a waste-management company.',
    'p12-role':'The app was built in a workflow with an AI agent (Claude): I designed the architecture and requirements, supervised the implementation, and reviewed and tested the code.',
    'pblade-about':'You fight successive waves of enemies from a top-down view, combining a basic attack with a set of skills that need time to recharge after each use.',
    'pblade-role':'I was responsible for the combat system, enemy waves, game flow, and the full skill set along with the damage system - everything except the enemy AI itself.',
    'p10-about':'Nobody brags about editor tools in a first interview, yet they’re what speeds up the whole team the most. This is a set of smaller Unity tools used day to day.',
    'p10-role':'I designed and built all of the tools. They’re tied together by my own attribute- and reflection-based reference injection system, plus the <code>[OnValueChange]</code> attribute, which generates a backing field via IL Weaving.',
    'p6-about':'A multi-level arcade game made in 2 days at the Hello IT game jam. You play a galaxy defender saving a cat planet from destruction - destroying enemy comets and dodging attacks. Each planet is its own minigame with its own set of threats.',
    'p6-role':'I was the programmer, responsible for every layer of gameplay - from controls and collision, through enemy wave logic, to the scoring system and transitions between planets.',
    'p5-about':'An endless arcade game - a lumberjack has to gather enough wood to survive the winter, chopping a tree into pieces with a single hit. There are 3 difficulty levels and different maps, so every run looks and plays a little differently.',
    'p5-role':'I coded the whole thing myself. I also managed assets from external artists and a sound designer and integrated them into the game. This project taught me how to really tie every piece together into one coherent whole - from the first prototype to the finished product.',
    'p2-about':'Yes, it’s literally a simulator about cleaning a public restroom - sometimes the best gameplay hides in the least glamorous premise. You clean, collect fees, deal with freeloaders, and grow your bathroom empire.',
    'p2-role':'I owned the full range of gameplay systems - from early prototypes to the game’s release:',
    'p2-role-2':'<li><strong>Save system:</strong> saving world state, economy, and player progress.</li><li><strong>Toilet upgrades:</strong> shop, purchase validation, and price balancing.</li><li><strong>Mechanics:</strong> plunger combat, object throwing with a power bar, door mechanics.</li><li><strong>Wheel of fortune</strong> and an NPC with its own behavior logic.</li><li><strong>Tutorial</strong> and contextual hints.</li><li><strong>Settings:</strong> menu with key rebinding.</li><li><strong>Launch support</strong> and post-release updates.</li>',
    'p1-about':'A short, comedic adventure where you help forty-year-old Mervin move out of his mom’s house - through absurd odd jobs and even more absurd trouble.',
    'p1-role':'I implemented the key gameplay, UI, and minigame systems:',
    'p1-role-2':'<li><strong>Room customization:</strong> furnishing and personalization tied to the game’s economy.</li><li><strong>Character needs and stats</strong> plus the HUD: needs, clock, and date.</li><li><strong>Save system:</strong> saving world and quest state.</li><li><strong>Minigames:</strong> trash sorting and an endless runner.</li><li><strong>SMOKE:</strong> an in-game app with minigames, including a clicker.</li><li><strong>Settings:</strong> pause and key rebinding.</li><li><strong>Launch support</strong> and post-release updates.</li>',
    'p4-about':'Made in 2 days at a Polish gamedev community game jam, by a three-person team. The goal is to defeat Popiel by collecting mice across three different maps. The map changes once you’ve gathered everything needed for that round.',
    'p4-role':'I was the team’s lead programmer, responsible for gameplay - the mouse-collecting logic, map switching, and round-end conditions.',
    'p-quickload-about':'Testing a single scene in Unity usually means manually replaying the whole startup flow first - spinning up the Init Scene, managers, and DontDestroyOnLoad objects before you even reach what you actually want to check.',
    'p-quickload-about-2':'QuickLoad automates this - one click starts Play Mode from any scene.',
    'p-quickload-role':'I designed and built the whole tool - from the editor toolbar extension to Multiplayer Play Mode support.',
    'p9-about':'Testing a single method in a built game usually requires a separate debug panel or another build with added test code. Runtime Inspector is a slide-out developer console that runs inside the game build - any method becomes a strongly typed command you can call without writing a dedicated panel.',
    'p9-role':'I’m designing and building the whole tool. Choosing reflection over IL weaving was deliberate - I also built a Mono.Cecil version, but this isn’t a hot path, and one consistent system is easier to maintain. Debug-only methods are protected from IL2CPP stripping with a <code>[Preserve]</code> attribute.',
    'p8-about':'As a Unity project grows, systems start depending on each other - through manager references, singletons, and hand-written interfaces. Simply Signals replaces them with one strongly typed communication API, with no direct references and no memory allocations.',
    'p8-role':'I’m designing and building the whole system. The public API is generated by a Roslyn Source Generator, and Mono.Cecil automatically adds receiver registration in <code>Awake</code>/<code>OnDestroy</code>.',
    'p3-about':'You defend a path from waves of enemies by placing and upgrading defense turrets. The game was built by a four-person team as a university project.',
    'p3-role':'I was the gameplay programmer. We followed SCRUM throughout - short sprints, stand-ups, retrospectives, planning.',
        'p12-features':'<li>Generating collection routes in GPX format.</li><li>Point-by-point navigation along the planned route - no manual stop-by-stop planning.</li>',
    'p10-features':'<li><strong>Anchor Converter</strong> - turns UI elements into screen-relative anchors.</li><li><strong>Font Auto-Size Converter</strong> - unifies text scaling across resolutions.</li><li><strong>Interface Drawer</strong> - draws interfaces in the Inspector, something Unity can’t do out of the box.</li>',
    'p-quickload-features':'<li><strong>Working scene restoration</strong> - on exiting Play Mode, the editor automatically restores the set of scenes that were open before it started.</li><li><strong>Init Scene as the entry point</strong> - the initialization scene creates shared systems (managers, services) and is unloaded once the target scene loads. Only objects marked DontDestroyOnLoad remain in memory.</li><li><strong>Multiplayer Play Mode support</strong> - virtual player instances (editor clones) go through the same initialization process, so each one has the full set of shared systems.</li><li><strong>Configuration validation</strong> - a missing Init Scene in the project settings is reported in the console along with instructions to fix it, instead of causing silent failures.</li>',
    'p9-features':'<li><strong>Call log</strong> - every command is recorded with its arguments and result, making bugs easier to reproduce and report.</li><li><strong>Nested commands</strong> - the result of one command can be passed as an argument to the next.</li><li><strong>Two command spaces</strong> - <code>/</code> for game commands (autocomplete, nesting) and <code>!</code> for tool commands (list, help, select, undo, clear), listed separately.</li><li><strong>Async and Coroutine support</strong> - methods returning <code>IEnumerator</code>/<code>Task</code> run as coroutines on a dedicated runner, with their status shown live in the log.</li><li><strong>Undo/Redo</strong> - commands marked Undoable store their state before and after execution, so a change can be reverted without restarting the scene.</li>',
    'p8-features':'<li><strong>Declared in an interface</strong> - a signal is a method in an interface that extends <code>ISignalsSource</code>. A Source Generator turns it into its own strongly typed method, e.g. <code>Signals.OnLoadLevel(...)</code>, callable regardless of assembly.</li><li><strong>Receiving via an attribute</strong> - the receiver method is marked with a generated attribute, e.g. <code>[OnLoadLevel]</code>.</li><li><strong>Compile-time errors</strong> - signals have no string keys, so a wrong name or wrong parameters in a call fail at compile time, not at runtime.</li><li><strong>IntelliSense hints</strong> - the generated methods and attributes show up in the IDE along with the signal’s type and parameters.</li><li><strong>Zero allocations</strong> - sending signals puts no load on the Garbage Collector.</li>',
    'section-about':'About the project','section-features':'Features','section-role':'My role',

    'contact-kicker':'Contact',
    'contact-h2':'Looking for a C# developer<br>for your team?',
    'contact-page-h1':'Let’s talk<br>about your <em>project</em>.',
    'contact-page-sub':'Looking for a C# developer to work with - full-time, project-based, or a one-off job? Pick whatever fits.',
    'menu-lang':'Language','notfound-kicker':'Error 404','notfound-h1':'No such<br><em>page</em>.','notfound-home':'Home page',
    'notfound-sub':'The link may have changed or there is a typo in the address. Go back to the home page or have a look at the projects.',
    'contact-page-sign-off':'Have a great day - talk soon!',
    'contact-p1':'Let’s talk about what needs building. I usually reply within 24h.',
    'contact-p2':'If you’d like to talk shop or just chat about game dev in general - I’m always up for it, and if you’re nearby, we might even grab a beer.',
    'contact-p3':'I also build sites like this on commission, and teach Unity one-on-one.',
    'contact-reference':'Reference ↓','contact-cv-refs':'CV / References','contact-refs':'References',
    'cw-copy':'copy ⧉','cw-call':'call ↗','cw-open':'open ↗','cw-get':'download ↓','contact-github-old-inline':'Tobiasz2817 (old account)',
    'contact-discord':'Discord',
    'contact-phone':'Phone','contact-location':'Location','contact-location-value':'Poznań / remote',
    'contact-github-new':'GitHub','contact-github-old':'GitHub (old)',
    'contact-cv-pl-label':'CV (PL)','contact-cv-en-label':'CV (EN)',
    'foot-github-new':'GitHub (new)','foot-github-old':'GitHub (old)',
    'contact-copyright':'© 2026 Tobiasz Mazurek',
  };

  // alt / aria-label text, keyed by the Polish original - image descriptions and
  // button labels are spread over 17 pages, so they are matched by text, not keys
  const EN_ATTR = {
    'Główna nawigacja':'Main navigation',
    'Otwórz menu':'Open menu',
    'Filtruj projekty':'Filter projects',
    'Zamknij':'Close',
    'Widok':'View','Widok: Software':'View: Software','Widok: Gamedev':'View: Gamedev',
    'Przejdź do projektu Mr Toilet':'Go to the Mr Toilet project',
    'Przejdź do projektu Nerd Simulator':'Go to the Nerd Simulator project',
    'Przejdź do projektu Indian Lumberjack':'Go to the Indian Lumberjack project',
    'Przejdź do projektu Blade River':'Go to the Blade River project',
    'Kopiuj adres e-mail':'Copy e-mail address',
    'Przejdź do kontaktu':'Go to contact',
    'Przejdź do projektu Simply Signals (Source Generator)':'Go to the Simply Signals project (Source Generator)',
    'Przejdź do sekcji Czym się zajmuję':'Go to the What I do section',
    'Poprzednie zdjęcie':'Previous photo',
    'Następne zdjęcie':'Next photo',
    'QuickLoad - przycisk Play w toolbarze Unity':'QuickLoad - Play button in the Unity toolbar',
    'Nerd Simulator - grafika ze strony Steam':'Nerd Simulator - Steam store artwork',
    'Mr Toilet - grafika ze strony Steam':'Mr Toilet - Steam store artwork',
    'Blade River - starcie z wrogami na polanie':'Blade River - fighting enemies in a clearing',
    'System tras - ikona projektu':'Route System - project icon',
    'Space Defense - widok z góry na całą mapę':'Space Defense - top-down view of the whole map',
    'Popiel - zrzut ekranu z rozgrywki':'Popiel - gameplay screenshot',
    'Indian Lumberjack - rozgrywka, wariant leśny':'Indian Lumberjack - gameplay, forest variant',
    'Fluffy Savior - rozgrywka, niszczenie komet':'Fluffy Savior - gameplay, destroying comets',
    'Zrzut ekranu: CS2':'Screenshot: CS2',
    'Zdjęcie: przy pracy':'Photo: at work',
    'Zdjęcie: ja':'Photo: me',
    'Struktura projektu Unity z folderem SimplySignals w Plugins':'Unity project structure with the SimplySignals folder in Plugins',
    'Struktura projektu - foldery Plugins i Resources':'Project structure - Plugins and Resources folders',
    'Simply Signals - struktura projektu Unity':'Simply Signals - Unity project structure',
    'Runtime Inspector - konsola deweloperska z listą komend':'Runtime Inspector - developer console with the command list',
    'Zdjęcie: wyjazd':'Photo: on a trip',
    'Zdjęcie: widok z podróży':'Photo: a view from my travels',
    'Zdjęcie: warsztat':'Photo: workshop',
    'Zdjęcie: trzecie':'Photo: third',
    'Zdjęcie: squash':'Photo: squash',
    'Zdjęcie: setup do gier':'Photo: gaming setup',
    'Zdjęcie: przy monitorze':'Photo: at the monitor',
    'Zdjęcie: portret':'Photo: portrait',
    'Zdjęcie: na mieście':'Photo: out in the city',
    'Zdjęcie: na co dzień':'Photo: everyday',
    'Zdjęcie: kod':'Photo: code',
    'Zdjęcie: bieganie':'Photo: running',
    'Struktura atrybutu OnValueChange z IL Weaverem':'OnValueChange attribute structure with the IL weaver',
    'Space Defense - ekran menu głównego':'Space Defense - main menu screen',
    'Space Defense - bliższy widok na tor wroga':'Space Defense - closer view of the enemy path',
    'Simply Signals - zrzut ekranu 3':'Simply Signals - screenshot 3',
    'Simply Signals - widok w inspektorze Unity':'Simply Signals - view in the Unity Inspector',
    'Runtime Inspector - konsola deweloperska':'Runtime Inspector - developer console',
    'Runtime Inspector - autouzupełnianie komend':'Runtime Inspector - command autocomplete',
    'QuickLoad - ustawienia Init Scene w Project Settings':'QuickLoad - Init Scene settings in Project Settings',
    'Popiel - ekran menu':'Popiel - menu screen',
    'Nerd Simulator - grafika z opisu gry':'Nerd Simulator - artwork from the game description',
    'Narzędzia edytorskie - struktura projektu':'Editor Tools - project structure',
    'Mr Toilet - grafika z opisu gry':'Mr Toilet - artwork from the game description',
    'Indian Lumberjack - wybór mapy':'Indian Lumberjack - map selection',
    'Indian Lumberjack - rozgrywka, wariant nocny':'Indian Lumberjack - gameplay, night variant',
    'Indian Lumberjack - menu główne':'Indian Lumberjack - main menu',
    'Fluffy Savior - zrzut ekranu':'Fluffy Savior - screenshot',
    'Blade River - walka z falą rycerzy':'Blade River - fighting a wave of knights',
    'Blade River - ekran wczytywania':'Blade River - loading screen',
  };
  const PL_ATTR = Object.fromEntries(Object.entries(EN_ATTR).map(([pl, en]) => [en, pl]));
  function applyAttrs(lang, root){
    (root || document).querySelectorAll('[alt],[aria-label],[title]').forEach(el => {
      ['alt', 'aria-label', 'title'].forEach(a => {
        const v = el.getAttribute(a);
        if(!v) return;
        const pl = PL_ATTR[v] || v; // also copes with alts the filmstrip swaps in
        el.setAttribute(a, lang === 'en' && EN_ATTR[pl] ? EN_ATTR[pl] : pl);
      });
    });
  }

  let PL = null;

  function captureOriginal(){
    PL = {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      PL[el.dataset.i18n] = el.innerHTML;
    });
  }

  function applyLang(lang, remember = true){
    if(!PL) captureOriginal();
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = (lang === 'en' && EN[key] !== undefined) ? EN[key] : PL[key];
    });
    applyAttrs(lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    if(remember){ try{ localStorage.setItem('site-lang', lang); }catch(e){} }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  // First visit: follow the browser language - Polish browser gets PL (the
  // pages are written in Polish), anything else gets EN. A choice made with
  // the PL/EN switch is remembered and always wins over the browser.
  let saved = null;
  try{ saved = localStorage.getItem('site-lang'); }catch(e){}
  const browser = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
  const initial = saved === 'pl' || saved === 'en' ? saved : (browser.startsWith('pl') ? 'pl' : 'en');
  if(initial === 'en') applyLang('en', !!saved);

  window.__i18n = { applyLang, applyAttrs, EN };
})();

/* --------------------------------------------------- CV links
   Every [data-cv-link] points at the CV for the current view and language:
   Gamedev -> Unity, Software -> .NET. Links with data-cv-lang keep that
   language (the PL / EN pair in the footer); the rest follow the site. */
(function(){
  const links = document.querySelectorAll('[data-cv-link]');
  if(!links.length) return;
  const root = document.documentElement;
  function syncCvLinks(){
    const stack = root.getAttribute('data-variant') === 'software' ? 'NET' : 'Unity';
    links.forEach(a => {
      const lang = (a.dataset.cvLang || root.lang) === 'en' ? 'EN' : 'PL';
      const file = 'CV_Tobiasz_Mazurek_' + lang + '.pdf';   // cv/<Unity|NET>/CV_Tobiasz_Mazurek_<PL|EN>.pdf
      a.href = a.href.replace(/(?:Unity|NET)\/CV_Tobiasz_Mazurek[^/]*\.pdf/, stack + '/' + file);
      const name = a.querySelector('[data-cv-name]');   // file name shown on the contact page
      if(name) name.textContent = file;
    });
  }
  document.addEventListener('langchange', syncCvLinks);
  new MutationObserver(syncCvLinks).observe(root, { attributes:true, attributeFilter:['data-variant'] });
  syncCvLinks();
})();

/* ------------------------------------------------------------ filters
   "Wszystko" shows every .grid-group (Gry/Narzędzia/Oprogramowanie) stacked
   with its own heading - toggling whole groups, not individual cards, is
   what gives each category a clear labeled section while scrolling instead
   of a single mixed grid. */
(function(){
  const chips = document.querySelectorAll('.filter-chip');
  const groups = document.querySelectorAll('.grid-group');
  if(!chips.length || !groups.length) return;

  function apply(group){
    groups.forEach(section => {
      section.style.display = (group === 'all' || section.dataset.groupSection === group) ? '' : 'none';
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      apply(chip.dataset.filter);
    });
  });

  const initial = document.querySelector('.filter-chip.active') || chips[0];
  apply(initial.dataset.filter);
})();

/* ------------------------------------------- cover + filmstrip
   Pairs every .filmstrip with the .project-cover that precedes it, so the
   same swap-on-click behavior works whether there's one pair on the page
   (project detail pages) or several (the About page timeline). Each thumb
   can carry data-orientation="portrait" - the cover snaps between two
   static size presets (landscape default, portrait via .is-portrait)
   instead of resizing to match each photo's real aspect ratio. A chapter
   keeps ONE preset for all its photos even if some aren't a perfect ratio
   match - switching box shape mid-gallery as you click thumbnails felt
   like a jarring jolt, so consistency within a chapter wins over a
   perfect per-photo fit. */
(function(){
  document.querySelectorAll('.filmstrip').forEach(filmstrip => {
    const sib = filmstrip.previousElementSibling;
    if(!sib || !sib.classList.contains('project-cover')) return;
    const cover = sib.querySelector('img');
    if(!cover) return;
    // thumbs are read live, so a clip thumb prepended later (project loop
    // clips below) takes part in the same active/selection handling
    const thumbsOf = () => Array.from(filmstrip.querySelectorAll('button'));
    if(!thumbsOf().length) return;

    // a trailer thumb (.is-trailer) is either a YouTube video (data-yt="<id>",
    // its still as the image) or a local file (data-video="<url>", the first
    // photo as the image). Selected, the cover shows that image with a play
    // button; the player exists only after play is clicked and is removed on
    // any other pick, which also stops it.
    const stopTrailer = () => { const p = sib.querySelector('.cover-trailer'); if(p) p.remove(); };
    function playTrailer(){
      const active = filmstrip.querySelector('button.active');
      if(!active || !active.classList.contains('is-trailer') || sib.querySelector('.cover-trailer')) return;
      let player;
      if(active.dataset.yt){
        player = document.createElement('iframe');
        player.src = 'https://www.youtube-nocookie.com/embed/' + active.dataset.yt + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
        player.title = cover.alt;
        player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        player.allowFullscreen = true;
      } else {
        player = document.createElement('video');
        ['controls', 'autoplay', 'playsinline'].forEach(a => player.setAttribute(a, ''));
        player.poster = cover.src;
        player.src = active.dataset.video;
      }
      player.className = 'cover-trailer';
      sib.appendChild(player);
    }
    let playBtn = null;
    function addPlayButton(){
      if(playBtn) return;
      playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'cover-play';
      playBtn.setAttribute('aria-label', 'Trailer');
      playBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
      sib.appendChild(playBtn);
      // the whole still starts the trailer (the lightbox skips video covers)
      sib.addEventListener('click', () => { if(sib.classList.contains('is-video')) playTrailer(); });
    }
    if(filmstrip.querySelector('.is-trailer')) addPlayButton();

    function select(btn){
      const thumbImg = btn.querySelector('img');
      stopTrailer();
      cover.src = thumbImg.src;
      cover.alt = thumbImg.alt;
      thumbsOf().forEach(t => t.classList.toggle('active', t === btn));
      sib.classList.toggle('is-portrait', btn.dataset.orientation === 'portrait');
      sib.classList.toggle('is-video', btn.classList.contains('is-trailer'));
    }
    filmstrip.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if(btn && filmstrip.contains(btn)) select(btn);
    });
    // the gallery follows the images/ folder: a photo whose file is gone drops
    // out, and on project pages numbered photos added after the last one
    // (<prefix>-4.jpg, -5.jpg...) are appended - renaming, removing or adding
    // a file needs no change in the HTML
    function drop(btn){
      if(!btn.isConnected) return;
      const wasActive = btn.classList.contains('active');
      btn.remove();
      const rest = thumbsOf();
      if(wasActive && rest.length) select(rest[0]);
    }
    const watch = btn => {
      const img = btn.querySelector('img');
      if(img.complete && img.naturalWidth === 0) return false;
      img.addEventListener('error', () => drop(btn));
      return true;
    };
    thumbsOf().forEach(btn => { if(!watch(btn)) btn.remove(); });
    if(!thumbsOf().length) return;
    const thumbs = thumbsOf();
    select(thumbs.find(t => t.classList.contains('active')) || thumbs[0]);

    const photoRe = /^(.*\/)?([\w-]+?)-(\d+)\.(?:jpe?g|png|webp)(\?.*)?$/;
    const numbered = thumbs.map(b => b.querySelector('img').getAttribute('src').match(photoRe)).filter(Boolean);
    if(window.fetch && numbered.length && /\/portfolio\//.test(location.pathname)){
      const [, dir = '', prefix, , query = ''] = numbered[0];
      const title = (document.querySelector('h1') || {}).textContent || prefix;
      const head = url => fetch(url, { method:'HEAD' }).then(res => res.ok, () => false);
      const find = n => ['jpg', 'png', 'webp'].reduce((p, ext) => p.then(hit => hit ||
        head(dir + prefix + '-' + n + '.' + ext + query).then(ok => ok && dir + prefix + '-' + n + '.' + ext + query)), Promise.resolve(false));
      const next = n => find(n).then(src => {
        if(!src) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        const img = document.createElement('img');
        img.src = src;
        img.alt = title + (document.documentElement.lang === 'en' ? ' - screenshot ' : ' - zrzut ekranu ') + n;
        btn.appendChild(img);
        filmstrip.appendChild(btn);
        watch(btn);
        return next(n + 1);
      });
      next(Math.max(...numbered.filter(m => m[2] === prefix).map(m => +m[3])) + 1);
    }

    // data-trailer="<url>" on the filmstrip: once a HEAD request finds the
    // file, its thumb goes first and starts selected; without it nothing changes.
    // The thumb / cover still is <same name>.jpg next to the video when that
    // file exists, otherwise a frame grabbed from the video itself (the first
    // photo if even that fails).
    const trailer = filmstrip.dataset.trailer;
    const exists = url => fetch(url, { method:'HEAD' }).then(res => res.ok, () => false);
    function grabFrame(src){
      return new Promise(resolve => {
        const v = document.createElement('video');
        const done = url => { clearTimeout(timer); v.removeAttribute('src'); v.load(); resolve(url); };
        const timer = setTimeout(() => done(null), 8000);
        v.muted = true;
        v.playsInline = true;
        v.preload = 'auto';
        // a frame a little way in - trailers often open on black
        v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(3, (v.duration || 4) / 4); }, { once:true });
        v.addEventListener('seeked', () => {
          try{
            const c = document.createElement('canvas');
            c.width = v.videoWidth;
            c.height = v.videoHeight;
            c.getContext('2d').drawImage(v, 0, 0);
            done(c.toDataURL('image/jpeg', 0.85));
          }catch(e){ done(null); }
        }, { once:true });
        v.addEventListener('error', () => done(null), { once:true });
        v.src = src;
      });
    }
    if(trailer && window.fetch) exists(trailer).then(ok => {
      if(!ok) return;
      const still = trailer.replace(/\.\w+(\?|$)/, '.jpg$1');
      return exists(still).then(has => has ? still : grabFrame(trailer)).then(src => {
        const first = filmstrip.querySelector('button');
        const firstImg = first.querySelector('img');
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'is-trailer';
        thumb.dataset.video = trailer;
        const img = document.createElement('img');
        img.src = src || firstImg.src;
        img.alt = (document.querySelector('h1') || {}).textContent + ' - trailer';
        thumb.appendChild(img);
        filmstrip.insertBefore(thumb, first);
        addPlayButton();
        select(thumb);
      });
    });
  });
})();

/* ------------------------------------------- cover photo lightbox
   Click the big cover photo to view it full-size. If it has a filmstrip
   sibling, the lightbox also gets prev/next (arrows + buttons) so you can
   browse the whole gallery without closing and reopening it - and picking
   a photo in the lightbox updates the underlying cover/filmstrip to match,
   so they stay in sync when you close it. */
(function(){
  const covers = Array.from(document.querySelectorAll('.project-cover')).filter(c => !c.classList.contains('icon-cover'));
  if(!covers.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'cover-lightbox';
  lightbox.innerHTML =
    '<button type="button" class="cover-lightbox-close" aria-label="Zamknij">✕</button>' +
    '<button type="button" class="cover-lightbox-nav cover-lightbox-prev" aria-label="Poprzednie zdjęcie">‹</button>' +
    '<img alt="">' +
    '<video class="cover-lightbox-video" controls loop muted playsinline hidden></video>' +
    '<button type="button" class="cover-lightbox-nav cover-lightbox-next" aria-label="Następne zdjęcie">›</button>';
  document.body.appendChild(lightbox);
  const i18n = window.__i18n;
  if(i18n){
    i18n.applyAttrs(document.documentElement.lang, lightbox);
    document.addEventListener('langchange', e => i18n.applyAttrs(e.detail.lang, lightbox));
  }
  const lbImg = lightbox.querySelector('img');
  const lbVideo = lightbox.querySelector('video');
  const closeBtn = lightbox.querySelector('.cover-lightbox-close');
  const prevBtn = lightbox.querySelector('.cover-lightbox-prev');
  const nextBtn = lightbox.querySelector('.cover-lightbox-next');

  let thumbs = [];
  let index = 0;
  let coverImg = null;
  let coverEl = null;

  function paint(){
    const thumbImg = thumbs[index].querySelector('img');
    // the loop clip's thumb (project loop clips below) plays the clip itself
    const clip = thumbs[index].dataset.clip;
    lbImg.hidden = !!clip;
    lbVideo.hidden = !clip;
    if(clip){
      if(lbVideo.dataset.src !== clip){ lbVideo.dataset.src = clip; lbVideo.src = clip; }
      lbVideo.poster = thumbImg.src;
      const p = lbVideo.play(); if(p) p.catch(() => {});
    } else lbVideo.pause();
    lbImg.src = thumbImg.src;
    lbImg.alt = thumbImg.alt;
    if(coverImg){ coverImg.src = thumbImg.src; coverImg.alt = thumbImg.alt; }
    thumbs.forEach((t, i) => t.classList.toggle('active', i === index));
    if(coverEl) coverEl.classList.toggle('is-portrait', thumbs[index].dataset.orientation === 'portrait');
  }
  function step(delta){ index = (index + delta + thumbs.length) % thumbs.length; paint(); }

  function open(cover, img){
    coverEl = cover;
    coverImg = cover.querySelector('img');
    const filmstrip = cover.nextElementSibling;
    // trailer thumbs play in the cover itself, so the lightbox skips them
    thumbs = (filmstrip && filmstrip.classList.contains('filmstrip')) ? Array.from(filmstrip.querySelectorAll('button:not(.is-trailer)')) : [];
    const multi = thumbs.length > 1;
    prevBtn.style.display = multi ? '' : 'none';
    nextBtn.style.display = multi ? '' : 'none';
    if(thumbs.length){
      const activeIndex = thumbs.findIndex(t => t.classList.contains('active'));
      index = activeIndex >= 0 ? activeIndex : 0;
      paint();
    } else {
      lbImg.hidden = false;
      lbVideo.hidden = true;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
    }
    lightbox.classList.add('open');
  }
  function close(){ lightbox.classList.remove('open'); lbVideo.pause(); }

  covers.forEach(cover => {
    cover.setAttribute('role', 'button');
    cover.setAttribute('tabindex', '0');
    cover.addEventListener('click', () => {
      const img = cover.querySelector('img');
      if(img && !cover.classList.contains('is-video')) open(cover, img);
    });
    cover.addEventListener('keydown', (e) => {
      if(cover.classList.contains('is-video')) return;
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        const img = cover.querySelector('img');
        if(img) open(cover, img);
      }
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if(!lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') step(-1);
    if(e.key === 'ArrowRight') step(1);
  });
})();

/* ------------------------------------------------- code go-to-definition
   Hovering a linked token in the main code window (Developer, partial) pops up
   the file it is defined in, like Ctrl+hover in Rider / Visual Studio. */
(function(){
  const ghosts = [...document.querySelectorAll('.code-ghost')];
  if(!ghosts.length) return;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const peek = win => ghosts.forEach(g => g.classList.toggle('is-peek', g === win));

  // a back window is a link: Tobiasz.g.cs -> the Simply Signals card (briefly
  // highlighted), Developer.cs -> the "What I do" section
  function go(win){
    const target = document.querySelector(win.dataset.go);
    peek(null);
    if(!target) return;
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: win.hasAttribute('data-flash') ? 'center' : 'start' });
    if(win.hasAttribute('data-flash')){
      target.classList.remove('is-flash');
      void target.offsetWidth; // restart the highlight if clicked twice
      target.classList.add('is-flash');
      setTimeout(() => target.classList.remove('is-flash'), 1500 + (smooth ? 600 : 0));
    }
  }

  ghosts.forEach(win => {
    // touch: the first tap only pops the window out, the second one follows it
    win.addEventListener('click', () => {
      if(!canHover && !win.classList.contains('is-peek')){ peek(win); return; }
      go(win);
    });
    win.addEventListener('keydown', e => {
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(win); }
    });
  });

  document.querySelectorAll('.tok-link').forEach(el => {
    const win = document.querySelector('.code-ghost-' + el.dataset.target);
    if(!win) return;
    if(canHover){
      el.addEventListener('mouseenter', () => win.classList.add('is-peek'));
      el.addEventListener('mouseleave', () => win.classList.remove('is-peek'));
    } else {
      el.addEventListener('click', () => peek(win.classList.contains('is-peek') ? null : win));
    }
  });

  // touch: a tap anywhere else tucks the window back
  if(!canHover){
    document.addEventListener('click', e => {
      if(!e.target.closest('.code-ghost, .tok-link')) peek(null);
    });
  }
})();

/* ------------------------------------------------- view: Software / Gamedev
   The switch in the header (and in the mobile menu) sets data-variant on
   <html>, remembers it for the tab and puts it in the URL (?for=gamedev)
   without a reload. On the home page the heading and the hero panels swap with
   a short fade, and the game reel loads and plays only while Gamedev is
   shown (never with reduced motion). Other pages only keep the choice. */
(function(){
  const buttons = [...document.querySelectorAll('.variant-toggle button')];
  if(!buttons.length) return;
  const root = document.documentElement, hero = document.querySelector('.hero-full');
  const fallback = buttons[0].dataset.variant;
  const reel = heroReel();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;

  function apply(v){
    root.setAttribute('data-variant', v);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.variant === v)));
    if(reel){
      if(v === 'gamedev' && !still) reel.play();
      else reel.pause();
    }
  }

  /* The Game view cycles through the games shown on the page:
     data-clips="slug|Name,..." -> videos/<slug>-preview.mp4, each for at most
     MAX seconds, and the link follows the game on screen. A second video sits
     on top so the next clip is loaded ahead and fades in over the last frame
     instead of flashing black. Nothing past the first clip loads until the
     reel first plays. */
  function heroReel(){
    const link = document.querySelector('.unity-stack .u-game');
    const first = link && link.querySelector('video');
    if(!first) return null;
    const clips = (link.dataset.clips || '').split(',').filter(Boolean).map(c => {
      const [slug, name] = c.split('|');
      return { slug, name };
    });
    if(clips.length < 2){
      return {
        play(){ first.preload = 'auto'; first.play().catch(() => {}); },
        pause(){ first.pause(); },
        videos: [first]
      };
    }
    const MAX = 8;
    first.loop = false;
    const back = first.cloneNode(false);
    back.removeAttribute('poster');
    back.classList.add('is-hidden');
    first.after(back);
    const videos = [first, back];
    let cur = 0, idx = 0, active = false, switching = false, prepared = false;

    function prepare(){
      const v = videos[1 - cur];
      v.preload = 'auto';
      v.src = `videos/${clips[(idx + 1) % clips.length].slug}-preview.mp4`;
      prepared = true;
    }
    function next(){
      if(switching) return;
      switching = true;
      const v = videos[1 - cur], old = videos[cur];
      v.addEventListener('playing', () => {
        v.classList.remove('is-hidden');
        old.classList.add('is-hidden');
        cur = 1 - cur;
        idx = (idx + 1) % clips.length;
        const { slug, name } = clips[idx];
        link.href = `portfolio/${slug}/`;
        link.title = `Przejdź do projektu ${name}`;
        link.setAttribute('aria-label', link.title);
        if(window.__i18n) window.__i18n.applyAttrs(root.lang, link.parentNode);
        switching = false;
        // the old clip loads the one after once it has faded out
        setTimeout(() => { old.pause(); prepare(); }, 450);
      }, { once: true });
      v.currentTime = 0;
      if(active) v.play().catch(() => {});
    }
    videos.forEach(v => {
      v.addEventListener('ended', () => { if(v === videos[cur]) next(); });
      v.addEventListener('timeupdate', () => { if(v === videos[cur] && v.currentTime >= MAX) next(); });
    });

    return {
      play(){
        active = true;
        first.preload = 'auto';
        if(!prepared) prepare();
        (switching ? videos[1 - cur] : videos[cur]).play().catch(() => {});
      },
      pause(){
        active = false;
        videos.forEach(v => v.pause());
      },
      videos
    };
  }

  function choose(v){
    if(v === root.getAttribute('data-variant')) return;
    try{ sessionStorage.setItem('site-variant', v); }catch(e){}
    const url = new URL(location.href);
    if(v === fallback) url.searchParams.delete('for'); else url.searchParams.set('for', v);
    history.replaceState(history.state, '', url);
    clearTimeout(timer);
    if(still || !hero){ apply(v); return; }
    // fade out, swap, fade back in (~250ms in total)
    hero.classList.add('is-switching');
    timer = setTimeout(() => {
      apply(v);
      requestAnimationFrame(() => hero.classList.remove('is-switching'));
    }, 125);
  }

  buttons.forEach(b => b.addEventListener('click', () => choose(b.dataset.variant)));
  // a play() issued before the clip could load may be dropped - retry once it can
  if(reel) reel.videos.forEach(v => v.addEventListener('canplay', () => {
    if(root.getAttribute('data-variant') === 'gamedev' && !still) reel.play();
  }));
  apply(root.getAttribute('data-variant') || fallback);
})();

/* ------------------------------------------------------- copy buttons
   [data-copy] puts its value on the clipboard and for a moment gets
   .is-copied, and the text of its [data-copy-label] (if it has one) reads
   "Skopiowano ✓" / "Copied ✓". Without clipboard access an e-mail address
   falls back to opening mailto:. */
(function(){
  document.querySelectorAll('[data-copy]').forEach(btn => {
    const label = btn.querySelector('[data-copy-label]');
    let original = '', timer = null;
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      const copied = () => {
        if(label && !btn.classList.contains('is-copied')){
          original = label.textContent;
          btn.style.minWidth = btn.offsetWidth + 'px';   // the shorter text must not shift the row
        }
        if(label) label.textContent = document.documentElement.lang === 'en' ? 'Copied ✓' : 'Skopiowano ✓';
        btn.classList.add('is-copied');
        clearTimeout(timer);
        timer = setTimeout(() => { if(label) label.textContent = original; btn.classList.remove('is-copied'); }, 1800);
      };
      const fallback = () => { if(value.includes('@')) location.href = 'mailto:' + value; };
      if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(value).then(copied, fallback);
      else fallback();
    });
  });
})();

/* ------------------------------------------------------- scroll reveal
   Content blocks get the reveal class from here rather than in every page's
   markup - if this script never runs, nothing is ever left hidden.
   Checked on every scroll frame instead of with IntersectionObserver: the
   observer only reports edge crossings when the browser gets to it, so a fast
   thumb flick on a busy phone could carry a block past the screen unseen and
   leave it invisible. Here anything at or above the reveal line is shown,
   including blocks that were flicked past. Blocks replay each time they come
   in from below. */
(function(){
  const auto = [
    '.section .kicker', '.section h2', '.projects-section .kicker', '.projects-section .card-meta',
    '.show-more-wrap', '.cap-card', '.testimonial', '.timeline-item', '.skill-row',
    // not .dg-ribbon: it is tilted with its own transform, which the slide-in would flatten.
    // Photos never move (cards and About photos stay put) - only the text beside them slides in.
    '.dg-grid > .about-copy', '.contact-row',
    '.project-section', '.project-side', '.next-project > .shell'
  ].join(', ');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = [...document.querySelectorAll(auto)].filter(el => !el.closest('.hero, .site-footer, .contact-footer'));
  if(!items.length) return;
  items.forEach(el => el.classList.add('reveal'));
  const timers = new Map();

  function reveal(el, delay){
    el.style.transitionDelay = delay + 'ms';
    el.classList.add('in');
    // once it has landed, drop the reveal classes so the element's own
    // transitions (card hover lift etc.) work again
    timers.set(el, setTimeout(() => {
      el.classList.remove('reveal', 'in');
      el.style.transitionDelay = '';
      timers.delete(el);
    }, 650 + delay));
  }
  // a block that has dropped back below the screen (user scrolled up) is
  // re-armed, so it slides in again the next time you scroll down to it
  function rearm(el){
    clearTimeout(timers.get(el)); timers.delete(el);
    el.style.transitionDelay = '';
    el.classList.remove('in');
    el.classList.add('reveal');
  }

  let queued = false;
  function check(){
    queued = false;
    // anything with its top edge on screen is shown - a higher line left
    // partly visible blocks as empty gaps at the bottom of the window
    const vh = window.innerHeight, line = vh - 1;
    let batch = 0;
    items.forEach(el => {
      if(el.offsetParent === null) return; // hidden (e.g. filtered out)
      const top = el.getBoundingClientRect().top;
      const armed = el.classList.contains('reveal') && !el.classList.contains('in');
      // blocks arriving in the same frame (a row of cards) come in one after another
      if(armed && top <= line) reveal(el, Math.min(batch++, 3) * 90);
      else if(!armed && top > vh) rearm(el);
    });
  }
  let queuedAt = 0;
  function onScroll(){
    // a frame callback the browser dropped (tab switched mid-scroll) must not
    // leave the queue stuck - after 250ms just check directly
    if(queued && performance.now() - queuedAt > 250){ check(); return; }
    if(!queued){ queued = true; queuedAt = performance.now(); requestAnimationFrame(check); }
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  window.addEventListener('resize', onScroll);
  // projects page filter chips show/hide whole groups without scrolling
  document.addEventListener('click', e => { if(e.target.closest('.filter-chip')) onScroll(); });
  // late layout shifts (photos, web fonts) move blocks without any scroll
  window.addEventListener('load', onScroll);
  if('ResizeObserver' in window) new ResizeObserver(onScroll).observe(document.body);
  check();
})();

/* ------------------------------------------------- card preview clips
   A card with <video class="card-preview"> (videos/<name>-preview.mp4) shows
   its image until the clip plays. With a mouse the clip restarts on hover and
   stops on leave; on touch screens it plays while at least 60% of the card is
   visible and stops once the card leaves the screen. With a mouse the clip is buffered
   ahead of time (see warm-up below); on touch it is fetched on appearance.
   Always muted. */
(function(){
  const videos = [...document.querySelectorAll('.card-preview')];
  if(!videos.length) return;
  videos.forEach(v => {
    v.muted = true;
    v.addEventListener('playing', () => v.classList.add('is-playing'));
  });
  const play = v => { const p = v.play(); if(p) p.catch(() => {}); };
  const stop = v => { v.pause(); v.classList.remove('is-playing'); };

  if(window.matchMedia('(hover: hover)').matches){
    videos.forEach(v => {
      const card = v.closest('.card');
      card.addEventListener('mouseenter', () => { v.currentTime = 0; play(v); });
      card.addEventListener('mouseleave', () => stop(v));
    });
    // Warm-up: once the page has loaded, a clip starts buffering when its card
    // gets near the screen, so the first hover plays at once instead of waiting
    // for the download. Skipped when the visitor asked to save data.
    const saveData = navigator.connection && navigator.connection.saveData;
    if(saveData || !('IntersectionObserver' in window)) return;
    const warm = v => { if(v.preload === 'auto') return; v.preload = 'auto'; v.load(); };
    const start = () => {
      const near = new IntersectionObserver(entries => entries.forEach(e => {
        if(!e.isIntersecting) return;
        near.unobserve(e.target);
        warm(e.target.querySelector('.card-preview'));
      }), { rootMargin:'400px 0px' });
      videos.forEach(v => near.observe(v.closest('.card')));
    };
    if(document.readyState === 'complete') start(); else window.addEventListener('load', start, { once:true });
    return;
  }

  if(!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target.querySelector('.card-preview');
    if(e.intersectionRatio >= 0.6) play(v);
    else if(!e.isIntersecting) stop(v);
  }), { threshold:[0, 0.6] });
  videos.forEach(v => observer.observe(v.closest('.card')));
})();

/* ------------------------------------------------- project loop clips
   A project gets a looping clip once images/<slug>-loop.mp4 (optionally also
   -loop.webm) is added - the slug is the project's folder in portfolio/. A HEAD
   request checks for the file; without it, or with reduced motion, nothing
   changes. Optional images/<slug>-loop.jpg is the clip's poster and its
   filmstrip thumb (otherwise the first screenshot is used). In the project
   grids the clip is laid over the card's screenshot and plays only while the
   card is on screen; on a project page it gets its own first filmstrip thumb.
   If the clip fails to load, the screenshots are shown as before. */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const script = document.querySelector('script[src*="script.js"]');
  if(!script || !window.fetch) return;
  const images = new URL('../images/', script.src);
  const slugOf = href => ((href || '').match(/portfolio\/([^/]+)\//) || [])[1];
  const play = v => { const p = v.play(); if(p) p.catch(() => {}); };
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()))
    : null;

  const exists = url => fetch(url, { method:'HEAD' }).then(res => res.ok, () => false);

  // onReady(video, poster) - poster is images/<slug>-loop.jpg when that file
  // exists (a frame picked for the clip), otherwise the given fallback photo
  function attach(img, slug, fallbackPoster, onReady, onDrop){
    const clipUrl = new URL(slug + '-loop.mp4', images);
    const posterUrl = new URL(slug + '-loop.jpg', images).href;
    Promise.all([exists(clipUrl), exists(posterUrl)]).then(([hasClip, hasPoster]) => {
      if(!hasClip) return;
      const poster = hasPoster ? posterUrl : fallbackPoster;
      const video = document.createElement('video');
      video.className = 'media-loop';
      ['autoplay', 'muted', 'loop', 'playsinline'].forEach(a => video.setAttribute(a, ''));
      video.muted = true;
      video.preload = 'metadata';
      video.poster = poster;
      video.setAttribute('aria-hidden', 'true');
      [['webm', 'video/webm'], ['mp4', 'video/mp4']].forEach(([ext, type]) => {
        const source = document.createElement('source');
        source.src = new URL(slug + '-loop.' + ext, images).href;
        source.type = type;
        video.appendChild(source);
      });
      // the last source failing means no format could play - back to the screenshot
      const drop = () => {
        if(observer) observer.unobserve(video);
        video.remove();
        if(onDrop) onDrop();
      };
      video.lastElementChild.addEventListener('error', drop);
      video.addEventListener('error', drop);
      img.after(video);
      onReady(video, poster);
    });
  }

  // grid cards: the slug comes from the card's link to its project page
  document.querySelectorAll('.card').forEach(card => {
    const img = card.querySelector('.card-media img');
    const link = card.matches('a') ? card : card.querySelector('a[href*="portfolio/"]');
    const slug = link && slugOf(link.getAttribute('href'));
    if(!img || !slug || card.querySelector('.card-preview')) return;
    // a dedicated card image (images/<slug>-hero.jpg) is meant to be seen - no clip over it
    if(/-hero\.\w+(\?|$)/.test(img.getAttribute('src'))) return;
    attach(img, slug, img.currentSrc || img.src, video => observer ? observer.observe(video) : play(video));
  });

  // project page: the clip gets its own thumb at the front of the filmstrip
  // (all photos keep their places) and starts selected. It plays only while
  // that thumb is active; picking a photo hides and pauses it.
  const slug = slugOf(location.pathname);
  const cover = slug && document.querySelector('.project-cover');
  const coverImg = cover && cover.querySelector('img');
  if(!coverImg) return;
  const strip = cover.nextElementSibling;
  // a gallery that opens with a trailer keeps it first - no loop clip there
  if(strip && (strip.matches('[data-trailer]') || strip.querySelector('.is-trailer'))) return;
  const first = strip && strip.classList.contains('filmstrip') ? strip.querySelector('button') : null;
  const firstImg = first && first.querySelector('img');
  let thumb = null;
  attach(coverImg, slug, firstImg ? firstImg.src : coverImg.src, (video, poster) => {
    if(!first){ play(video); return; }
    thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'is-clip';
    thumb.dataset.clip = video.currentSrc || new URL(slug + '-loop.mp4', images).href;
    thumb.setAttribute('aria-label', 'Wideo z rozgrywki');
    const thumbImg = document.createElement('img');
    thumbImg.src = poster;
    thumbImg.alt = firstImg.alt;
    thumb.appendChild(thumbImg);
    strip.insertBefore(thumb, first);
    const sync = () => {
      const on = thumb.classList.contains('active');
      video.hidden = !on;
      if(on) play(video); else video.pause();
    };
    new MutationObserver(sync).observe(thumb, { attributes:true, attributeFilter:['class'] });
    thumb.click(); // select it through the filmstrip's own handler
  }, () => {
    // clip failed to load - remove its thumb and fall back to the first photo
    if(!thumb) return;
    const wasActive = thumb.classList.contains('active');
    thumb.remove();
    if(wasActive) first.click();
  });
})();

/* =========================================================================
   Dev-only layout helper (?edit) - NOT shipped UI, never runs for visitors.
   Scope: pick which photo is a project's grid cover, reorder a project's
   gallery, and nudge each photo's crop focus (object-position). No pixel
   positioning - the responsive grid/flex layout doesn't need that anymore.
   ========================================================================= */
(function(){
  if(!new URLSearchParams(window.location.search).has('edit')) return;

  const toggle = document.createElement('button');
  toggle.id = 'edit-toggle';
  toggle.type = 'button';
  toggle.textContent = 'Edit';
  document.body.appendChild(toggle);

  const panel = document.createElement('div');
  panel.id = 'edit-panel';
  document.body.appendChild(panel);

  toggle.addEventListener('click', () => panel.classList.toggle('open'));

  function focusPicker(imgEl, onChange){
    const wrap = document.createElement('div');
    wrap.style.cssText = 'margin-top:.4rem;font-size:.7rem;color:var(--text-dim);cursor:crosshair;border:1px dashed var(--line);padding:.3rem;';
    wrap.textContent = 'Kliknij na miniaturę w galerii, by ustawić punkt kadru (klik = ' + (imgEl.style.objectPosition || '50% 50%') + ')';
    imgEl.style.cursor = 'crosshair';
    imgEl.addEventListener('click', (e) => {
      const r = imgEl.getBoundingClientRect();
      const x = Math.round(((e.clientX - r.left) / r.width) * 100);
      const y = Math.round(((e.clientY - r.top) / r.height) * 100);
      imgEl.style.objectPosition = x + '% ' + y + '%';
      onChange();
    });
    return wrap;
  }

  function buildOutput(lines){
    const ta = document.createElement('textarea');
    ta.rows = 6;
    ta.readOnly = true;
    ta.value = lines;
    const copy = document.createElement('button');
    copy.textContent = 'Kopiuj';
    copy.style.marginTop = '.4rem';
    copy.addEventListener('click', () => navigator.clipboard.writeText(ta.value));
    return [ta, copy];
  }

  // --- Home page: pick cover image per card from its known gallery ---
  const cards = document.querySelectorAll('.grid .card[data-gallery]');
  if(cards.length){
    const h = document.createElement('h4');
    h.textContent = 'Okładki kart (' + cards.length + ')';
    panel.appendChild(h);
    cards.forEach(card => {
      const imgEl = card.querySelector('.card-media img');
      const gallery = card.dataset.gallery.split(',').map(s => s.trim()).filter(Boolean);
      let idx = Math.max(0, gallery.indexOf(imgEl.getAttribute('src')));
      const row = document.createElement('div');
      row.className = 'ep-row';
      const label = document.createElement('span');
      label.textContent = card.querySelector('h3').textContent;
      const btns = document.createElement('span');
      const prevBtn = document.createElement('button'); prevBtn.textContent = '←';
      const nextBtn = document.createElement('button'); nextBtn.textContent = '→';
      btns.appendChild(prevBtn); btns.appendChild(nextBtn);
      row.appendChild(label); row.appendChild(btns);
      panel.appendChild(row);
      function paint(){ imgEl.setAttribute('src', gallery[idx]); }
      prevBtn.addEventListener('click', (e) => { e.preventDefault(); idx = (idx - 1 + gallery.length) % gallery.length; paint(); });
      nextBtn.addEventListener('click', (e) => { e.preventDefault(); idx = (idx + 1) % gallery.length; paint(); });
    });
  }

  // --- Project page: reorder filmstrip + set crop focus, regenerate markup ---
  const filmstrip = document.querySelector('.filmstrip');
  if(filmstrip){
    const h = document.createElement('h4');
    h.textContent = 'Zdjęcia - kolejność i kadr';
    panel.appendChild(h);
    const list = Array.from(filmstrip.querySelectorAll('button:not(.is-clip)'));

    function regenerate(){
      const html = list.map((btn, i) => {
        const img = btn.querySelector('img');
        const pos = img.style.objectPosition ? ' style="object-position:' + img.style.objectPosition + '"' : '';
        const cls = i === 0 ? ' class="active"' : '';
        return '  <button type="button"' + cls + '><img src="' + img.getAttribute('src') + '" alt="' + img.alt + '"' + pos + '></button>';
      }).join('\n');
      ta.value = '<div class="filmstrip">\n' + html + '\n</div>';
    }

    list.forEach((btn, i) => {
      const row = document.createElement('div');
      row.className = 'ep-row';
      const label = document.createElement('span');
      label.textContent = (i + 1) + '. ' + btn.querySelector('img').alt.slice(0, 22);
      const btns = document.createElement('span');
      const upBtn = document.createElement('button'); upBtn.textContent = '↑';
      const downBtn = document.createElement('button'); downBtn.textContent = '↓';
      btns.appendChild(upBtn); btns.appendChild(downBtn);
      row.appendChild(label); row.appendChild(btns);
      panel.appendChild(row);
      upBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const cur = list.indexOf(btn);
        if(cur <= 0) return;
        filmstrip.insertBefore(btn, list[cur - 1]);
        list.splice(cur, 1); list.splice(cur - 1, 0, btn);
        regenerate();
      });
      downBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const cur = list.indexOf(btn);
        if(cur === -1 || cur === list.length - 1) return;
        filmstrip.insertBefore(list[cur + 1], btn);
        list.splice(cur, 1); list.splice(cur + 1, 0, btn);
        regenerate();
      });
      panel.appendChild(focusPicker(btn.querySelector('img'), regenerate));
    });

    const [ta, copyBtn] = buildOutput('');
    panel.appendChild(ta);
    panel.appendChild(copyBtn);
    regenerate();
  }
})();
