/* =========================================================================
   Tobiasz Mazurek - portfolio
   Shared behavior for index.html and every portfolio/<slug>/index.html page.
   ========================================================================= */

/* ---------------------------------------------------------- mobile menu */
(function(){
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  if(!btn || !menu) return;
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
    'cap-gameplay-p':'Gameplay loops, economy, minigames, saves, and UI - that’s how Mr Toilet and Nerd Simulator came together.',
    'cap-network-h':'Multiplayer & networking',
    'cap-network-p':'Sessions, matchmaking, sync, dedicated servers - Netcode for GameObjects, PurrNet, Photon, FishNet, Unity Gaming Services.',
    'cap-arch-h':'Code architecture',
    'cap-arch-p':'Source Generators, IL Weaving, DI, ECS - code the whole team can understand, not just me.',
    'cap-tools-h':'Editor tooling',
    'cap-tools-p':'Inspectors, drawers, and tools like QuickLoad that cut down the team’s day-to-day work.',
    'cap-release-h':'From prototype to Steam',
    'cap-release-p':'I’ve taken two games to launch - optimization, stability, and platform requirements.',
    'cap-ai-h':'Working with AI',
    'cap-ai-p':'Claude day to day, including in the Unity Editor via MCP - the AI knows the project context, while technical decisions stay with me.',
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
    'side-status-6':'Released (solo dev)','side-focus-6':'Full development',
    'side-status-blade':'Released (solo dev)','side-focus-blade':'Combat & gameplay systems',
    'side-status-4':'Team project (SCRUM)','side-focus-4':'Gameplay programming',
    'side-status-7':'Game Jam','side-focus-7':'Full gameplay',
    'side-status-5':'Game Jam','side-focus-5':'Lead programmer',
    'side-status-12':'Commercial project','side-focus-12':'App & navigation',


    'card-teaser-quickload':'A tool that speeds up scene reloading in Unity.',
    'side-status-quickload':'Stable','side-focus-quickload':'Unity editor tooling',
    'side-github-btn':'View on GitHub',

    'hero-loc':'open to remote / relocation',
    'hero-kicker':'Hey, great to have you here 👋',
    'hero-h1':'Software <em>Developer</em>.',
    'hero-sub':'I design and build games, tools and applications in Unity and .NET. I’ve been part of game launches on Steam and built multiplayer systems and custom tooling on Source Generators and IL Weaving.',
    'hero-code-based':'Poznań / remote','hero-code-avail':'full-time · available now',
    'hero-scroll':'Scroll',
    'hero-cta-contact':'Get in touch','hero-cta-projects':'See projects',
    'hero-avail':'Open to full-time roles · available immediately · Poznań / remote',
    'hero-stat-unity':'<strong>5+</strong> years in Unity',
    'hero-stat-commercial':'<strong>2.5+</strong> years commercial',
    'hero-stat-steam':'<strong>2</strong> games on Steam',
    'hero-stat-projects':'<strong>12</strong> projects',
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
    'about-p-0b-split':'I get along well within a team - I’ve worked solo, in small teams (game jams, university projects), and in a production team of 13 people. Communication has never been a problem for me.',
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
    'career-work-h2':'Professional career',
    'career-date-0':'2017 - 2021','career-title-0':'Technical school - Refrigeration &amp; Air Conditioning',
    'career-desc-0':'Transport-Electrical School Complex, Ostrów Wielkopolski. Before I started programming, I was training in a completely different trade.',
    'career-date-1':'March 2021 - March 2024','career-title-1':'University of Lower Silesia',
    'career-desc-1':'Computer Science, Game Programming track - where my journey really began.',
    'career-date-2':'May 2021 - March 2024','career-title-2':'Hello IT student club',
    'career-desc-2':'I joined a student tech club at university - my first real Unity projects, game jams (Popiel, Fluffy Savior), and my first taste of working in a team toward a shared goal.',
    'career-date-3':'11.2022 - 06.2023','career-title-3':'Dream Eater Interactive','career-meta-3':'Unity Developer · Oleśnica · remote',
    'career-desc-3':'I worked as a Unity programmer. I was responsible for the multiplayer layer: session management, matchmaking, and data sync between clients. I also designed and implemented enemy AI, including the decision logic driving their behavior toward the player. I built both systems from scratch, from architecture to a working implementation.',
    'career-date-4':'07.2024 - 07.2025','career-title-4':'New Ance Studios','career-meta-4':'Unity Developer · Warsaw · remote',
    'career-desc-4':'I joined a 13-person group, where I broke functionality within a larger project down into separate, self-contained modules. I worked on ECS architecture, standing up a dedicated server, and Unity networking - including Unity Gaming Services (matchmaking, relay, lobby). That’s where I really learned to work with larger, distributed network infrastructure, not just local multiplayer.',
    'career-date-5':'04.2025 - 07.2026','career-title-5':'Radikate','career-meta-5':'Unity Developer · Warsaw · remote',
    'career-desc-5':'I worked as a programmer on <strong>Nerd Simulator</strong> and <strong>Mr Toilet</strong> - writing code from early prototypes through to finished features, and building custom inspectors to make the rest of the team’s work easier. Both games were released on Steam.',
    'career-date-6':'07.2026 - present','career-title-6':'Own production','career-meta-6':'Unity Developer · indie',
    'career-desc-6':'I’m developing my own game - working on it solo, aiming for a demo release in January 2027. More details closer to launch.',
    'career-date-7':'09.2025 - present','career-title-7':'PHU Ewa Mądrzak','career-meta-7':'IT Specialist · Raszków',
    'career-desc-7':'Servicing, maintenance, and diagnostics of computer hardware. Supporting staff with computers and software, and preparing Excel spreadsheets.',

    'skills-kicker':'Skills',
    'skills-h2':'What I work with day to day',
    'skills-lbl1':'Languages','skills-lbl2':'Engines','skills-lbl3':'Tooling',
    'skills-lbl4':'Networking & Backend','skills-lbl5':'Plugins','skills-lbl6':'Workflow',
    'skills-lvl-basic':'basic',

    'card-eyebrow-1':'Gameplay Programmer · Steam','card-eyebrow-2':'Gameplay Programmer · Steam',
    'card-eyebrow-8':'Tools / Systems · Unity','card-eyebrow-9':'Unity Tooling · In development',
    'card-eyebrow-10':'Unity Tooling · Internal','card-eyebrow-11':'Tool · Work in progress',
    'card-eyebrow-6':'Game Programmer · Solo Dev','card-eyebrow-blade':'Gameplay Programmer · Solo Dev',
    'card-eyebrow-4':'Gameplay Programmer · Team project (SCRUM)','card-eyebrow-7':'Game Programmer · Game Jam',
    'card-eyebrow-5':'Game Programmer · Game Jam','card-eyebrow-12':'Software / Navigation · Commercial',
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
    'p2-role-2':'<li>Main gameplay loops, interactions with the environment, economic minigames, and NPC interactions.</li><li>A save system for world and economy state, a dynamic calendar, and a time system.</li><li>Tutorials, notifications, contextual hints, and a settings panel with control rebinding.</li><li>Code stability and performance, plus adapting the project to Steam’s requirements.</li>',
    'p1-about':'A short, comedic adventure where you help forty-year-old Mervin move out of his mom’s house - through absurd odd jobs and even more absurd trouble.',
    'p1-role':'I implemented the key gameplay and minigame systems. I designed the character stats and needs logic, the room customization system integrated with the game’s economy, and the UI and game state management - saving world and quest state, pop-ups, pause, and keybinds.',
    'p4-about':'Made in 2 days at a Polish gamedev community game jam, by a three-person team. The goal is to defeat Popiel by collecting mice across three different maps. The map changes once you’ve gathered everything needed for that round.',
    'p4-role':'I was the team’s lead programmer, responsible for gameplay - the mouse-collecting logic, map switching, and round-end conditions.',
    'p-quickload-about':'Testing a single scene in Unity usually means manually replaying the whole startup flow first - spinning up the Init Scene, managers, and DontDestroyOnLoad objects before you even reach what you actually want to check.',
    'p-quickload-about-2':'QuickLoad automates this - one click starts Play Mode from any scene.',
    'p-quickload-role':'I designed and built the whole tool - from the editor toolbar extension to Multiplayer Play Mode support.',
    'p9-about':'Testing a single method in a built game usually requires a separate debug panel or another build with added test code. Runtime Inspector is a slide-out developer console that runs inside the game build - any method becomes a strongly-typed command you can call without writing a dedicated panel.',
    'p9-role':'I’m designing and building the whole tool. Choosing reflection over IL weaving was deliberate - I also built a Mono.Cecil version, but this isn’t a hot path, and one consistent system is easier to maintain. Debug-only methods are protected from IL2CPP stripping with a <code>[Preserve]</code> attribute.',
    'p8-about':'As a Unity project grows, systems start depending on each other - through manager references, singletons, and hand-written interfaces. Simply Signals replaces them with one strongly-typed communication API, with no direct references and no memory allocations.',
    'p8-role':'I’m designing and building the whole system. The public API is generated by a Roslyn Source Generator, and Mono.Cecil automatically adds receiver registration in <code>Awake</code>/<code>OnDestroy</code>.',
    'p3-about':'You defend a path from waves of enemies by placing and upgrading defense turrets. The game was built by a four-person team as a university project.',
    'p3-role':'I was the gameplay programmer. We worked fully by SCRUM - short sprints, stand-ups, retrospectives, planning.',
        'p12-features':'<li>Generating collection routes in GPX format.</li><li>Point-by-point navigation along the planned route - no manual stop-by-stop planning.</li>',
    'p10-features':'<li><strong>Anchor Converter</strong> - turns UI elements into screen-relative anchors.</li><li><strong>Font Auto-Size Converter</strong> - unifies text scaling across resolutions.</li><li><strong>Interface Drawer</strong> - draws interfaces in the Inspector, something Unity can’t do out of the box.</li>',
    'p-quickload-features':'<li><strong>Working scene restoration</strong> - on exiting Play Mode, the editor automatically restores the set of scenes that were open before it started.</li><li><strong>Init Scene as the entry point</strong> - the initialization scene creates shared systems (managers, services) and is unloaded once the target scene loads. Only objects marked DontDestroyOnLoad remain in memory.</li><li><strong>Multiplayer Play Mode support</strong> - virtual player instances (editor clones) go through the same initialization process, so each one has the full set of shared systems.</li><li><strong>Configuration validation</strong> - a missing Init Scene in the project settings is reported in the console along with instructions to fix it, instead of causing silent failures.</li>',
    'p9-features':'<li><strong>Call log</strong> - every command is recorded with its arguments and result, making bugs easier to reproduce and report.</li><li><strong>Nested commands</strong> - the result of one command can be passed as an argument to the next.</li><li><strong>Two command spaces</strong> - <code>/</code> for game commands (autocomplete, nesting) and <code>!</code> for tool commands (list, help, select, undo, clear), listed separately.</li><li><strong>Async and Coroutine support</strong> - methods returning <code>IEnumerator</code>/<code>Task</code> run as coroutines on a dedicated runner, with their status shown live in the log.</li><li><strong>Undo/Redo</strong> - commands marked Undoable store their state before and after execution, so a change can be reverted without restarting the scene.</li>',
    'p8-features':'<li><strong>One call</strong> - a signal is sent with <code>Signals.Send(...)</code>, regardless of assembly.</li><li><strong>Editor window</strong> - signals are declared in a dedicated window, with no hand-written interfaces.</li><li><strong>Zero allocations</strong> - sending signals puts no load on the Garbage Collector.</li>',
    'section-about':'About','section-features':'Features','section-role':'My role',

    'contact-kicker':'Contact',
    'contact-h2':'Looking for a C# developer<br>for your team?',
    'contact-page-h1':'Let’s talk<br>about the <em>project</em>.',
    'contact-page-sub':'Looking for a C# developer to work with - full-time, project-based, or a single commission? Pick whatever fits.',
    'contact-page-sign-off':'Have a great day - talk soon!',
    'contact-p1':'Let\'s talk about what needs building. I usually reply within 24h.',
    'contact-p2':'If you’d like to talk shop or just chat about game dev in general - I’m always up for it, and if you’re nearby, we might even grab a beer.',
    'contact-p3':'I also build sites like this on commission, and teach Unity one-on-one.',
    'contact-reference':'Reference','contact-cv-refs':'CV / References','contact-github-old-inline':'Tobiasz2817 (old account)',
    'contact-discord':'Discord',
    'contact-phone':'Phone','contact-location':'Location','contact-location-value':'Poznań / remote',
    'contact-github-new':'GitHub','contact-github-old':'GitHub (old)',
    'contact-cv-pl-label':'CV (PL)','contact-cv-en-label':'CV (EN)',
    'foot-github-new':'GitHub (new)','foot-github-old':'GitHub (old)',
    'contact-copyright':'© 2026 Tobiasz Mazurek',
  };

  let PL = null;

  function captureOriginal(){
    PL = {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      PL[el.dataset.i18n] = el.innerHTML;
    });
  }

  function applyLang(lang){
    if(!PL) captureOriginal();
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = (lang === 'en' && EN[key] !== undefined) ? EN[key] : PL[key];
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    try{ localStorage.setItem('site-lang', lang); }catch(e){}
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  let saved = null;
  try{ saved = localStorage.getItem('site-lang'); }catch(e){}
  if(saved !== 'pl'){ applyLang('en'); }

  window.__i18n = { applyLang, EN };
})();

/* --------------------------------------------------- CV button language */
(function(){
  const links = document.querySelectorAll('[data-cv-link]');
  if(!links.length) return;
  function syncCvLinks(lang){
    links.forEach(a => {
      a.href = a.href.replace(/CV_Tobiasz_Mazurek(_ENG)?\.pdf/, lang === 'en' ? 'CV_Tobiasz_Mazurek_ENG.pdf' : 'CV_Tobiasz_Mazurek.pdf');
    });
  }
  document.addEventListener('langchange', e => syncCvLinks(e.detail.lang));
  syncCvLinks(document.documentElement.lang);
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
    const thumbs = Array.from(filmstrip.querySelectorAll('button'));
    if(!thumbs.length) return;

    function select(i){
      const thumbImg = thumbs[i].querySelector('img');
      cover.src = thumbImg.src;
      cover.alt = thumbImg.alt;
      thumbs.forEach((t, ti) => t.classList.toggle('active', ti === i));
      sib.classList.toggle('is-portrait', thumbs[i].dataset.orientation === 'portrait');
    }
    thumbs.forEach((t, i) => t.addEventListener('click', () => select(i)));
    const activeIndex = thumbs.findIndex(t => t.classList.contains('active'));
    select(activeIndex >= 0 ? activeIndex : 0);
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
    '<button type="button" class="cover-lightbox-nav cover-lightbox-next" aria-label="Następne zdjęcie">›</button>';
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.cover-lightbox-close');
  const prevBtn = lightbox.querySelector('.cover-lightbox-prev');
  const nextBtn = lightbox.querySelector('.cover-lightbox-next');

  let thumbs = [];
  let index = 0;
  let coverImg = null;
  let coverEl = null;

  function paint(){
    const thumbImg = thumbs[index].querySelector('img');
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
    thumbs = (filmstrip && filmstrip.classList.contains('filmstrip')) ? Array.from(filmstrip.querySelectorAll('button')) : [];
    const multi = thumbs.length > 1;
    prevBtn.style.display = multi ? '' : 'none';
    nextBtn.style.display = multi ? '' : 'none';
    if(thumbs.length){
      const activeIndex = thumbs.findIndex(t => t.classList.contains('active'));
      index = activeIndex >= 0 ? activeIndex : 0;
      paint();
    } else {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
    }
    lightbox.classList.add('open');
  }
  function close(){ lightbox.classList.remove('open'); }

  covers.forEach(cover => {
    cover.setAttribute('role', 'button');
    cover.setAttribute('tabindex', '0');
    cover.addEventListener('click', () => {
      const img = cover.querySelector('img');
      if(img) open(cover, img);
    });
    cover.addEventListener('keydown', (e) => {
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

  const items = [...document.querySelectorAll(auto)].filter(el => !el.closest('.hero, .site-footer'));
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
    const list = Array.from(filmstrip.querySelectorAll('button'));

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
