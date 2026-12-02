/**
 * Single source of truth for every piece of content on the portfolio.
 * Edit this file to update the site — no component changes needed.
 */

export const profile = {
  name: 'Akash Vishwakarma',
  firstName: 'Akash',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'React.js Specialist',
    'Django REST Engineer',
    'UI Performance Nerd',
  ],
  location: 'Noida, India',
  relocation: 'Open to relocation anywhere in India',
  phone: '+91 8810393028',
  email: 'vishwakarma130akash@gmail.com',
  linkedin: 'https://linkedin.com/in/akash-vishwakarma-831335221',
  github: 'https://github.com/Akash1671998',
  // BASE_URL keeps this correct on GitHub Pages, where the site is served
  // from /Akash-Portfolio/ rather than the domain root. It always ends in "/".
  resumeUrl: `${import.meta.env.BASE_URL}Akash_Vishwakarma_Full_Stack_Developer.pdf`,
  avatarInitials: 'AV',
  tagline:
    'I build enterprise web applications that thousands of operational decisions run through every day.',
  summary: [
    'Full Stack Developer with 4+ years of experience building scalable enterprise web applications, with a primary focus on frontend development using React.js and JavaScript (ES6+). Skilled in Next.js, HTML5, CSS3, Material UI, Tailwind CSS, Redux Toolkit, Context API, React Hooks and REST API integration, with backend experience in Python, Django, Django REST Framework, Java and Spring Boot.',
    'Delivered modules across ERP, e-commerce and mission-critical enterprise products — reusable component libraries, role-based access control, JWT authentication, WebSocket-based real-time features, import/export flows and frontend performance optimization. Comfortable owning a feature end to end in an Agile/Scrum team, from API contract to production support.',
  ],
};

export const stats = [
  { label: 'Years of Experience', value: 4, suffix: '+' },
  { label: 'Enterprise Modules Shipped', value: 25, suffix: '+' },
  { label: 'Reusable UI Components', value: 80, suffix: '+' },
  { label: 'REST APIs Integrated', value: 150, suffix: '+' },
];

export const skillGroups = [
  {
    key: 'frontend',
    label: 'Frontend',
    icon: 'code',
    blurb:
      'Component architecture, state management and pixel-accurate responsive UI that survives real production data.',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'JavaScript (ES6+)', level: 93 },
      { name: 'Material UI (MUI)', level: 92 },
      { name: 'Redux Toolkit', level: 88 },
      { name: 'Tailwind CSS', level: 87 },
      { name: 'Next.js', level: 80 },
      { name: 'HTML5 / CSS3', level: 93 },
      { name: 'React Hooks & Context API', level: 90 },
      { name: 'React Router', level: 88 },
      { name: 'Axios / REST Integration', level: 92 },
      { name: 'TypeScript (Basic)', level: 62 },
      { name: 'Responsive & Cross-Browser UI', level: 90 },
    ],
    chips: [
      'Reusable Component Architecture',
      'Form Validation',
      'Lazy Loading',
      'Code Splitting',
      'Memoization',
      'Error & Loading States',
    ],
  },
  {
    key: 'backend',
    label: 'Backend',
    icon: 'storage',
    blurb:
      'Serializers, validation layers and clean REST contracts — plus the auth and real-time plumbing around them.',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Django', level: 84 },
      { name: 'Django REST Framework', level: 86 },
      { name: 'Java', level: 78 },
      { name: 'Spring Boot', level: 80 },
      { name: 'RESTful API Development', level: 90 },
      { name: 'JWT Authentication', level: 88 },
      { name: 'Role-Based Access Control', level: 86 },
      { name: 'WebSocket', level: 82 },
    ],
    chips: ['Microservices', 'API Contracts', 'Structured Error Responses', 'Request Validation'],
  },
  {
    key: 'database',
    label: 'Database',
    icon: 'database',
    blurb:
      'Relational modelling and query tuning for the data-heavy screens that back-office teams live in.',
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'SQL', level: 88 },
      { name: 'Oracle Database', level: 72 },
      { name: 'Relational Data Modelling', level: 84 },
      { name: 'Query Optimization', level: 82 },
    ],
    chips: ['Joins & Aggregations', 'Indexing', 'Reporting Queries', 'Database Design'],
  },
  {
    key: 'tools',
    label: 'Tools & Practices',
    icon: 'build',
    blurb:
      'How the work actually ships: branching discipline, reviews, debugging and production support.',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Postman', level: 88 },
      { name: 'Chrome DevTools', level: 90 },
      { name: 'Agile / Scrum', level: 88 },
      { name: 'Code Review', level: 86 },
      { name: 'Performance Optimization', level: 85 },
    ],
    chips: ['VS Code', 'npm / Yarn', 'SDLC', 'Debugging', 'Release Testing', 'Production Support'],
  },
];

export const coreCompetencies = [
  'CRUD Operations',
  'Search & Filtering',
  'Pagination',
  'CSV Import / Export Workflows',
  'Dashboards & Data Tables',
  'Authentication & Authorization',
  'Error & Loading State Handling',
  'Cross-Functional Collaboration',
  'Requirement Analysis',
];

export const experience = [
  {
    id: 'shopperbeats',
    role: 'Full Stack Developer',
    company: 'Shopperbeats India Private Limited',
    location: 'Gurugram, India',
    period: 'Jul 2026 – Present',
    current: true,
    summary:
      'Owning React.js modules of an enterprise e-commerce + ERP platform used by an Australia-based retail business, across order, pricing, finance and master-data workflows.',
    stack: [
      'React.js',
      'Redux Toolkit',
      'Material UI',
      'Tailwind CSS',
      'Python',
      'Django REST Framework',
      'PostgreSQL',
    ],
    points: [
      'Develop and maintain React.js modules covering order, pricing, finance and master-data workflows.',
      'Build responsive, reusable UI components with Material UI, Tailwind CSS, React Hooks and Redux Toolkit, cutting duplicate markup across create and update screens.',
      'Develop backend functionality and REST APIs using Python, Django and Django REST Framework, including serializers, request validation and structured error responses.',
      'Implement dropdown and lookup APIs, multi-criteria Apply Filter functionality and paginated data grids for high-volume operational screens.',
      'Deliver CSV import and export workflows for bulk order and master-data operations, with row-level validation and clear error reporting to the user.',
      'Write and tune PostgreSQL queries and relational joins that drive reporting tiles and detail panels.',
      'Own frontend–backend integration end to end: loading and error states, form validation, and business rules enforced in the UI.',
      'Collaborate in an Agile team with Git-based branching, peer code reviews and modular, maintainable component design.',
    ],
  },
  {
    id: 'coral',
    role: 'Software Engineer – Full Stack Developer',
    company: 'Coral Telecom Ltd',
    location: 'Noida, India',
    period: 'Jul 2022 – Jul 2026',
    current: false,
    summary:
      'Built and maintained mission-critical enterprise products on a React.js frontend with Java Spring Boot services, including real-time dispatch and communication systems.',
    stack: [
      'React.js',
      'Material UI',
      'Redux Toolkit',
      'Context API',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'WebSocket',
    ],
    points: [
      'Developed and maintained scalable enterprise web applications using a React.js frontend and Java Spring Boot backend services.',
      'Built a reusable UI component set and responsive dashboards with Material UI, Tailwind CSS, React Hooks, Redux Toolkit and Context API, keeping screens consistent across modules.',
      'Integrated secure REST APIs and implemented JWT authentication, authorization and role-based access flows for multiple user types.',
      'Developed backend services and RESTful APIs in Spring Boot following a layered controller–service–repository architecture.',
      'Designed and optimized PostgreSQL queries and database interactions for data-intensive enterprise screens.',
      'Implemented WebSocket-based real-time communication and in-app notifications for live operational updates.',
      'Improved frontend performance using lazy loading, code splitting, memoized components and optimized re-rendering.',
      'Participated in Agile/Scrum ceremonies, peer code reviews, debugging, release testing and production support.',
    ],
  },
];

export const projects = [
  {
    id: 'commerce-core',
    name: 'CommerceCore',
    subtitle: 'Unified E-Commerce & ERP Platform',
    company: 'Shopperbeats India Private Limited',
    period: '2026 – Present',
    category: 'ERP / E-Commerce',
    featured: true,
    accent: ['#6366F1', '#22D3EE'],
    icon: 'storefront',
    blurb:
      'Enterprise platform combining storefront operations and back-office ERP for an Australia-based retail business — orders, pricing, finance and master data in one console.',
    tech: [
      'React.js',
      'Redux Toolkit',
      'Material UI',
      'Tailwind CSS',
      'Python',
      'Django REST Framework',
      'PostgreSQL',
    ],
    highlights: [
      'Order, pricing, finance and master-data modules shipped end to end',
      'Multi-criteria Apply Filter and paginated data grids on high-volume screens',
      'CSV import/export with row-level validation and readable error reporting',
    ],
    featureGroups: [
      {
        title: 'Order Management',
        items: [
          'Create, edit, split and cancel orders with full status lifecycle tracking',
          'Multi-channel / marketplace order ingestion and reconciliation',
          'Purchase order creation with vendor lookup and line-item editing',
          'Order detail panel with shipment, payment and audit history',
        ],
      },
      {
        title: 'Pricing & Master Data',
        items: [
          'Customer- and channel-specific price lists with effective dates',
          'Product, vendor and customer master screens with inline validation',
          'Dropdown and lookup APIs backing dependent, cascading selects',
          'Bulk master-data updates through CSV import with a dry-run preview',
        ],
      },
      {
        title: 'Finance & Reporting',
        items: [
          'P&L and marketplace settlement views built on tuned PostgreSQL joins',
          'Reporting tiles with drill-down into the underlying transaction rows',
          'Team, currency and date-range filtering behind an All Filters expander',
          'Export of any filtered grid to CSV or Excel for finance teams',
        ],
      },
      {
        title: 'Platform & UX',
        items: [
          'Role-based access control driving menus, routes and field-level permissions',
          'JWT authentication with refresh handling and protected routes',
          'Reusable form, table, filter and dialog components shared by every module',
          'Consistent loading skeletons, empty states and error boundaries',
          'Responsive layout that holds up on laptop and tablet widths',
        ],
      },
    ],
    impact: [
      'Cut duplicate markup across create/update screens with a shared component set',
      'Bulk CSV flows replaced manual row-by-row data entry for operations staff',
      'Server-side pagination and filtering kept data-heavy grids responsive',
    ],
  },
  {
    id: 'dispatch-ops',
    name: 'DispatchOps Console',
    subtitle: 'Mission-Critical Dispatcher & Workforce Console',
    company: 'Coral Telecom Ltd',
    period: '2024 – 2026',
    category: 'Mission-Critical',
    featured: true,
    accent: ['#F97316', '#F43F5E'],
    icon: 'dispatch',
    blurb:
      'Enterprise console for technician scheduling and workforce management, with drag-and-drop dispatch boards and live technician tracking over large datasets.',
    tech: ['JavaScript', 'React.js', 'Redux', 'Material UI', 'Spring Boot', 'PostgreSQL', 'WebSocket'],
    highlights: [
      'Drag-and-drop scheduling across technicians and time slots',
      'Live technician tracking through real-time APIs behind role-based access',
      'Rendering tuned for data-heavy dashboards and large job datasets',
    ],
    featureGroups: [
      {
        title: 'Scheduling & Dispatch',
        items: [
          'Drag-and-drop assignment of jobs onto a technician and time-slot board',
          'Availability, skill and certification matching before assignment',
          'Proximity-aware suggestions to reduce travel between jobs',
          'Bulk reassignment and rescheduling with conflict detection',
        ],
      },
      {
        title: 'Real-Time Operations',
        items: [
          'Live technician location and status over WebSocket channels',
          'Job status board updating without a page refresh',
          'In-app notifications and alerts for SLA risk and escalations',
          'Activity timeline per job: assigned, en route, on site, closed',
        ],
      },
      {
        title: 'Dashboards & Access',
        items: [
          'Interactive dashboards over large technician and job datasets',
          'Role-based views for dispatcher, supervisor and field roles',
          'Filterable, paginated job queues with saved filter presets',
          'Exportable daily dispatch and utilisation reports',
        ],
      },
    ],
    impact: [
      'Replaced spreadsheet-driven dispatch with a single operational console',
      'Memoized components and tuned rendering kept large boards smooth',
      'Real-time updates removed the manual refresh loop for dispatchers',
    ],
  },
  {
    id: 'connect-hub',
    name: 'ConnectHub',
    subtitle: 'Unified Communication System',
    company: 'Coral Telecom Ltd',
    period: '2023 – 2025',
    category: 'Real-Time',
    featured: false,
    accent: ['#0EA5E9', '#14B8A6'],
    icon: 'forum',
    blurb:
      'Enterprise communication platform supporting voice, messaging and collaboration workflows, built on reusable React components and secure REST services.',
    tech: ['React.js', 'Spring Boot', 'REST APIs', 'WebSocket', 'Material UI'],
    highlights: [
      'Voice, messaging and collaboration workflows in one interface',
      'WebSocket-based real-time notifications and presence',
      'Reusable React component set shared across communication modules',
    ],
    featureGroups: [
      {
        title: 'Communication',
        items: [
          'Voice call controls with call logs and history search',
          'One-to-one and group messaging threads',
          'Presence and availability indicators across the directory',
          'Contact directory with search, grouping and favourites',
        ],
      },
      {
        title: 'Real-Time Layer',
        items: [
          'WebSocket connections with reconnect and backoff handling',
          'In-app notification centre with unread counts and badges',
          'Live status propagation without polling the backend',
        ],
      },
      {
        title: 'Platform',
        items: [
          'Secure REST API integration with JWT-backed sessions',
          'Role-based feature gating for different user types',
          'Shared component library keeping modules visually consistent',
        ],
      },
    ],
    impact: [
      'Improved overall application responsiveness across communication screens',
      'Shared components reduced rework when new modules were added',
    ],
  },
  {
    id: 'secure-confer',
    name: 'SecureConfer',
    subtitle: 'Real-Time Conferencing Solution (BEL)',
    company: 'Coral Telecom Ltd',
    period: '2022 – 2024',
    category: 'Real-Time',
    featured: false,
    accent: ['#8B5CF6', '#EC4899'],
    icon: 'videocam',
    blurb:
      'Secure conferencing platform for enterprise and defence-sector communication, covering conference management, participant control and backend performance.',
    tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    highlights: [
      'Conference management and participant modules designed end to end',
      'React frontend wired to secure Spring Boot APIs',
      'PostgreSQL tuning for stability and production reliability',
    ],
    featureGroups: [
      {
        title: 'Conference Management',
        items: [
          'Scheduled and ad-hoc conference creation with participant lists',
          'Moderator controls: admit, mute, remove and promote participants',
          'Conference templates for recurring operational briefings',
          'Session history with duration and participation records',
        ],
      },
      {
        title: 'Security & Reliability',
        items: [
          'Authenticated access with role-based moderator privileges',
          'Hardened API integration suited to defence-sector deployments',
          'Optimized PostgreSQL queries for session and participant data',
          'Stability fixes driven by production support feedback',
        ],
      },
    ],
    impact: [
      'Improved application stability and production reliability',
      'Faster session and participant queries after index and join tuning',
    ],
  },
  {
    id: 'ledger-lens',
    name: 'LedgerLens',
    subtitle: 'Finance, P&L & Settlement Module',
    company: 'Shopperbeats India Private Limited',
    period: '2026 – Present',
    category: 'ERP / E-Commerce',
    featured: false,
    accent: ['#10B981', '#84CC16'],
    icon: 'analytics',
    blurb:
      'The finance surface of the ERP platform: marketplace settlements, P&L reporting and bulk financial data import, backed by tuned PostgreSQL aggregations.',
    tech: ['React.js', 'Material UI', 'Django REST Framework', 'PostgreSQL'],
    highlights: [
      'P&L and settlement reporting with drill-down detail panels',
      'Bulk finance data import with per-row validation and error reports',
      'Composable filter bar with team, currency and date-range controls',
    ],
    featureGroups: [
      {
        title: 'Reporting',
        items: [
          'Profit and loss views aggregated by day, week and month',
          'Marketplace-wise revenue, fee and settlement breakdowns',
          'Summary tiles that drill into the transactions behind the number',
          'Configurable page sizes for very large result sets',
        ],
      },
      {
        title: 'Data Operations',
        items: [
          'Excel and CSV import of marketplace settlement files',
          'Row-level validation with a downloadable error report',
          'Export of any filtered view for finance reconciliation',
          'Audit trail of imports: who, when, and what changed',
        ],
      },
    ],
    impact: [
      'Finance reconciliation moved from manual spreadsheets into the platform',
      'Query tuning kept month-long aggregations fast on production volumes',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Dr. Rammanohar Lohia Avadh University, Ayodhya',
    period: 'Aug 2020 – Jul 2022',
    score: '72%',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Dr. Rammanohar Lohia Avadh University, Ayodhya',
    period: 'Aug 2017 – Jul 2020',
    score: '61%',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
