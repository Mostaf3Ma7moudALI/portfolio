export type ProjectCategory = 'All' | 'Full-Stack' | 'Games' | 'Systems';

export interface ArchitectureStep {
  label: string;
  detail: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  period: string;
  role: string;
  teamInfo: string;
  status: 'Shipped' | 'Featured' | 'Playable';
  badges: string[];
  stack: string[];
  summary: string;
  ownership: string[];
  impact: string[];
  architectureTitle: string;
  architectureSteps: ArchitectureStep[];
  metrics: { label: string; value: string }[];
  repoUrl?: string;
  liveUrl?: string;
  interactiveDemo?: 'voidstrike' | 'atm';
  accentDark: string;
  accentLight: string;
  visualType: 'scilibrary' | 'zombie' | 'voidstrike' | 'atm';
}

export interface LabItem {
  id: string;
  name: string;
  year: string;
  language: string;
  summary: string;
  url: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  title: string;
  tag: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: 'Mostafa Mahmoud',
  monogram: 'MM.',
  role: 'Computer Science Student & Software Builder',
  shortRole: 'CS Student · Software Builder',
  location: 'Giza, Egypt',
  university: 'Cairo University',
  faculty: 'Computer Science Dept., Faculty of Science',
  educationPeriod: '2023 – Present',
  availability: 'Open to Internships',
  email: 'mustafamahmoudali4@gmail.com',
  // Strictly rendered inside the Printable CV modal ONLY (hidden on main portfolio)
  cvOnlyPhone: '01018305955',
  githubHandle: 'Mostaf3Ma7moudALI',
  githubUrl: 'https://github.com/Mostaf3Ma7moudALI',
  linkedinLabel: 'Mostafa Mahmoud',
  linkedinUrl: 'https://www.linkedin.com/in/mostafa-mahmoud-670481252',
  heroHeadlinePrefix: 'Building software that feels',
  heroHeadlineItalic: 'engineered & alive.',
  heroSubcopy:
    'Computer Science student at Cairo University (Faculty of Science) crafting full-stack web & mobile interfaces, 2D game state systems, and clean modular software.',
  summaryForCv:
    'Computer Science student at Cairo University with strong foundations in Java, C++, Python, JavaScript, OOP, and Data Structures & Algorithms. Experienced across full-stack web & mobile interfaces, 2D game architecture, and modular CLI software—seeking a software engineering internship to build reliable, user-focused products.',
  experienceForCv: [
    {
      title: 'Independent Software & Hardware Technical Support',
      place: 'Giza, Egypt (Local Clients)',
      period: '2023 – Present',
      bullets: [
        'Diagnose and resolve software configuration, OS, networking, and hardware issues efficiently for local users.',
        'Provide clear remote technical troubleshooting under pressure with practical, durable fixes.',
      ],
    },
  ],
  spokenLanguages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
  lastUpdated: 'Dec 2026',
  passId: 'CU-SCI-2023',
};

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'scilibrary',
    index: '01',
    title: 'SciLibrary — Library Management System',
    shortTitle: 'SciLibrary',
    tagline:
      'Full-stack web & mobile library ecosystem with real-time borrowing, overdue tracking, and AI-assisted book discovery.',
    category: 'Full-Stack',
    period: '03/2026 – Present',
    role: 'Frontend & Mobile Developer',
    teamInfo: '6-person engineering team · 218+ commits',
    status: 'Shipped',
    badges: ['Web + Mobile', 'Team · 6 Devs', 'Live'],
    stack: [
      'React.js',
      'Mobile UI (SciLibrary)',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Firestore',
      'GroqAI API',
      'TavilySearchAI',
    ],
    summary:
      'Built as our CS303 software engineering platform, SciLibrary connects readers and librarians across web and mobile. It handles catalog browsing, borrowing/returning with due dates, automated overdue penalty calculation, book donations, ratings, and AI-powered discovery.',
    ownership: [
      'Built responsive frontend web interfaces and core mobile features inside the SciLibrary mobile client.',
      'Integrated REST API endpoints for inventory, borrowing flows, and user actions to keep state smooth and predictable.',
      'Diagnosed UI/UX bottlenecks, refined layout responsiveness, and optimized interaction performance across screens.',
    ],
    impact: [
      'Deployed live on Vercel with unified role-based dashboards for readers and library admins.',
      'Collaborated across a 6-developer codebase (Frontend, SciLibrary, server, shared) spanning 218+ commits.',
    ],
    architectureTitle: 'Web, Mobile & AI Service Flow',
    architectureSteps: [
      {
        label: 'Client Layer',
        detail: 'React Web Dashboard + SciLibrary Mobile App (responsive UI & state)',
        tag: 'My Focus',
      },
      {
        label: 'REST API & Auth',
        detail: 'Node.js + Express routes with bcrypt password hashing & role guards',
        tag: 'API Integration',
      },
      {
        label: 'Data & Penalties',
        detail: 'Firestore collections for books, loans, due dates, donations & ratings',
        tag: 'Real-Time',
      },
      {
        label: 'AI Assistants',
        detail: 'GroqAI & TavilySearchAI APIs for smart catalog exploration',
        tag: 'AI Layer',
      },
    ],
    metrics: [
      { label: 'Platforms', value: 'Web + Mobile' },
      { label: 'Team Commits', value: '218+' },
      { label: 'Deployment', value: 'Vercel Live' },
    ],
    repoUrl: 'https://github.com/zeyadkhaled121/CS303-project',
    liveUrl: 'https://cs-303-project-q74x.vercel.app/',
    accentDark: '#7f8eff',
    accentLight: '#2747e5',
    visualType: 'scilibrary',
  },
  {
    id: 'zombie-game',
    index: '02',
    title: 'Zombie Game (CS304)',
    shortTitle: 'Zombie Game',
    tagline:
      '2D Java survival game featuring structured menu architecture, smooth state transitions, custom sprites, and audio feedback.',
    category: 'Games',
    period: '2025',
    role: 'In-Game Menus & Navigation Owner',
    teamInfo: '4-person Java team · 50+ commits',
    status: 'Featured',
    badges: ['Java 2D', 'UI Architecture', 'Team · 4 Devs'],
    stack: ['Java', 'OOP', 'Event Listeners', 'JLayer Audio', 'File I/O Persistence'],
    summary:
      'A collaborative 2D action game developed in pure Java for CS304. Beyond gameplay loops and sprite animation, a game feels broken without responsive state control—I took full ownership of designing and engineering the menu architecture and state navigation layer.',
    ownership: [
      'Designed and implemented the complete in-game menu system (ZombieGameMenu.java) from initial layout to event handling.',
      'Engineered structured navigation logic linking Start, Active Gameplay, Pause, Options, and Restart states cleanly.',
      'Collaborated with teammates to keep menu components visually aligned with game sprites, sound effects, and high-score tracking.',
    ],
    impact: [
      'Eliminated jarring state-switch bugs between active combat loops, pause overlays, and audio/options controls.',
      'Delivered cohesive keyboard & mouse menu UX integrated with persistent player high-score tracking.',
    ],
    architectureTitle: 'Game-State Navigation Machine',
    architectureSteps: [
      {
        label: 'Main Menu',
        detail: 'Entry screen (ZombieGameMenu.java) with Start, Options, Scores & Exit',
        tag: 'Owned',
      },
      {
        label: 'Active Loop',
        detail: 'Sprite animation (ZombieAnim), input listeners & JLayer sound cues',
        tag: 'Integrated',
      },
      {
        label: 'Pause / Options',
        detail: 'Non-destructive state freeze preserving coordinates, wave & audio toggles',
        tag: 'Owned',
      },
      {
        label: 'Score Manager',
        detail: 'Persistent high-score & player name storage upon game over',
        tag: 'Persistence',
      },
    ],
    metrics: [
      { label: 'Language', value: '100% Java' },
      { label: 'Ownership', value: 'Menus & Flow' },
      { label: 'Contributors', value: '4 Devs' },
    ],
    repoUrl: 'https://github.com/zeyadkhaled121/Game',
    accentDark: '#34d399',
    accentLight: '#0d9466',
    visualType: 'zombie',
  },
  {
    id: 'voidstrike',
    index: '03',
    title: 'VoidStrike',
    shortTitle: 'VoidStrike',
    tagline:
      '60 FPS Asteroids-inspired 2D arcade shooter written in Python & Pygame with vector movement, splitting physics, and telemetry logging.',
    category: 'Games',
    period: '10/2026',
    role: 'Sole Developer',
    teamInfo: 'Solo project · Python 3.13 + uv',
    status: 'Playable',
    badges: ['Python / Pygame', '60 FPS', 'Playable Here'],
    stack: ['Python 3.13', 'Pygame 2.6', 'OOP', '2D Vector Math', 'uv'],
    summary:
      'A crisp arcade space shooter built from scratch in Python and Pygame at 1280×720 @ 60 FPS. Focused on clean OOP entity inheritance (Player, Shot, Asteroid), responsive WASD rotation/thrust controls, shot cooldown balancing, recursive asteroid splitting, and runtime game-state logging.',
    ownership: [
      'Architected modular entity classes with circular collision detection and delta-time frame-independent physics.',
      'Implemented shooting cooldown pacing and dynamic asteroid splitting into faster, smaller vector trajectories.',
      'Built structured runtime telemetry (logger.py) and modern Python packaging with uv and pyproject.toml.',
    ],
    impact: [
      'Zero external engine overhead—pure 2D math and deterministic 60 FPS game-loop control.',
      'Includes an interactive HTML5 Canvas mini-tribute playable right inside this portfolio.',
    ],
    architectureTitle: '60 FPS Frame Loop & Entity System',
    architectureSteps: [
      {
        label: 'Input & Thrust',
        detail: 'WASD vector rotation/acceleration + SPACE fire with cooldown timer',
        tag: '60 FPS',
      },
      {
        label: 'Asteroid Field',
        detail: 'Edge spawner generating angled velocity vectors across 1280×720 canvas',
        tag: 'Physics',
      },
      {
        label: 'Split & Collide',
        detail: 'Circle-circle intersection splits large rocks into diverging sub-asteroids',
        tag: 'OOP',
      },
      {
        label: 'State Logger',
        detail: 'Dedicated logger.py snapshots frame telemetry for debugging',
        tag: 'Diagnostics',
      },
    ],
    metrics: [
      { label: 'Frame Rate', value: '60 FPS' },
      { label: 'Resolution', value: '1280 × 720' },
      { label: 'Browser Demo', value: 'Playable' },
    ],
    repoUrl: 'https://github.com/Mostaf3Ma7moudALI/VoidStrike',
    interactiveDemo: 'voidstrike',
    accentDark: '#f59e0b',
    accentLight: '#c27803',
    visualType: 'voidstrike',
  },
  {
    id: 'atm-cli',
    index: '04',
    title: 'ATM System (CLI Application)',
    shortTitle: 'ATM CLI System',
    tagline:
      'Pure-logic banking simulation emphasizing modular backend architecture, PIN authentication, input validation, and data integrity.',
    category: 'Systems',
    period: '2025',
    role: 'Software Developer',
    teamInfo: 'Solo systems project · CV Showcase',
    status: 'Playable',
    badges: ['Modular CLI', 'Auth & Validation', 'Interactive Demo'],
    stack: ['Java / OOP', 'CLI Architecture', 'Access Control', 'Data Integrity', 'Error Handling'],
    summary:
      'Intentionally built as a Command-Line Interface application rather than a GUI to put 100% of the engineering focus on clean backend architecture, authentication guards, safe transaction processing, and defensive error handling.',
    ownership: [
      'Designed modular code separation dividing authentication, transaction processing, and system control logic.',
      'Built PIN verification and access-control flow protecting account operations against invalid attempts.',
      'Implemented core banking operations—balance inquiry, cash withdrawal, and deposits—with strict bounds checking and overdraft guards.',
    ],
    impact: [
      'Demonstrates real-world banking invariants: atomic balance updates, negative/malformed input rejection, and clean session teardown.',
      'Try an interactive browser simulation of its command loop right inside this portfolio.',
    ],
    architectureTitle: 'Modular Banking Control Pipeline',
    architectureSteps: [
      {
        label: 'Auth Gate',
        detail: 'Card/User lookup + PIN validation with attempt limit & session lock',
        tag: 'Security',
      },
      {
        label: 'Control Loop',
        detail: 'Command dispatcher cleanly isolated from storage and business rules',
        tag: 'Modular',
      },
      {
        label: 'Transaction Engine',
        detail: 'Validates numeric bounds, sufficient balance & positive amounts before mutating state',
        tag: 'Integrity',
      },
      {
        label: 'Receipt & Audit',
        detail: 'Session transaction log and deterministic error messages on bad input',
        tag: 'Reliability',
      },
    ],
    metrics: [
      { label: 'Focus', value: 'Core Logic' },
      { label: 'Modules', value: 'Auth / Tx / Loop' },
      { label: 'Terminal Demo', value: 'Interactive' },
    ],
    interactiveDemo: 'atm',
    accentDark: '#38bdf8',
    accentLight: '#0284c7',
    visualType: 'atm',
  },
];

export const LAB_EXPERIMENTS: LabItem[] = [
  {
    id: 'catreloaded',
    name: 'CatReloaded Backend Tasks',
    year: '2026',
    language: 'Python · SQLite',
    summary:
      'Backend engineering challenge set covering Python problem-solving (PSTask.py), relational SQLite queries (SQLTask.sql), and an Expense Tracker CLI design.',
    url: 'https://github.com/Mostaf3Ma7moudALI/CatReloaded',
  },
  {
    id: 'botbook',
    name: 'BotBook CLI Analyzer',
    year: '2026',
    language: 'Python',
    summary:
      'Command-line text analytics utility computing document word totals and sorted character frequency distributions across full-length books.',
    url: 'https://github.com/Mostaf3Ma7moudALI/BotBook',
  },
  {
    id: 'fso',
    name: 'Full Stack Open Diagrams',
    year: '2026',
    language: 'Mermaid · Web Arch',
    summary:
      'Sequence diagrams modeling traditional multi-page HTTP cycles versus Single-Page Application (SPA) data flows.',
    url: 'https://github.com/Mostaf3Ma7moudALI/FSO',
  },
  {
    id: 'odin',
    name: 'Odin Web Foundations',
    year: '2026',
    language: 'HTML · CSS',
    summary:
      'Early semantic HTML and CSS layout foundation exercises from The Odin Project curriculum.',
    url: 'https://github.com/Mostaf3Ma7moudALI/Odin-projects',
  },
];

export const CHANGELOG: ChangelogItem[] = [
  {
    version: 'v2026.12',
    date: 'Dec 2026',
    title: 'Portfolio Workbench & Backend Practice',
    tag: 'Shipped',
    description:
      'Designed this dual-mode portfolio instrument while completing Python & SQLite backend tasks for CatReloaded.',
  },
  {
    version: 'v2026.10',
    date: 'Oct 2026',
    title: 'VoidStrike Arcade & Python CLI Craft',
    tag: 'Solo Build',
    description:
      'Built a 60 FPS Asteroids-style Pygame shooter (VoidStrike) and BotBook text-statistics CLI using modern Python tooling.',
  },
  {
    version: 'v2026.03',
    date: 'Mar 2026 – Present',
    title: 'SciLibrary — Full-Stack Web & Mobile',
    tag: 'Team Lead UI',
    description:
      'Built responsive React frontend UI, mobile client features, API integrations, and UX optimizations in a 6-dev team (218+ commits).',
  },
  {
    version: 'v2025.06',
    date: '2025',
    title: 'Zombie Game Menus & Modular ATM CLI',
    tag: 'Java / Systems',
    description:
      'Owned in-game menu & state-transition logic in Java for CS304 and architected a security-focused CLI banking simulation.',
  },
  {
    version: 'v2023.09',
    date: '2023 – Present',
    title: 'Cairo University CS & Local Tech Problem Solving',
    tag: 'Foundation',
    description:
      'Enrolled in Computer Science (Faculty of Science, Cairo University) while solving real-world software & hardware problems efficiently for local clients.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    code: '01 / LANG',
    items: ['Java', 'C++', 'C', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'CS Core',
    code: '02 / CORE',
    items: [
      'OOP',
      'Data Structures & Algorithms',
      'Operating Systems',
      'Computer Networks',
      'Databases & JDBC',
      'Pure Mathematics',
    ],
  },
  {
    category: 'Web, Mobile & Tools',
    code: '03 / BUILD',
    items: [
      'React.js',
      'Responsive UI',
      'Mobile Development',
      'REST API Integration',
      'Node.js / Express',
      'Git & GitHub',
      'Linux',
    ],
  },
  {
    category: 'Visual & Human Craft',
    code: '04 / CRAFT',
    items: [
      'Adobe Photoshop',
      'Adobe Premiere',
      'Hardware & Software Diagnostics',
      'Remote Support',
      'Fast Learner',
      'Working Under Pressure',
    ],
  },
];
