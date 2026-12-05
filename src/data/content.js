// All site copy lives here. Edit this file to update the portfolio.
// Content follows the resume (v4, Dec 2026) plus the AI content portfolio.

export const profile = {
  name: 'Athul K V',
  initials: 'AK',
  title: 'Java Full Stack Developer · AI Content Creator',
  location: 'Bangalore, India',
  email: 'kvathul27@gmail.com',
  phone: '+91 80862 57339',
  github: 'https://github.com/kvathul7',
  githubHandle: 'kvathul7',
  linkedin: 'https://linkedin.com/in/athul-kv-16a3ab256',
  linkedinHandle: 'athul-kv-16a3ab256',
  instagram: 'https://www.instagram.com/pawsnicker/',
  instagramHandle: 'pawsnicker',
  resume: '/Athul_KV_Resume.pdf',
  // Flip showPhoto to true to swap the hero monogram for the portrait.
  // The processed cut-out is already in public/photo/ and ready to use.
  showPhoto: true,
  photo: '/photo/athul-suit.webp',
  // Roles Athul is open to — shown as an "Open to" band under the hero.
  roles: [
    'Java Developer',
    'Full Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'React.js Developer',
    'Software Engineer',
    'AI Video Editor',
    'AI Content Creator',
  ],
  positioning:
    'Computer Science graduate (B.E., 2026) building secure web and Android systems with Java, Spring Boot, React, Node.js and MySQL — and creating AI-generated video content, from script and visuals to voice and final edit.',
  about: [
    'I build the parts of an application most people never see — the API layer, the schema underneath it, and the access rules that decide who is allowed to touch what.',
    'Most of what I know came from building an HR management system end to end: twelve modules, four user roles, JWT login, and a normalized MySQL schema behind a React frontend. Working through that gave me a real feel for how a backend holds together once it stops being a tutorial.',
    'At ORGGU in Bangalore I shipped production features for a live grocery platform — courier API integrations, address verification, WhatsApp order notifications and Android features — as a software developer intern from August to November 2026.',
    'Alongside code, I create AI content: I write scripts, generate visuals with Google Flow (Veo), Gemini and Stable Diffusion, add AI voice-overs, and edit with Remotion, FFmpeg and Premiere Pro — mostly in Malayalam and English. I am an immediate joiner, open to Java full-stack roles and AI content work.',
  ],
}

export const nav = [
  { label: 'My Work', href: '#work' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Experience', href: '#experience' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
]

export const experience = [
  {
    company: 'ORGGU Private Limited',
    role: 'Software Developer Intern',
    location: 'Bangalore',
    period: 'Aug – Nov 2026',
    kind: 'Experience',
    current: false,
    logo: '/logos/orggu.png',
    logoSize: 'lg',
    site: 'https://www.orggu.com/',
    siteLabel: 'orggu.com',
    stack: ['Java', 'Node.js', 'Express', 'Kotlin', 'Firebase', 'Razorpay', 'Google Maps', 'Bitbucket'],
    bullets: [
      'Delivered the outside-Bangalore order flow end to end, integrating 3 courier APIs (Delhivery, Ekart, Shadowfax) into a live serviceability / ETA service and courier picker.',
      'Built a Java address-verification package (fuzzy matching, geocoding, geo-distance checks) that fixed an address / pin mismatch defect misrouting orders.',
      'Automated order notifications with the WhatsApp Business Cloud API on Firebase Cloud Functions, with guards against duplicate sends.',
      'Developed Node.js / Express REST APIs, validated with Postman, Jest, JUnit and scripts asserting 270+ courier API responses across 30 pincodes.',
      'Built Android features in Java / Kotlin — GPS and Google Maps, FCM push notifications, Razorpay in-app payments — for an app with 5K+ downloads.',
    ],
  },
  {
    company: 'Pentagon Space',
    role: 'Java Full Stack Development',
    location: 'Bengaluru',
    period: 'Feb – Aug 2026',
    kind: 'Training & Certification',
    current: false,
    logo: '/logos/pentagon-space.png',
    logoSize: 'xl',
    site: 'https://pentagonspace.in/',
    siteLabel: 'pentagonspace.in',
    stack: ['HTML', 'CSS', 'JavaScript', 'Java', 'MySQL'],
    bullets: [
      'Hands-on course covering HTML, CSS, JavaScript, Java and MySQL; built small full-stack apps as assignments.',
      'Used Git feature branches, pull requests and peer code review on team assignments.',
    ],
  },
]

export const projects = [
  {
    featured: true,
    name: 'AXVON HRMS',
    short: 'AXVON HRMS',
    year: 'Jun – Aug 2026',
    role: 'Java Full Stack',
    repo: 'https://github.com/kvathul7/hrms',
    repoLabel: 'github.com/kvathul7/hrms',
    logo: '/logos/axon-hrms.png',
    image: '/work/hrms-dashboard.webp',
    imageAlt: 'AXVON HRMS admin dashboard with headcount, attendance and quick actions',
    summary:
      'A full-stack HR platform covering the employee lifecycle — twelve modules behind a single role-aware React interface, served by a Spring Boot REST API, with a Spring AI assistant that answers policy questions with page-level citations.',
    stack: [
      'Java 17',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Spring AI',
      'RAG',
      'Hibernate/JPA',
      'MySQL',
      'React.js (Vite)',
      'Material UI',
      'Axios',
      'Chart.js',
      'JUnit 5',
      'Docker',
      'GitHub Actions',
      'Electron',
    ],
    stats: [
      { value: '12', label: 'Modules' },
      { value: '101', label: 'REST endpoints' },
      { value: '69', label: 'Tests' },
      { value: '4', label: 'User roles' },
    ],
    modules: [
      'Dashboard',
      'Employees',
      'Attendance',
      'Leave',
      'Payroll',
      'Recruitment',
      'Performance',
      'Departments',
      'Holidays',
      'Reports',
      'Settings',
      'About',
    ],
    roles: [
      { name: 'Admin', scope: 'Full system access' },
      { name: 'HR', scope: 'People & payroll operations' },
      { name: 'Manager', scope: 'Team-scoped records' },
      { name: 'Employee', scope: 'Own records only' },
    ],
    bullets: [
      'Full-stack HR app with 12 modules — employees, attendance, leave, payroll, recruitment, performance, reports and more.',
      'JWT login and role-based access for Admin, HR, Manager and Employee roles using Spring Security.',
      '101 REST endpoints across 25 controllers and 16 JPA entities, wired to the React frontend with Axios.',
      'Spring AI assistant with LLM tool calling and a RAG pipeline over policy PDFs — answers cite document, section and page.',
      'Found and fixed a vulnerability exposing other employees\u2019 leave records by resolving identity from the JWT server-side; field-level salary masking.',
      '69 tests (JUnit 5, Mockito, MockMvc); containerised with Docker, CI with GitHub Actions, offline Windows installer with Electron.',
    ],
  },
  {
    featured: false,
    name: 'TorqueBay — Workshop Management',
    short: 'TorqueBay',
    year: 'Nov 2026',
    role: 'Java Full Stack · Desktop product',
    repo: 'https://github.com/kvathul7/TorqueBay',
    repoLabel: 'github.com/kvathul7/TorqueBay',
    logo: null,
    image: '/work/torquebay.webp',
    imageLabel: 'showcase',
    imageW: 1100,
    imageH: 1204,
    imageAlt: 'TorqueBay showcase: workshop dashboard on a laptop, module overview and tech stack',
    summary:
      'A standalone Windows desktop app that runs a vehicle modification and service workshop from one screen — bookings, job cards, quotations, invoices, payments, stock, staff and reports. Installs from a single .exe and works fully offline.',
    stack: [
      'Java 21',
      'Spring Boot 3.5',
      'Spring Security',
      'Spring Data JPA',
      'H2 + Flyway',
      'React 18',
      'TypeScript',
      'Material UI',
      'Chart.js',
      'Electron 33',
      'OpenPDF',
      'JUnit 5',
    ],
    stats: [
      { value: '17', label: 'Modules' },
      { value: '13', label: 'Reports' },
      { value: '3', label: 'User roles' },
      { value: '254', label: 'Automated checks' },
    ],
    modules: [],
    roles: [],
    bullets: [
      'Built for resale: no default credentials or sample data — a first-run wizard creates the owner account, and each buyer’s own name, address and logo appear on their invoices, quotations and job cards.',
      'Electron shell launches a bundled, jlink-trimmed Java runtime running Spring Boot on a free loopback port; the React UI is served by the backend on the same origin, so there is no CORS surface.',
      'Job cards with an enforced status workflow, staff commission and stock issue; quotations convert to GST-style invoices with discount before tax, advances and partial payments, and PDF / WhatsApp output.',
      'All money in BigDecimal (HALF_UP) through one shared totals class; role rules enforced server-side with @PreAuthorize — staff see only their own job cards.',
      'Business data lives in %APPDATA% so updates and uninstalls never touch it; built-in backup and restore. 85 JUnit / Mockito tests plus a 169-check end-to-end suite run against the installed app.',
    ],
  },
  {
    featured: false,
    name: 'Network Intrusion Detection System (NIDS)',
    short: 'NIDS',
    year: '2025',
    role: 'Python, group project',
    repo: 'https://github.com/kvathul7/NIDS',
    repoLabel: 'github.com/kvathul7/NIDS',
    logo: null,
    summary:
      'Machine-learning intrusion detection: live network flows classified as benign or malicious by Random Forest and XGBoost models trained on CICIDS2017.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'Scapy', 'pandas', 'NumPy'],
    stats: [],
    modules: [],
    roles: [],
    bullets: [
      'Scapy packet capture with background-thread inference, flagging suspicious flows on a live dashboard.',
      'Built the training pipeline and a hybrid attack simulator; took the project from requirements to deployment as a team.',
    ],
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Java (Core, OOP, Collections)', 'JavaScript (ES6+)', 'SQL', 'Kotlin', 'Python', 'HTML5', 'CSS3'],
  },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'JWT', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Node.js', 'Express.js', 'Maven'],
  },
  {
    group: 'Frontend & Mobile',
    items: ['React.js (Vite)', 'Material UI', 'Axios', 'Chart.js', 'Electron', 'Android (Java / Kotlin)'],
  },
  { group: 'Data', items: ['MySQL', 'Firebase (FCM, Cloud Functions)'] },
  {
    group: 'AI & ML',
    items: ['Spring AI', 'RAG', 'LLM tool calling', 'Prompt engineering', 'scikit-learn', 'XGBoost', 'Claude Code'],
  },
  {
    group: 'Integrations',
    items: ['Delhivery / Ekart / Shadowfax APIs', 'WhatsApp Business Cloud API', 'Razorpay', 'Google Maps API'],
  },
  {
    group: 'AI Content',
    note: 'Generative video & image',
    items: ['Google Flow (Veo)', 'Gemini', 'ChatGPT Images', 'Stable Diffusion (local)', 'Storyboarding & scripting', 'Malayalam & English copy'],
  },
  {
    group: 'Video & Voice',
    note: 'Edit, sound, captions',
    items: ['Remotion', 'FFmpeg', 'Premiere Pro', 'CapCut', 'Edge TTS', 'IndicF5', 'Seed-VC voice conversion', 'Whisper caption QC'],
  },
  {
    group: 'Tools & DevOps',
    items: ['Git', 'GitHub', 'Bitbucket', 'Docker', 'GitHub Actions', 'JUnit 5', 'Mockito', 'Jest', 'Postman', 'Android Studio'],
  },
]

// One short, small, muted preview of an AI video — the full reels live on Instagram.
export const aiShowcase = {
  title: 'The Lotus Promise',
  caption: 'Malayalam fantasy short · AI-generated with Google Flow (Veo)',
  video: '/work/lotus-clip.mp4',
  poster: '/work/lotus-poster.webp',
}

export const education = [
  {
    school: 'Shree Devi Institute of Technology (VTU)',
    detail: 'B.E. in Computer Science Engineering',
    result: '70%',
    period: '2026',
  },
  {
    school: 'CKNS GHSS Pilicode',
    detail: 'Class XII',
    result: '85%',
    period: '',
  },
  {
    school: 'CKNS GHSS Pilicode',
    detail: 'Class X',
    result: '96%',
    period: '',
  },
]

export const certification = {
  name: 'Java Full Stack Development',
  issuer: 'Pentagon Space, Bengaluru',
  duration: '6 Months',
  status: 'Completed',
  logo: '/logos/pentagon-space.png',
  logoSize: 'xl',
}

// ---------------------------------------------------------------------------
// Editorial presentation metadata. Layout/labelling only — no new claims.
// ---------------------------------------------------------------------------

export const editorial = {
  // The oversized condensed word that anchors the hero.
  heroWord: 'PORTFOLIO',
  // Rotating stamp in the hero, repeated around the circle.
  badge: 'Java full stack · AI content · Bangalore, India · ',
  badgeLines: ['Open', 'for', 'work'],
  // Hero metadata strip, drawn from facts already on the page.
  meta: [
    { k: 'Based in', v: 'Bangalore, India' },
    { k: 'Focus', v: 'Java Full Stack + AI Content' },
    { k: 'Degree', v: 'B.E. CSE — VTU' },
    { k: 'Availability', v: 'Immediate joiner' },
  ],
  // Short display labels for the project covers, keyed by project.short.
  projectMeta: {
    'AXVON HRMS': {
      subtitle: 'HR Management Platform',
      coverLines: ['AXVON', 'HRMS'],
    },
    TorqueBay: { subtitle: 'Workshop Management · Windows App', coverLines: ['TORQUE', 'BAY'] },
    NIDS: { subtitle: 'Network Security Tool', coverLines: ['NIDS'] },
  },
  // Pull quote for the skills spread — taken verbatim from the About copy.
  pullQuote:
    'I build the parts of an application most people never see — the API layer, the schema underneath it, and the access rules that decide who is allowed to touch what.',
}

// ---------------------------------------------------------------------------
// Layout data for the redesigned page. Every line restates facts above.
// ---------------------------------------------------------------------------

// Coloured folder tags floating around the hero portrait — each one jumps to a section.
export const folders = [
  { label: 'projects_01', href: '#case-study', color: 'pink', pos: 'left-0 top-[2%] sm:left-[-6%]' },
  { label: 'experience_02', href: '#experience', color: 'tang', pos: 'right-0 top-[-3%] sm:right-[-8%]' },
  { label: 'ai_videos_03', href: '#ai-video', color: 'cornflower', pos: 'left-0 top-[48%] sm:left-[-12%]' },
  { label: 'toolkit_04', href: '#toolkit', color: 'lime', pos: 'right-0 top-[56%] sm:right-[-10%]' },
]

export const intro = {
  greeting: 'Hi, I\u2019m Athul!',
  lead: 'Java full stack developer',
  leadRest:
    'who builds secure web, desktop and Android systems with Java, Spring Boot, React, Node.js and MySQL.',
  second:
    'I also create AI video content — scripts, generated visuals, AI voice-overs and the final edit — mostly in Malayalam and English.',
  logos: [
    { src: '/logos/orggu.png', alt: 'ORGGU' },
    { src: '/logos/pentagon-space.png', alt: 'Pentagon Space' },
    { src: '/logos/axon-hrms.png', alt: 'AXVON HRMS' },
  ],
}

export const workIncludes = [
  {
    title: 'Full-stack web apps',
    text: 'Spring Boot REST APIs, JWT and role-based access, MySQL schemas and React frontends — like the 12-module AXVON HRMS.',
    image: '/work/hrms-dashboard.webp',
  },
  {
    title: 'Desktop software',
    text: 'Offline Windows apps packaged with Electron and a bundled Java runtime — TorqueBay installs from a single .exe.',
    image: '/work/tb-dashboard.webp',
  },
  {
    title: 'Android features',
    text: 'Java / Kotlin features with GPS and Google Maps, FCM push notifications and Razorpay in-app payments.',
    tile: { kind: 'list', color: 'lime', heading: 'Android', items: ['Google Maps · GPS', 'FCM push', 'Razorpay payments', 'Java / Kotlin'] },
  },
  {
    title: 'API integrations',
    text: 'Courier, messaging and payment APIs wired into live systems — Delhivery, Ekart, Shadowfax, WhatsApp Business Cloud.',
    tile: { kind: 'list', color: 'tang', heading: 'Integrations', items: ['Delhivery', 'Ekart', 'Shadowfax', 'WhatsApp Cloud API'] },
  },
  {
    title: 'AI & machine learning',
    text: 'Spring AI with LLM tool calling and RAG over documents; Random Forest and XGBoost models for intrusion detection.',
    tile: { kind: 'list', color: 'cornflower', heading: 'AI & ML', items: ['Spring AI', 'RAG + citations', 'LLM tool calling', 'XGBoost'] },
  },
  {
    title: 'AI video creation',
    text: 'Scripted, AI-generated reels and ads with Google Flow (Veo), Gemini and Stable Diffusion, voiced and edited in code.',
    image: '/work/lotus-poster.webp',
    imagePos: 'object-center',
  },
]

export const caseStudies = [
  {
    id: 'hrms',
    tag: 'Case Study 01',
    script: 'Full Stack',
    title: 'AXVON HRMS',
    subtitle: 'HR Management Platform',
    meta: 'Java 17 · Spring Boot · React · Jun – Aug 2026',
    gallery: [
      '/work/hrms-dashboard.webp',
      '/work/hrms-employees.webp',
      '/work/hrms-attendance.webp',
      '/work/hrms-payroll.webp',
    ],
    challenge:
      'Run the whole employee lifecycle — attendance, leave, payroll, recruitment, performance — while every role sees only what it is allowed to.',
    approach:
      'A Spring Boot REST API with JWT and method-level authorisation over a normalized MySQL schema, a role-aware React UI, and a Spring AI assistant that answers policy questions from PDFs with citations.',
    steps: ['Model', 'Secure', 'Build', 'Test'],
    results: [
      { value: '101', label: 'REST endpoints' },
      { value: '69', label: 'Automated tests' },
      { value: '12', label: 'Modules' },
    ],
    repo: 'https://github.com/kvathul7/hrms',
  },
  {
    id: 'torquebay',
    tag: 'Case Study 02',
    script: 'Desktop',
    title: 'TorqueBay',
    subtitle: 'Workshop Management · Windows',
    meta: 'Java 21 · Spring Boot 3.5 · React · Electron · Nov 2026',
    gallery: ['/work/tb-dashboard.webp', '/work/tb-modules.webp'],
    challenge:
      'A vehicle modification and service workshop needs bookings, job cards, billing, stock and staff in one place — on one PC, fully offline, installable by a non-technical owner.',
    approach:
      'Electron launches a bundled Java runtime running Spring Boot on a free loopback port; the React UI is served from the same origin. Data lives in %APPDATA%, so updates never touch it.',
    steps: ['Book', 'Job card', 'Invoice', 'Report'],
    results: [
      { value: '254', label: 'Automated checks' },
      { value: '17', label: 'Modules' },
      { value: '3', label: 'User roles' },
    ],
    repo: 'https://github.com/kvathul7/TorqueBay',
  },
]

// Real measured figures, shown as panels in the Experience section.
export const impact = [
  { head: 'Courier APIs', value: '3', note: 'Delhivery, Ekart and Shadowfax integrated into a live ETA service' },
  { head: 'API responses checked', value: '270+', note: 'Asserted by test scripts across 30 pincodes' },
  { head: 'App downloads', value: '5K+', note: 'Android app I built features for at ORGGU' },
  { head: 'Tests written', value: '69 + 254', note: 'AXVON HRMS tests and TorqueBay automated checks' },
]
