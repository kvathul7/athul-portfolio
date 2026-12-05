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
  photo: '/photo/athul.webp',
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
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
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
