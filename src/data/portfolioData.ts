import { ProjectItem } from '../types';
import avatarImg from '../assets/images/avatar_cyber_operator_1790173088555.jpg';
import heroBgImg from '../assets/images/hero_cyber_bg_1790175399231.jpg';
import socBgImg from '../assets/images/security_soc_bg_1790175414378.jpg';
import serverGridBgImg from '../assets/images/server_grid_bg_1790175426206.jpg';
import labImg from '../assets/images/systems_command_deck_1790282928557.jpg';
import sandboxImg from '../assets/images/project_cyber_sandbox_1790173111934.jpg';
import nairobiImg from '../assets/images/hero_cyberpunk_nairobi_1790173101462.jpg';

export const OPERATOR_PROFILE = {
  name: 'Joshua Muli',
  handle: 'muli@systems-edge',
  title: 'Software Developer & Data Enthusiast',
  location: 'Nairobi, Kenya',
  phoneDisplay: '+254 115 829 872',
  phoneRaw: '0115829872',
  whatsappUrl:
    'https://wa.me/254115829872?text=Hi%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project.',
  headlineBio: 'I build secure software, work with data, follow the markets and play the piano.',
  introParagraphs: [
    "I'm a tech professional and enthusiast working across data science, DevOps, cybersecurity and software development, with skills in machine learning and blockchain. I'm also passionate about finance, business and music.",
  ],
  email: 'jmuli0237@gmail.com',
  github: 'https://github.com/jmuli',
  linkedin: 'https://linkedin.com/in/joshuamuli',
  pgpKeyId: '0x4E2A89B17F039C24',
  pgpShortFingerprint: '4E2A 89B1 7F03 9C24 D83A  5E12 33F9 A04B 918C 2E70',
  avatarImage: avatarImg,
  heroImage: heroBgImg,
  socBgImage: socBgImg,
  serverGridBgImage: serverGridBgImg,
  labImage: labImg,
  sandboxImage: sandboxImg,
};

// 6 Core Focus Areas for Home Page Grid
export interface HomeCapability {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export const HOME_CAPABILITIES: HomeCapability[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Wireshark, Nmap, Burp Suite and Metasploit.',
    badge: 'Security',
  },
  {
    id: 'devops',
    title: 'DevOps & Packaging',
    description: 'Git, GitHub Actions, Docker, Kubernetes, Linux, Debian packaging and AppImage.',
    badge: 'DevOps',
  },
  {
    id: 'fullstack',
    title: 'Software Development',
    description:
      'Rust, Python, JavaScript, TypeScript, SQL, Bash, React, Tauri, Node.js and FastAPI.',
    badge: 'Development',
  },
  {
    id: 'datascience',
    title: 'Data Science & Machine Learning',
    description: 'pandas, NumPy, scikit-learn, TensorFlow, PyTorch and Jupyter.',
    badge: 'Data & ML',
  },
  {
    id: 'finance',
    title: 'Blockchain & Finance',
    description:
      'Ethereum, Hardhat, Web3.js, investment banking, stocks and shares, real estate, accounting and portfolio management.',
    badge: 'Finance & Web3',
  },
  {
    id: 'desktop',
    title: 'Business & Music',
    description: 'Business and entrepreneurship, and playing the piano.',
    badge: 'Interests',
  },
];

export interface CapabilityGroup {
  id: string;
  category: string;
  tagline: string;
  skills: { name: string; detail: string }[];
}

// Merged Capabilities Matrix (existing entries preserved + new entries merged without duplicates)
export const TECHNICAL_CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    tagline: 'Programming and scripting languages.',
    skills: [
      {
        name: 'Rust',
        detail:
          'Memory-safe systems programming, native IPC commands, typed data parsing, and low-level CLI utilities',
      },
      {
        name: 'Python',
        detail:
          'Data analysis pipelines, machine learning scripts, data cleaning, and RESTful microservices',
      },
      {
        name: 'JavaScript',
        detail:
          'Modern ES6+ development, asynchronous patterns, DOM architecture, and modular libraries',
      },
      {
        name: 'TypeScript',
        detail: 'Strict type safety, typed API contracts, generics, and large-scale refactoring',
      },
      { name: 'SQL', detail: 'Structured query language for relational data' },
      {
        name: 'Bash',
        detail:
          'POSIX-compliant shell scripting, idempotent host provisioning, and build automation',
      },
      { name: 'Solidity', detail: 'Smart contract programming language' },
    ],
  },
  {
    id: 'frameworks-libraries',
    category: 'Frameworks & Libraries',
    tagline: 'Application frameworks, libraries and backend components.',
    skills: [
      {
        name: 'React',
        detail:
          'Component composition, reactive state flow, custom hooks, and performance-conscious dark-mode UI',
      },
      {
        name: 'Tauri',
        detail: 'Application architecture for desktop apps built with Rust and web frontends',
      },
      {
        name: 'Node.js',
        detail:
          'Event-driven runtime services, RESTful API design, middleware pipelines, and input sanitization',
      },
      { name: 'FastAPI', detail: 'Python web framework for building APIs' },
      {
        name: 'Next.js',
        detail:
          'Server-side rendering, API route handlers, optimized asset pipelines, and SSR/SSG patterns',
      },
      {
        name: 'MongoDB',
        detail:
          'Document schema modeling, aggregation pipelines, indexed collections, and data persistence',
      },
      {
        name: 'REST APIs',
        detail:
          'Strict JSON contracts, endpoint versioning, rate-limiting, and error-handling middlewares',
      },
      {
        name: 'JWT Authentication',
        detail:
          'Stateless token signing, role-based access control (RBAC), and protected route guards',
      },
      {
        name: 'Real-Time Telemetry',
        detail:
          'Host performance event streams, lightweight socket communications, and low-latency UI charts',
      },
      {
        name: 'Data Dashboards',
        detail:
          'Responsive analytics dashboards, high-density metric grids, and client-side filter bars',
      },
    ],
  },
  {
    id: 'datascience-ml',
    category: 'Data Science & Machine Learning',
    tagline: 'Data analysis, notebooks and machine-learning libraries.',
    skills: [
      {
        name: 'pandas',
        detail:
          'High-performance dataframe manipulation, indexing, exploratory data analysis, and schema structuring',
      },
      {
        name: 'NumPy',
        detail:
          'Vectorized array calculations, matrix operations, statistical measures, and linear algebra',
      },
      {
        name: 'scikit-learn',
        detail:
          'Supervised and unsupervised models: classification, regression, clustering, and cross-validation',
      },
      { name: 'TensorFlow', detail: 'Machine learning and deep learning library' },
      { name: 'PyTorch', detail: 'Machine learning and deep learning framework' },
      { name: 'Jupyter', detail: 'Interactive notebooks for data analysis and experimentation' },
      {
        name: 'Machine Learning',
        detail:
          'Feature engineering, baseline validation, hyperparameter tuning, and model evaluation metrics',
      },
      {
        name: 'Data Visualization',
        detail: 'Interactive charting, dashboard representations, and clear reporting',
      },
      {
        name: 'Exploratory Data Analysis',
        detail:
          'Uncovering distributions, correlation structures, outlier identification, and clean feature synthesis',
      },
      {
        name: 'Time-Series Analysis',
        detail: 'Trend decomposition, moving averages, stationarity checks, and forecasting',
      },
      {
        name: 'Model Evaluation',
        detail:
          'Precision/recall, ROC-AUC curves, RMSE, mean absolute errors, and residual analysis',
      },
    ],
  },
  {
    id: 'devops-packaging',
    category: 'DevOps & Packaging',
    tagline: 'Version control, CI/CD, containers, Linux and application packaging.',
    skills: [
      {
        name: 'Git',
        detail:
          'Branch protection, structured semantic commits, PGP commit verification, and repository hygiene',
      },
      { name: 'GitHub Actions', detail: 'CI/CD workflow automation on GitHub' },
      {
        name: 'Docker',
        detail:
          'Multi-stage Dockerfiles, minimal base images, compose stacks, and network isolation',
      },
      { name: 'Kubernetes', detail: 'Container orchestration' },
      {
        name: 'Linux',
        detail:
          'Debian/Ubuntu administration, user privileges, systemd services, and kernel configuration',
      },
      { name: 'Debian packaging', detail: 'Building and distributing .deb packages' },
      { name: 'AppImage', detail: 'Portable Linux application packaging' },
      {
        name: 'Kali Linux',
        detail: 'Security testing environment configuration and customized setups',
      },
      {
        name: 'System Diagnostics',
        detail: 'Real-time CPU/RAM/I/O telemetry, network socket audits, and process inspection',
      },
      { name: 'Live ISO Builds', detail: 'Debian live-build pipelines and bootable ISO images' },
    ],
  },
  {
    id: 'cybersecurity',
    category: 'Cybersecurity',
    tagline: 'Security tools and testing.',
    skills: [
      { name: 'Wireshark', detail: 'Network protocol analyzer' },
      { name: 'Nmap', detail: 'Network scanning and discovery tool' },
      { name: 'Burp Suite', detail: 'Web application security testing toolkit' },
      { name: 'Metasploit', detail: 'Penetration testing framework' },
      {
        name: 'Security Tooling',
        detail:
          'Defensive tooling concepts, network traffic monitoring, port scanning diagnostics, and vulnerability baselines',
      },
    ],
  },
  {
    id: 'blockchain',
    category: 'Blockchain',
    tagline: 'Smart contracts and decentralised application tooling.',
    skills: [
      { name: 'Ethereum', detail: 'Blockchain platform for smart contracts' },
      { name: 'Hardhat', detail: 'Ethereum development environment' },
      { name: 'Web3.js', detail: 'JavaScript library for interacting with Ethereum' },
    ],
  },
  {
    id: 'finance-accounting',
    category: 'Finance & Accounting',
    tagline: 'Interests in finance, markets, real estate and accounting.',
    skills: [
      { name: 'Investment banking', detail: 'Area of interest' },
      { name: 'Stocks and shares', detail: 'Historical market data analysis and area of interest' },
      { name: 'Real estate', detail: 'Property insights and area of interest' },
      { name: 'Accounting', detail: 'Area of interest' },
      { name: 'Portfolio management', detail: 'Area of interest' },
      {
        name: 'Financial Data Analysis',
        detail:
          'Computing asset returns, volatility measures, drawdown metrics, and portfolio risk calculations',
      },
      {
        name: 'Banking Workflows',
        detail:
          'Transaction classification, spending category breakdowns, balance reconciliations, and cash-flow tracking',
      },
      {
        name: 'Payment Systems',
        detail: 'Callback verification and asynchronous webhook endpoints',
      },
      {
        name: 'Market Research',
        detail:
          'Structured data gathering, industry benchmark tracking, and decision-support models',
      },
    ],
  },
  {
    id: 'business',
    category: 'Business',
    tagline: 'Interests in business and entrepreneurship.',
    skills: [
      { name: 'Business and entrepreneurship', detail: 'Area of interest' },
      {
        name: 'Business Dashboards',
        detail:
          'Role-based KPI visibility, transactional summaries, reporting, and filterable data tables',
      },
    ],
  },
  {
    id: 'music',
    category: 'Music',
    tagline: 'Musician.',
    skills: [{ name: 'Piano', detail: 'Primary instrument' }],
  },
];

// Projects: Completed (3) and Upcoming (1)
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'sentinel-001',
    title: 'Sentinel 001',
    category: 'tauri',
    badge: 'Rust · Tauri · React · Linux',
    status: 'Completed',
    image: heroBgImg,
    shortDesc:
      'A desktop launcher built with Rust, Tauri and React, packaged as a Debian package and an AppImage.',
    fullDesc:
      'A desktop launcher built with Rust, Tauri and React, packaged as a Debian package and an AppImage.',
    tags: ['Rust', 'Tauri', 'React', 'Linux'],
    githubUrl: 'https://github.com/sentinel-muli/sentinel001.git',
    bentoSpan: 'lg:col-span-2',
  },
  {
    id: 'citadel',
    title: 'Citadel',
    category: 'tauri',
    badge: 'Rust · Tauri · React',
    status: 'Completed',
    image: labImg,
    shortDesc:
      'A portable workspace environment for cybersecurity, DevOps, data science and software development.',
    fullDesc:
      'A portable workspace environment for cybersecurity, DevOps, data science and software development.',
    tags: ['Rust', 'Tauri', 'React'],
    githubUrl: 'https://github.com/sentinel-muli/citadel.git',
    bentoSpan: 'col-span-1',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'web',
    badge: 'React',
    status: 'Completed',
    image: sandboxImg,
    shortDesc: 'This site: a home for my work, skills and interests, built with React.',
    fullDesc: 'This site: a home for my work, skills and interests, built with React.',
    tags: ['React'],
    githubUrl: 'https://github.com/sentinel-muli/portfolio.git',
    bentoSpan: 'col-span-1',
  },
  {
    id: 'investment-agent',
    title: 'Investment Agent',
    category: 'finance',
    badge: 'Machine Learning · Finance',
    status: 'Upcoming',
    image: socBgImg,
    shortDesc:
      'A planned model or agent to support portfolio management and investing. Note: This is a personal project and not financial advice.',
    fullDesc:
      'A planned model or agent to support portfolio management and investing. Note: This is a personal project and not financial advice.',
    tags: ['Machine Learning', 'Finance'],
    bentoSpan: 'col-span-1',
  },
];

// Labs Section Data: LAB-01 through LAB-05
export interface LabEntry {
  id: string;
  code: string;
  title: string;
  status: 'Active Development' | 'In Progress' | 'Ongoing';
  description: string;
  keyPoints: string[];
  tags: string[];
  disclaimer?: string;
}

export const LAB_ENTRIES: LabEntry[] = [
  {
    id: 'lab-01',
    code: 'LAB-01',
    title: 'ORION Desktop Environment',
    status: 'Active Development',
    description:
      'ORION is a custom desktop environment and portable workspace for cybersecurity, DevOps, data science, and engineering work. It is built with Tauri v2, React, and a Rust system layer. The project explores how a modern Linux workspace can combine live host diagnostics, terminal access, project tooling, and a permissioned AI-assisted control layer without sacrificing security or performance.',
    keyPoints: [
      'Custom cyberpunk-inspired desktop shell',
      'God’s Eye intelligence and telemetry panel',
      'Embedded terminal and developer workspace concepts',
      'Rust/Tauri command layer for controlled system interaction',
      'Local AI assistant architecture with confirmation gates',
      'Designed for a Kali-based portable Linux environment',
    ],
    tags: [
      'Rust',
      'Tauri v2',
      'React',
      'Next.js',
      'TypeScript',
      'Linux',
      'Ollama',
      'System Diagnostics',
    ],
  },
  {
    id: 'lab-02',
    code: 'LAB-02',
    title: 'Custom Kali Live ISO',
    status: 'In Progress',
    description:
      'A custom Kali Linux live image designed as a portable base for security research, software development, DevOps, and data science work. The goal is a reproducible environment that can boot from removable media while carrying a tailored desktop, developer toolchain, and ORION workspace.',
    keyPoints: [
      'Reproducible Kali Live ISO build workflow',
      'Lightweight, performance-conscious desktop configuration',
      'Developer, container, and security tooling',
      'ORION desktop workspace integration',
      'Virtual-machine testing before physical deployment',
    ],
    tags: ['Kali Linux', 'Debian live-build', 'Linux', 'Bash', 'Docker', 'Rust', 'Tauri', 'QEMU'],
  },
  {
    id: 'lab-03',
    code: 'LAB-03',
    title: 'Data Science & Financial Intelligence',
    status: 'Active Development',
    description:
      'A lab for exploring how data science and machine learning can support better financial and business decisions. Projects focus on Python-based analysis, market data, banking-style transaction workflows, real-estate insights, and clear visual reporting.',
    keyPoints: [
      'Financial data cleaning, analysis, and visualization',
      'Stock and share market exploration using historical data',
      'Time-series analysis and trend visualization',
      'Machine-learning models for classification, regression, and forecasting',
      'Banking and payment-data dashboards',
      'Real-estate market analysis and pricing insights',
    ],
    tags: [
      'Python',
      'Pandas',
      'NumPy',
      'scikit-learn',
      'Plotly',
      'Streamlit',
      'FastAPI',
      'MongoDB',
      'Docker',
    ],
    disclaimer:
      'Models and market insights are exploratory and educational. They are not financial advice.',
  },
  {
    id: 'lab-04',
    code: 'LAB-04',
    title: 'God’s Eye Intelligence Panel',
    status: 'Active Development',
    description:
      'God’s Eye is ORION’s operational intelligence interface. It surfaces meaningful system state — processes, resources, network activity, and security-relevant diagnostics — in a focused console.',
    keyPoints: [
      'Live system telemetry',
      'Embedded terminal integration',
      'Assistant connected to real system context',
      'Permissioned and auditable system actions',
      'Restrained dark-blue, terminal-inspired interface',
    ],
    tags: ['Tauri', 'Rust', 'Next.js', 'TypeScript', 'Linux', 'Ollama', 'Tailwind CSS'],
  },
  {
    id: 'lab-05',
    code: 'LAB-05',
    title: 'Secure Full-Stack Application Lab',
    status: 'Ongoing',
    description:
      'A continuing lab for building production-oriented web applications with authentication, role-based dashboards, API design, and payment callback flows.',
    keyPoints: [
      'JWT authentication and role-based access control',
      'React dashboards and Node.js REST APIs',
      'MongoDB data modeling',
      'M-Pesa-style payment and callback workflows',
      'Docker-based development and deployment workflows',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Docker', 'Git'],
  },
];

export const PGP_PUBLIC_KEY = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Version: OpenPGP.js v5.11.0
Comment: Joshua Muli <jmuli0237@gmail.com> (Software Developer & Data Enthusiast)

mQGNBF+d9vIBEAC2u8pA9qR8hX1nFv...[CRYPTO-VERIFIED-TRUNCATED]...
w1kL9mZaOpQrStUvWxYz0123456789AbCdEfGhIjKlMnOpQrStUvWxYzAbCd
EfGhIjKlMnOpQrStUvWxYz0123456789AbCdEfGhIjKlMnOpQrStUvWxYz==
=8k9L
-----END PGP PUBLIC KEY BLOCK-----`;
