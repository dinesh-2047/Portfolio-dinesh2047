export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Flagship' | 'Platform' | 'Tooling' | 'Internship';
  year: string;
  role: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  impact: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  stars?: number;
  forks?: number;
  accent: string;
  featured: boolean;
  visualType: 'map' | 'transit' | 'qr' | 'pulse' | 'algo' | 'code' | 'network' | 'sheet' | 'chat';
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  headline: string;
  bullets: string[];
  tags: string[];
  current?: boolean;
}

export interface AchievementItem {
  index: string;
  rank: string;
  title: string;
  org: string;
  category: 'Competition' | 'DSA / CP' | 'Open Source';
  year: string;
  highlight?: boolean;
  detail: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  category: 'Competition' | 'DSA / CP' | 'Open Source';
  year: string;
  badge: string;
  detail: string;
  accent: string;
  emblem?: string;
  serialId?: string;
  imageUrl?: string;
  verifyUrl?: string;
}

export type CPPlatformKey = 'leetcode' | 'codechef' | 'gfg' | 'codeforces';

export interface CPPlatformMeta {
  key: CPPlatformKey;
  name: string;
  handle: string;
  url: string;
  accent: string;
  tagline: string;
}

export const PROFILE = {
  name: 'Dinesh Bhardwaj',
  firstName: 'Dinesh',
  lastName: 'Bhardwaj',
  handle: 'dinesh-2047',
  monogram: 'DB·47',
  tagline: 'Software Engineer · Competitive Programmer · Open Source Builder',
  location: 'Himachal Pradesh / Punjab, IN',
  email: 'dinesh07bhardwaj@gmail.com',
  phone: '+91 6230900210',
  website: 'https://dineshh.me',
  resumeUrl: '/resume.pdf',
  github: 'https://github.com/dinesh-2047',
  linkedin: 'https://www.linkedin.com/in/dinesh-bhardwaj2047',
  leetcode: 'https://leetcode.com/u/dinesh2047',
  codechef: 'https://www.codechef.com/users/dineshh2047',
  gfg: 'https://www.geeksforgeeks.org/user/dinesh2047/',
  codeforces: 'https://codeforces.com/profile/dinesh2047',
  avatar: '/dinesh-cutout.png?v=2',
  avatarFallback: '/dinesh-avatar.jpg',
  availability: 'Available for SWE Internships & 2027 New Grad',
  education: {
    school: 'Sant Baba Bhag Singh University (SBBSU)',
    shortSchool: 'SBBSU Jalandhar',
    degree: 'B.Tech in Computer Science & Engineering',
    period: 'Aug. 2023 – July 2027',
    location: 'Jalandhar, Punjab',
    cgpa: '9.3',
  },
  stats: {
    leetcodeRating: 2026,
    leetcodePeak: 2048,
    leetcodeBadge: 'Knight',
    leetcodeTopPct: '2.32%',
    leetcodeGlobalRank: '19,996',
    leetcodeProfileRank: '17,690',
    leetcodeContests: 106,
    totalSolved: 1243,
    easySolved: 359,
    mediumSolved: 676,
    hardSolved: 208,
    publicRepos: 98,
    githubFollowers: 64,
    githubFollowing: 102,
    osParticipants: '5,000+',
    osProjects: '15+',
  },
  bio: `Computer Science undergrad (9.3 CGPA) crafting real-time full-stack platforms, scalable contributor tooling, and crisp algorithmic solutions. From multi-panel fleet dispatch with live GPS & WhatsApp ticketing to leaderboards powering 5,000+ open-source developers—I obsess over clean architecture, speed under load, and interfaces that feel unmistakably human.`,
};

export const CP_PLATFORMS: CPPlatformMeta[] = [
  {
    key: 'leetcode',
    name: 'LeetCode',
    handle: 'dinesh2047',
    url: 'https://leetcode.com/u/dinesh2047',
    accent: '#FF4D29',
    tagline: 'Knight · 106+ rated contests & daily POTD streak',
  },
  {
    key: 'codechef',
    name: 'CodeChef',
    handle: 'dineshh2047',
    url: 'https://www.codechef.com/users/dineshh2047',
    accent: '#C48A5A',
    tagline: 'Starters & rated long-form algorithmic rounds',
  },
  {
    key: 'gfg',
    name: 'GeeksforGeeks',
    handle: 'dinesh2047',
    url: 'https://www.geeksforgeeks.org/user/dinesh2047/',
    accent: '#2F8D46',
    tagline: 'Campus Mantri · consistent multi-day POTD solver',
  },
  {
    key: 'codeforces',
    name: 'Codeforces',
    handle: 'dinesh2047',
    url: 'https://codeforces.com/profile/dinesh2047',
    accent: '#3B82F6',
    tagline: 'Div. 2 / 3 / 4 speed contests & C++ templates',
  },
];

export const MARQUEE_ITEMS = [
  'Knight · LeetCode 2026 Rated (Top 2.32%)',
  '1st Place · IIT Roorkee Zonal Web Dev 2026',
  '1st Position · Plaksha Dotslash CP Contest',
  '1,243 Problems Solved (208 Hard)',
  '5,000+ Open-Source Contributors Tracked',
  'Super Contributor · Hacktoberfest 2025',
  'CGPA 9.3 · B.Tech CSE ’27',
  'Former SE Intern · CoderRoots',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'coderroots',
    index: '01',
    role: 'Software Engineer Intern',
    company: 'CoderRoots',
    type: 'Full-Time Internship',
    period: 'June 2026 – July 2026',
    location: 'Onsite · Mohali, Chandigarh',
    headline: 'Owned driver & customer dashboards end-to-end for Caarvan, a 5-panel fleet & trip-management platform.',
    bullets: [
      'Developed the driver and customer dashboards for Caarvan across Admin, Owner, Manager, Driver, and Customer panels where owners onboard vehicles/drivers and assign trips, shipping both frontend and backend.',
      'Built trip creation and live GPS tracking on an interactive map for the driver dashboard, enabling real-time trip monitoring and dispatch visibility.',
      'Implemented booking creation, interactive seat layout selection, and digital ticketing for customers with automated ticket delivery via WhatsApp using the Meta API.',
    ],
    tags: ['React.js', 'Node.js', 'Live GPS Maps', 'Meta WhatsApp API', 'Full-Stack'],
  },
  {
    id: 'elite-coders',
    index: '02',
    role: 'Software Development Intern',
    company: 'Elite Coders',
    type: 'Part-Time · Remote',
    period: 'Nov. 2025 – Present',
    location: 'Remote',
    headline: 'Engineered the scoring & leaderboard engine powering 5,000+ contributors across WoC’26 and SoC’26.',
    current: true,
    bullets: [
      'Serving on the core tech team for both Elite Coders Winter of Code’26 and Summer of Code’26—large-scale open-source programs with 5,000+ participants.',
      'Built the contributor and project-admin leaderboard from scratch for Winter of Code’26, designing the scoring algorithm, dynamic profile pages, and bonus-points system.',
      'Extended the leaderboard stack (frontend & backend) for Summer of Code’26, optimizing load performance under heavy traffic and squashing critical bugs.',
    ],
    tags: ['JavaScript', 'Node.js', 'Scoring Algorithms', 'Performance Tuning', 'Open Source'],
  },
  {
    id: 'open-source',
    index: '03',
    role: 'Open Source Contributor',
    company: 'Hacktoberfest · GSSoC · SSoC · SWoC · Apertre · Innogeeks · JWOC',
    type: 'Community Engineering',
    period: 'Jan. 2025 – Present',
    location: 'Remote',
    headline: 'Shipped UI components, bug fixes, and docs across 15+ active open-source repositories.',
    current: true,
    bullets: [
      'Contributed to 15+ open-source projects including Recode Hive, delivering production UI components, resolving issues, and sharpening technical documentation.',
      'Ranked #6 nationally in Social Winter of Code 2025, Apertre 2.0, and Social Summer of Code 2025, plus earned Hacktoberfest 2025 Super Contributor status.',
    ],
    tags: ['Git & GitHub', 'React', 'Next.js', 'Documentation', 'Code Review'],
  },
  {
    id: 'gfg-campus',
    index: '04',
    role: 'GeeksforGeeks Campus Ambassador',
    company: 'Sant Baba Bhag Singh University',
    type: 'Leadership',
    period: 'May 2025 – Present',
    location: 'Jalandhar, Punjab',
    headline: 'Spearheading campus coding culture through contests, DSA workshops, and hackathons.',
    current: true,
    bullets: [
      'Representing GeeksforGeeks on campus, organizing rated coding contests, hands-on technical workshops, and hackathons to elevate peer engineering participation.',
    ],
    tags: ['Community', 'Public Speaking', 'Contests', 'Mentorship'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'buslok',
    index: '01',
    title: 'BUSLOK',
    subtitle: 'Real-Time Bus Tracking & Civic Transit System',
    category: 'Flagship',
    year: '2026',
    role: 'Full-Stack Architect',
    summary: 'Live transit telemetry platform uniting commuters, drivers, conductors, authorities, and admins with sub-second Socket.IO updates, route mapping, and civic accountability.',
    problem: 'Public commuters face blind wait times, zero occupancy visibility, and disconnected grievance reporting across regional bus networks.',
    architecture: 'MERN backbone with persistent Socket.IO rooms broadcasting GPS coordinates & seat capacity deltas to Leaflet.js / OpenStreetMap clients, segmented by strict RBAC across 5 roles.',
    highlights: [
      'Real-time bus coordinates, live capacity updates, and route polylines via Socket.IO + Leaflet.js.',
      'Five purpose-built dashboards for commuters, drivers, conductors, authorities, and admins.',
      'Integrated complaint portal, lost & found system, multilingual UI, road-condition reporting, and civic reward leaderboard.',
    ],
    impact: [
      { label: 'User Roles', value: '5 Panels' },
      { label: 'Sync Layer', value: 'Socket.IO' },
      { label: 'GitHub Stars', value: '3 ★' },
    ],
    stack: ['MERN Stack', 'Socket.IO', 'Leaflet.js', 'OpenStreetMap API', 'Tailwind CSS'],
    liveUrl: 'https://buslok.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/BUSLOK',
    stars: 3,
    forks: 0,
    accent: '#FF4D29',
    featured: true,
    visualType: 'transit',
  },
  {
    id: 'caarvan',
    index: '02',
    title: 'CAARVAN',
    subtitle: 'Multi-Panel Fleet Dispatch & WhatsApp Ticketing',
    category: 'Internship',
    year: '2026',
    role: 'Software Engineer Intern · CoderRoots',
    summary: 'Production driver and customer dashboards for a 5-panel mobility platform featuring live GPS route tracking, interactive seat selection, and automated WhatsApp tickets.',
    problem: 'Fleet operators juggle vehicle onboarding, driver assignment, live trip state, and manual ticketing across fragmented spreadsheets and phone calls.',
    architecture: 'Full-stack React + Node.js service connecting owner dispatch pipelines to live driver GPS telemetry and Meta WhatsApp Cloud API webhooks for instant digital ticket delivery.',
    highlights: [
      'Built driver trip creation and live interactive GPS tracking map for real-time monitoring.',
      'Implemented customer booking flows with visual seat layout picker and instant digital passes.',
      'Automated PDF/digital ticket delivery directly over WhatsApp via the Meta API.',
    ],
    impact: [
      { label: 'Platform Panels', value: '5 Roles' },
      { label: 'Ticket Delivery', value: 'Meta API' },
      { label: 'Tracking', value: 'Live GPS' },
    ],
    stack: ['React.js', 'Node.js', 'Maps API', 'Meta WhatsApp API', 'Express.js'],
    liveUrl: 'https://driver-dashboard-carvan.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/driver-dashboard-carvan',
    accent: '#E8A838',
    featured: true,
    visualType: 'map',
  },
  {
    id: 'inout',
    index: '03',
    title: 'INOUT',
    subtitle: 'Automated College Gate Pass & QR Verification',
    category: 'Flagship',
    year: '2025',
    role: 'Full-Stack Developer',
    summary: 'Time-aware digital gate pass workflow routing requests automatically across 7 campus authorities—from Student to Class Incharge, HOD, Dean, Warden, VC, and Security.',
    problem: 'Paper-based hostel exit slips create approval bottlenecks, lost audit trails, and zero real-time verification at campus gates.',
    architecture: 'MERN application with a deterministic time-window escalation engine, issuing signed single-use QR tokens verified live at security checkpoints.',
    highlights: [
      'Seven-tier RBAC approval matrix with automatic time-based routing and escalation.',
      'Unique real-time QR code generation & instant gate scan verification for Security.',
      'Complete digital audit trail of exit/re-entry timestamps for campus administration.',
    ],
    impact: [
      { label: 'Approval Tiers', value: '7 Roles' },
      { label: 'Gate Check', value: 'Live QR' },
      { label: 'GitHub', value: 'Deployed' },
    ],
    stack: ['MERN Stack', 'QR Verification', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://inout-me.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/IN_OUT',
    stars: 1,
    forks: 0,
    accent: '#2CC5A8',
    featured: true,
    visualType: 'qr',
  },
  {
    id: 'resqnet',
    index: '04',
    title: 'ResQNet',
    subtitle: 'Emergency Medical Equipment & Donor Network',
    category: 'Flagship',
    year: '2025',
    role: 'Full-Stack Developer',
    summary: 'Rapid-response discovery platform linking patients with admin-verified donors for blood, oxygen cylinders, wheelchairs, and critical medical supplies on a live map.',
    problem: 'During medical emergencies, locating verified equipment nearby wastes crucial minutes across unverified social posts and broken phone trees.',
    architecture: 'Next.js full-stack app backed by MongoDB geospatial queries, admin verification gates, Leaflet.js proximity discovery, and one-tap call/chat triggers.',
    highlights: [
      'Admin-verified donor onboarding workflow to eliminate unverified or stale listings.',
      'Map-based proximity discovery across blood groups, oxygen cylinders, and wheelchairs.',
      'One-tap direct call and chat initiation for zero-friction emergency coordination.',
    ],
    impact: [
      { label: 'Verification', value: 'Admin-Gated' },
      { label: 'Discovery', value: 'Geo Map' },
      { label: 'Stack', value: 'Next.js' },
    ],
    stack: ['Next.js', 'Leaflet.js', 'MongoDB', 'Tailwind CSS', 'Geospatial'],
    liveUrl: 'https://resqnet-one.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/ResQNet',
    accent: '#E03A4E',
    featured: true,
    visualType: 'pulse',
  },
  {
    id: 'loopwar',
    index: '05',
    title: 'LoopWar',
    subtitle: 'Most Starred Community Web Platform',
    category: 'Platform',
    year: '2025',
    role: 'Creator & Maintainer',
    summary: 'Highest-starred open-source repository on GitHub—an interactive developer coding battleground and community project attracting 16 stars and 32 forks.',
    problem: 'Developers learn algorithms and frontend mechanics faster inside tight, collaborative feedback loops than isolated static tutorials.',
    architecture: 'Modular JavaScript + Vercel deployment structured for frictionless open-source PR contributions, clean component isolation, and instant preview builds.',
    highlights: [
      'Top-starred personal repo on GitHub with 16 stars and 32 active community forks.',
      'Structured as a welcoming codebase for open-source contributors during seasonal programs.',
      'Deployed live on Vercel with fast iterative CI previews.',
    ],
    impact: [
      { label: 'GitHub Stars', value: '16 ★' },
      { label: 'Community Forks', value: '32' },
      { label: 'Status', value: 'Live' },
    ],
    stack: ['JavaScript', 'React.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://loop-war.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/LoopWar',
    stars: 16,
    forks: 32,
    accent: '#F59E0B',
    featured: true,
    visualType: 'code',
  },
  {
    id: 'algoryth',
    index: '06',
    title: 'Algoryth',
    subtitle: 'DSA & Competitive Programming Workspace',
    category: 'Platform',
    year: '2026',
    role: 'Creator & Maintainer',
    summary: 'Focused problem-solving platform tailored for competitive programmers and interview prep—attracting 43 community forks across open-source cohorts.',
    problem: 'Standard coding sheets scatter progress tracking, editorial patterns, and algorithmic drill workflows across disconnected tabs.',
    architecture: 'Clean React + Vite SPA engineered for fast navigation, low-latency problem filtering, and structured contributor extensibility.',
    highlights: [
      '43 GitHub forks—most-forked open-source repository.',
      'Tailored for competitive programming drills and core DSA mastery.',
      'Open-source architecture welcoming structured problem & UI PRs.',
    ],
    impact: [
      { label: 'Community Forks', value: '43' },
      { label: 'Stars', value: '4 ★' },
      { label: 'Domain', value: 'DSA / CP' },
    ],
    stack: ['JavaScript', 'React.js', 'Vite', 'Algorithms'],
    liveUrl: 'https://algoryth.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/Algoryth',
    stars: 4,
    forks: 43,
    accent: '#8B9A6E',
    featured: true,
    visualType: 'algo',
  },
  {
    id: 'notess',
    index: '07',
    title: 'Notess',
    subtitle: 'Minimalist Knowledge & Notes Platform',
    category: 'Platform',
    year: '2025',
    role: 'Creator',
    summary: 'A fast, distraction-free notes and resource workspace hosted at notess.xyz with 10 GitHub stars and 11 forks.',
    problem: 'Students and developers need a lightweight, instant-open space to organize structured engineering notes without bloated workspace lag.',
    architecture: 'Modern React web app deployed at custom domain notess.xyz with streamlined state persistence and clean typographic reading views.',
    highlights: [
      '10 stars and 11 forks on GitHub.',
      'Custom production domain at notess.xyz.',
      'Built for rapid scanning and clean developer ergonomics.',
    ],
    impact: [
      { label: 'Stars', value: '10 ★' },
      { label: 'Forks', value: '11' },
      { label: 'Domain', value: 'notess.xyz' },
    ],
    stack: ['JavaScript', 'React.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://notess.xyz',
    repoUrl: 'https://github.com/dinesh-2047/Notess',
    stars: 10,
    forks: 11,
    accent: '#D4A373',
    featured: true,
    visualType: 'code',
  },
  {
    id: 'netanalyzer',
    index: '08',
    title: 'NetAnalyzer',
    subtitle: 'PCAP Packet Forensics & Threat Detection',
    category: 'Tooling',
    year: '2026',
    role: 'Full-Stack Developer',
    summary: 'Full-stack .pcap packet analysis studio using Python (Scapy), Node.js, React, and MongoDB to detect SYN scans, vulnerable ports, and protocol anomalies.',
    problem: 'Raw Wireshark dumps are dense and inaccessible for rapid security triage or historical comparison across captures.',
    architecture: 'Node.js API orchestrates Python Scapy parsing pipelines over uploaded .pcap files, persisting anomaly reports to MongoDB and visualizing distributions in React.',
    highlights: [
      'Automated detection of suspicious traffic including SYN scans and vulnerable open ports.',
      'Interactive protocol breakdown charts and MongoDB-backed capture history tracking.',
      'Bridges Python security tooling (Scapy) with a snappy full-stack React dashboard.',
    ],
    impact: [
      { label: 'Parser', value: 'Scapy' },
      { label: 'Detections', value: 'SYN / Ports' },
      { label: 'History', value: 'MongoDB' },
    ],
    stack: ['Python (Scapy)', 'Node.js', 'React.js', 'MongoDB', 'Charts'],
    liveUrl: 'https://net-analyzer.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/NetAnalyzer',
    accent: '#63B3ED',
    featured: true,
    visualType: 'network',
  },
  {
    id: 'ospins',
    index: '09',
    title: 'OS-Pins',
    subtitle: 'Open-Source Discovery & Pinboard Hub',
    category: 'Platform',
    year: '2025',
    role: 'Creator',
    summary: 'Next.js open-source showcase & pinboard platform with 5 stars and 8 forks designed for surfacing active developer repositories.',
    problem: 'New contributors struggle to discover beginner-friendly yet impactful open-source repositories beyond noisy GitHub search queries.',
    architecture: 'Built with Next.js App Router and modular UI cards deployed continuously on Vercel.',
    highlights: [
      '5 GitHub stars and 8 community forks.',
      'Clean Next.js landing & curation architecture.',
      'Fast responsive browsing experience across devices.',
    ],
    impact: [
      { label: 'Stars', value: '5 ★' },
      { label: 'Forks', value: '8' },
      { label: 'Framework', value: 'Next.js' },
    ],
    stack: ['Next.js', 'React.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://os-pins.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/OS-Pins',
    stars: 5,
    forks: 8,
    accent: '#E6D3B3',
    featured: false,
    visualType: 'code',
  },
  {
    id: 'hex-exchange',
    index: '10',
    title: 'HEX Hostel Exchange',
    subtitle: 'Campus Peer-to-Peer Marketplace',
    category: 'Platform',
    year: '2026',
    role: 'Full-Stack Developer',
    summary: 'Campus hostel exchange platform simplifying peer-to-peer buying, selling, and sharing of essentials among students.',
    problem: 'Hostel students lose value every semester trying to resell books, cycles, and gadgets across cluttered WhatsApp groups.',
    architecture: 'Lightweight web platform focused on quick listing discovery and student-first UX deployed live on Vercel.',
    highlights: [
      'Streamlined campus exchange flows tailored for hostel communities.',
      'Deployed live on Vercel with clean mobile ergonomics.',
      'Active open-source project on GitHub.',
    ],
    impact: [
      { label: 'Stars', value: '1 ★' },
      { label: 'Domain', value: 'Campus P2P' },
      { label: 'Status', value: 'Live' },
    ],
    stack: ['JavaScript', 'React.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://hex-hostel-exchange.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/HEX-Hostel-Exchange',
    stars: 1,
    forks: 0,
    accent: '#FF4D29',
    featured: false,
    visualType: 'sheet',
  },
  {
    id: 'cintaxx',
    index: '11',
    title: 'Cintaxx Compiler',
    subtitle: 'Browser-Based Code Execution Studio',
    category: 'Tooling',
    year: '2025',
    role: 'Creator',
    summary: 'Clean web-based code compiler & execution interface hosted on custom domain cintaxx.xyz.',
    problem: 'Testing quick C++ / JS snippets during practice shouldn’t require spinning up local toolchains or fighting ad-heavy online editors.',
    architecture: 'React + Vite frontend paired with lightweight execution endpoints and responsive editor ergonomics.',
    highlights: [
      'Custom production domain at cintaxx.xyz.',
      'Instant-load React + Vite architecture.',
      '2 GitHub stars with active refinements.',
    ],
    impact: [
      { label: 'Domain', value: 'cintaxx.xyz' },
      { label: 'Stars', value: '2 ★' },
      { label: 'Build', value: 'Vite' },
    ],
    stack: ['React.js', 'Vite', 'JavaScript', 'Vercel'],
    liveUrl: 'https://www.cintaxx.xyz',
    repoUrl: 'https://github.com/dinesh-2047/Cintaxx-Compiler',
    stars: 2,
    forks: 0,
    accent: '#C98A63',
    featured: false,
    visualType: 'code',
  },
  {
    id: 'xls2api',
    index: '12',
    title: 'xls2api',
    subtitle: 'Spreadsheet to Instant REST API Utility',
    category: 'Tooling',
    year: '2026',
    role: 'Creator',
    summary: 'Developer utility turning Excel/tabular spreadsheets into clean, queryable JSON APIs in seconds.',
    problem: 'Rapid prototyping often gets stalled writing throwaway backend boilerplate just to serve spreadsheet datasets.',
    architecture: 'Lightweight JavaScript parsing pipeline with instant endpoint preview and Vercel deployment.',
    highlights: [
      'Converts static spreadsheets into live JSON endpoints.',
      'Built for rapid hackathon & frontend prototyping.',
      'Shipped live on Vercel.',
    ],
    impact: [
      { label: 'Format', value: 'XLS → JSON' },
      { label: 'Stars', value: '1 ★' },
      { label: 'Status', value: 'Live' },
    ],
    stack: ['JavaScript', 'REST API', 'Node.js', 'Vercel'],
    liveUrl: 'https://xls2api.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/xls2api',
    stars: 1,
    forks: 0,
    accent: '#A3B18A',
    featured: false,
    visualType: 'sheet',
  },
  {
    id: 'whatsappify',
    index: '13',
    title: 'Whatsappify',
    subtitle: 'WhatsApp Workflow & Messaging App',
    category: 'Tooling',
    year: '2026',
    role: 'Creator',
    summary: 'Streamlined WhatsApp messaging & automation utility deployed on Vercel for fast, direct interactions.',
    problem: 'Repetitive WhatsApp outreach and link generation creates unnecessary friction for developers and small teams.',
    architecture: 'Snappy client-first JavaScript app built with clean UX ergonomics and zero bloat.',
    highlights: [
      'Instant WhatsApp message formatting and dispatch links.',
      'Clean responsive layout across desktop and mobile.',
      'Active open-source repo on GitHub.',
    ],
    impact: [
      { label: 'Category', value: 'Messaging' },
      { label: 'Stars', value: '1 ★' },
      { label: 'Status', value: 'Live' },
    ],
    stack: ['JavaScript', 'React.js', 'Vercel'],
    liveUrl: 'https://whatsappify-sigma.vercel.app',
    repoUrl: 'https://github.com/dinesh-2047/Whatsappify',
    stars: 1,
    forks: 0,
    accent: '#25D366',
    featured: false,
    visualType: 'chat',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    rank: '1ST',
    title: 'IIT Zonal Web Dev Competition 2026',
    org: 'Cognizance · IIT Roorkee',
    category: 'Competition',
    year: '2026',
    highlight: true,
    detail: 'First place finish among competing engineering teams at the zonal web development showdown.',
  },
  {
    index: '02',
    rank: '1ST',
    title: 'Competitive Programming Contest',
    org: 'Dotslash Hackathon · Plaksha University',
    category: 'DSA / CP',
    year: '2025',
    highlight: true,
    detail: 'Secured 1st position outright in the timed algorithmic competitive programming arena.',
  },
  {
    index: '03',
    rank: '2026',
    title: 'LeetCode Knight Badge (Peak 2048)',
    org: 'LeetCode · Top 2.32% Globally',
    category: 'DSA / CP',
    year: '2026',
    highlight: true,
    detail: '106 rated contests attended, 1,243 total problems solved (359 Easy · 676 Medium · 208 Hard).',
  },
  {
    index: '04',
    rank: 'WIN',
    title: 'TUF Winter Arc & SDE Sheet Challenges',
    org: 'takeUforward',
    category: 'DSA / CP',
    year: '2025',
    detail: 'Selected as a winner of both the TUF Winter Arc Challenge and SDE Sheet Challenge.',
  },
  {
    index: '05',
    rank: 'WIN',
    title: 'GeeksforGeeks × NPCI DSA Challenge',
    org: 'GeeksforGeeks & NPCI',
    category: 'DSA / CP',
    year: '2025',
    detail: 'Selected as a national winner in the collaborative algorithmic challenge.',
  },
  {
    index: '06',
    rank: 'SUP',
    title: 'Hacktoberfest 2025 Super Contributor',
    org: 'DigitalOcean / Hacktoberfest',
    category: 'Open Source',
    year: '2025',
    detail: 'Awarded Super Contributor recognition for sustained high-impact open-source pull requests.',
  },
  {
    index: '07',
    rank: '#06',
    title: 'Rank 6 — Social Winter of Code 2025',
    org: 'SWoC 2025',
    category: 'Open Source',
    year: '2025',
    detail: 'Finished 6th overall on the national open-source contributor leaderboard.',
  },
  {
    index: '08',
    rank: '#06',
    title: 'Rank 6 — Apertre 2.0',
    org: 'Apertre Open Source',
    category: 'Open Source',
    year: '2025',
    detail: 'Placed 6th among contributors across multiple production open-source repositories.',
  },
  {
    index: '09',
    rank: '#06',
    title: 'Rank 6 — Social Summer of Code 2025',
    org: 'SSoC 2025',
    category: 'Open Source',
    year: '2025',
    detail: 'Maintained top-10 national consistency across a third consecutive open-source season.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-iit-roorkee',
    index: '01',
    title: '1st Place — IIT Zonal Web Dev Competition 2026',
    issuer: 'Cognizance · IIT Roorkee',
    category: 'Competition',
    year: '2026',
    badge: '1ST PLACE',
    emblem: 'IIT-R',
    serialId: 'COG-2026-WD-01',
    detail: 'Certificate of Excellence awarded for securing first position in the zonal web development event at Cognizance, IIT Roorkee.',
    accent: '#FF4D29',
  },
  {
    id: 'cert-plaksha',
    index: '02',
    title: '1st Position — CP Contest (Dotslash Hackathon)',
    issuer: 'Plaksha University',
    category: 'DSA / CP',
    year: '2025',
    badge: 'WINNER',
    emblem: 'PLAKSHA',
    serialId: 'DOT-2025-CP-01',
    detail: 'Certificate of Achievement for finishing 1st in the timed competitive programming contest during Dotslash Hackathon.',
    accent: '#E8A838',
  },
  {
    id: 'cert-hacktoberfest',
    index: '03',
    title: 'Super Contributor — Hacktoberfest 2025',
    issuer: 'DigitalOcean / Hacktoberfest',
    category: 'Open Source',
    year: '2025',
    badge: 'SUPER',
    emblem: 'HF·25',
    serialId: 'HF-2025-SUP-47',
    detail: 'Recognized as a Hacktoberfest 2025 Super Contributor for high-quality merged open-source pull requests.',
    accent: '#2CC5A8',
  },
  {
    id: 'cert-swoc',
    index: '04',
    title: 'Rank 6 — Social Winter of Code 2025',
    issuer: 'SWoC 2025',
    category: 'Open Source',
    year: '2025',
    badge: 'RANK #06',
    emblem: 'SWoC',
    serialId: 'SWOC-2025-R06',
    detail: 'Certificate of Merit for finishing 6th overall on the national Social Winter of Code 2025 contributor leaderboard.',
    accent: '#63B3ED',
  },
  {
    id: 'cert-apertre',
    index: '05',
    title: 'Rank 6 — Apertre 2.0',
    issuer: 'Apertre Open Source',
    category: 'Open Source',
    year: '2025',
    badge: 'RANK #06',
    emblem: 'APR·2',
    serialId: 'APR2-2025-R06',
    detail: 'Top-10 national open-source contributor certificate earned across multiple active engineering repositories.',
    accent: '#C98A63',
  },
  {
    id: 'cert-ssoc',
    index: '06',
    title: 'Rank 6 — Social Summer of Code 2025',
    issuer: 'SSoC 2025',
    category: 'Open Source',
    year: '2025',
    badge: 'RANK #06',
    emblem: 'SSoC',
    serialId: 'SSOC-2025-R06',
    detail: 'Certificate of Achievement for maintaining Rank 6 overall across the Social Summer of Code 2025 season.',
    accent: '#A3B18A',
  },
  {
    id: 'cert-leetcode',
    index: '07',
    title: 'Knight Badge — 2000+ Contest Rating',
    issuer: 'LeetCode',
    category: 'DSA / CP',
    year: '2026',
    badge: 'KNIGHT',
    emblem: 'LC·2K',
    serialId: 'LC-KNT-2047',
    detail: 'Verified LeetCode Knight milestone (2026 current · 2048 peak · Top 2.32% globally across 106+ contests).',
    accent: '#FF4D29',
    verifyUrl: 'https://leetcode.com/u/dinesh2047',
  },
  {
    id: 'cert-tuf-winter',
    index: '08',
    title: 'TUF Winter Arc Challenge Winner',
    issuer: 'takeUforward',
    category: 'DSA / CP',
    year: '2025',
    badge: 'WINNER',
    emblem: 'TUF',
    serialId: 'TUF-2025-WA',
    detail: 'Selected as a winner of the takeUforward Winter Arc algorithmic consistency and problem-solving challenge.',
    accent: '#E8A838',
  },
  {
    id: 'cert-tuf-sde',
    index: '09',
    title: 'TUF SDE Sheet Challenge Winner',
    issuer: 'takeUforward',
    category: 'DSA / CP',
    year: '2025',
    badge: 'WINNER',
    emblem: 'TUF',
    serialId: 'TUF-2025-SDE',
    detail: 'Selected as a winner for completing the comprehensive SDE Sheet interview preparation challenge.',
    accent: '#D4A373',
  },
  {
    id: 'cert-gfg-npci',
    index: '10',
    title: 'GeeksforGeeks × NPCI DSA Challenge Winner',
    issuer: 'GeeksforGeeks & NPCI',
    category: 'DSA / CP',
    year: '2025',
    badge: 'WINNER',
    emblem: 'GFG',
    serialId: 'GFG-NPCI-2025',
    detail: 'Winner recognition in the national GeeksforGeeks × NPCI competitive data structures & algorithms challenge.',
    accent: '#2F8D46',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Languages',
    index: 'I',
    items: ['C++', 'C', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3', 'Shell Scripting'],
  },
  {
    label: 'Frameworks & Runtime',
    index: 'II',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Socket.IO', 'Vite', 'GSAP'],
  },
  {
    label: 'Databases & Data',
    index: 'III',
    items: ['MongoDB', 'MySQL', 'Geospatial Queries', 'REST & WebSockets'],
  },
  {
    label: 'Developer Tools',
    index: 'IV',
    items: ['Linux', 'Docker', 'Postman', 'GitHub', 'Git Workflows', 'Vercel'],
  },
  {
    label: 'Core CS',
    index: 'V',
    items: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Object-Oriented Programming'],
  },
];
