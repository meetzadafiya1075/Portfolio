/**
 * Meet Dilipbhai Zadafiya — Centralized portfolio data.
 * Grounded directly in your resume (23BCE384_Meet Zadafiya.pdf) and project links.
 */

export const siteConfig = {
  name: 'Meet Zadafiya',
  fullName: 'Meet Dilipbhai Zadafiya',
  initials: 'MZ',
  role: 'Full-Stack Developer · AI & Data',
  headline: 'Building full-stack products powered by AI & data.',
  tagline:
    'Computer Science undergraduate crafting scalable REST APIs, RAG-powered chatbots, and data-driven applications—turning complex workflows into clean, reliable software.',
  availability: 'Open to Internships & Full-Time Roles',
  location: 'Surat, Gujarat, India',
  timezone: 'IST (UTC+5:30)',
  phone: '+91-9265114561',
  phoneHref: 'tel:+919265114561',
  email: 'meet.zadafiya1075@gmail.com',
  avatarUrl: '/profile.png',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Meet_Zadafiya_Resume.pdf',
  socials: {
    github: 'https://github.com/meetzadafiya1075',
    githubHandle: 'github.com/meetzadafiya1075',
    linkedin: 'https://www.linkedin.com/in/meet-zadafiya-4b8504292/',
    linkedinHandle: 'in/meet-zadafiya-4b8504292',
    email: 'mailto:meet.zadafiya1075@gmail.com',
  },
  quickFacts: [
    { label: 'Full Name', value: 'Meet Dilipbhai Zadafiya' },
    { label: 'Education', value: 'B.Tech CSE · Nirma University' },
    { label: 'CGPA', value: '8.65 / 10 (2023–2027)' },
    { label: 'Location', value: 'Surat, Gujarat, India' },
    { label: 'Focus', value: 'Full-Stack · AI · Data' },
    { label: 'Status', value: 'Open to Internships & Full-Time' },
  ],
  stats: [
    { value: '8.65', label: 'CGPA @ Nirma Univ.' },
    { value: '920+', label: 'DSA Problems Solved' },
    { value: '1523', label: 'Codeforces Max Rating' },
    { value: '3', label: 'Google & AWS Certs' },
  ],
  codeSnapshot: {
    name: 'Meet Zadafiya',
    role: 'Full-Stack & AI Engineer',
    focus: ['Full-Stack', 'RAG', 'Data'],
    location: 'Surat, India',
    openTo: 'Intern & Full-Time',
  },
};

export const aboutContent = {
  eyebrow: 'About',
  title: 'Engineering scalable web systems, intelligent assistants, and insights from data.',
  paragraphs: [
    "I'm Meet Dilipbhai Zadafiya, a results-driven Computer Science undergraduate at Nirma University (CGPA: 8.65) based in Surat, Gujarat, India. I specialize in full-stack web development, backend architecture, and practical AI integration.",
    'I enjoy taking products end to end—from designing secure REST APIs and relational or document databases to building responsive React/Next.js interfaces and deploying RAG-based chatbots powered by LangChain, ChromaDB, and Groq API.',
    'Alongside web and AI engineering, I work with Python, Scikit-learn, KNIME, and Tableau for data analysis and predictive modeling. With 920+ competitive programming problems solved across LeetCode and Codeforces, I bring strong problem-solving fundamentals to every codebase.',
  ],
  principles: [
    {
      title: 'Full-Stack Reliability',
      description: 'Clean REST APIs, role-based access control, JWT security, and responsive UIs.',
    },
    {
      title: 'Practical AI & RAG',
      description: 'Vector search and LLM chatbots grounded in real application data for instant answers.',
    },
    {
      title: 'Data-Driven Thinking',
      description: 'Turning raw datasets into predictive models and clear, actionable dashboards.',
    },
  ],
};

export const projectCategories = ['All', 'Full-Stack', 'AI & RAG', 'Data & ML', 'Hardware'];

export const projects = [
  {
    id: 'medi-bridge',
    title: 'Medi-Bridge',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'Full-stack healthcare referral platform streamlining patient transfers, QR-based medical record retrieval, and real-time referral tracking across facilities.',
    description:
      'Designed and built a complete healthcare referral platform to eliminate friction during patient transfers between clinics and hospitals. Facilities can generate unique referral IDs, retrieve patient records instantly via QR codes, coordinate appointments, and receive automated SMS updates via Twilio.',
    highlights: [
      'Engineered QR-based patient record retrieval with unique referral IDs and real-time transfer status tracking.',
      'Integrated automated Twilio SMS notifications to keep patients and care teams informed at every handoff.',
      'Implemented role-based access control (RBAC), appointment scheduling, and analytics dashboards for continuity of care.',
    ],
    metrics: [
      { label: 'Record Access', value: 'QR Scan' },
      { label: 'Alerts', value: 'Twilio SMS' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Twilio', 'REST APIs'],
    liveUrl: 'https://medi-bridge-fawn.vercel.app/',
    repoUrl: 'https://github.com/meetzadafiya1075/MediBridge',
    accent: 'from-emerald-500/20 via-teal-400/10 to-sky-500/20',
    motif: 'medical',
  },
  {
    id: 'diamond-door-erp',
    title: 'Diamond-Door ERP',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'Role-based Enterprise Resource Planning system digitizing diamond manufacturing workflows from rough stones to polished inventory.',
    description:
      'Architected a domain-specific ERP platform tailored for the diamond manufacturing industry. The application tracks inventory across multiple production stages, enforces strict role-based workflows, and manages high-resolution media assets cleanly in the cloud.',
    highlights: [
      'Built role-based access and multi-stage inventory tracking from rough acquisition to polished output.',
      'Designed secure Django REST Framework APIs backed by PostgreSQL with Cloudinary asset storage.',
      'Deployed the full-stack production architecture seamlessly across Vercel and Render.',
    ],
    metrics: [
      { label: 'Period', value: 'Jan–Apr 26' },
      { label: 'Access Model', value: 'Role-Based' },
      { label: 'Hosting', value: 'Vercel+Render' },
    ],
    stack: ['Next.js', 'Django REST Framework', 'PostgreSQL', 'Cloudinary', 'Vercel', 'Render'],
    liveUrl: 'https://diamonddoor.vercel.app/',
    repoUrl: 'https://github.com/meetzadafiya1075/diamond-business-management',
    accent: 'from-sky-500/25 via-indigo-400/10 to-cyan-500/20',
    motif: 'diamond',
  },
  {
    id: 'ai-ecommerce-garmentstore',
    title: 'AI-Driven E-Commerce Platform',
    category: 'AI & RAG',
    year: '2026',
    featured: true,
    summary:
      'MERN e-commerce store featuring 20+ REST APIs, Razorpay checkout, and a RAG-based AI shopping assistant powered by ChromaDB and Groq API.',
    description:
      'Built during my Full-Stack Developer Internship at Planicsdev Infotech LLP. Combines a complete production e-commerce architecture with a conversational RAG shopping assistant that understands natural-language queries and delivers real-time semantic product recommendations.',
    highlights: [
      'Engineered 20+ secure REST API endpoints covering auth, catalog, cart, wishlist, orders, payments, and admin tools.',
      'Integrated JWT authentication, administrative dashboards, and secure Razorpay payment processing.',
      'Architected a RAG chatbot using React.js, LangChain, ChromaDB vector search, and Groq API for contextual product discovery.',
    ],
    metrics: [
      { label: 'REST APIs', value: '20+' },
      { label: 'Vector DB', value: 'ChromaDB' },
      { label: 'Payments', value: 'Razorpay' },
    ],
    stack: ['MERN', 'React.js', 'Node.js', 'LangChain', 'ChromaDB', 'Groq API', 'Razorpay'],
    liveUrl: 'https://garmentstore.vercel.app/',
    repoUrl: 'https://github.com/meetzadafiya1075/garmentstore',
    accent: 'from-indigo-500/25 via-violet-500/10 to-sky-500/20',
    motif: 'chat',
  },
  {
    id: 'road-accident-data-analysis',
    title: 'Road Accident Data Analysis',
    category: 'Data & ML',
    year: '2025',
    featured: false,
    summary:
      'Processed 660,000+ UK road accident records using Python and KNIME to build severity prediction models and interactive Tableau dashboards.',
    description:
      'End-to-end data analysis and machine learning project exploring high-risk road conditions across over 660,000 historical UK accident records. Combined rigorous preprocessing, severity modeling, and spatial visualization to highlight preventative safety insights.',
    highlights: [
      'Cleaned, transformed, and analyzed 660,000+ UK road accident records using Python and KNIME pipelines.',
      'Trained predictive models to classify accident severity and identify key high-risk contributing factors.',
      'Created interactive Tableau dashboards surfacing spatial hotspots and temporal risk patterns.',
    ],
    metrics: [
      { label: 'Records', value: '660K+' },
      { label: 'BI Tool', value: 'Tableau' },
      { label: 'Workflow', value: 'KNIME' },
    ],
    stack: ['Python', 'Tableau', 'KNIME', 'Machine Learning', 'Data Analysis'],
    liveUrl: null,
    repoUrl: 'https://github.com/meetzadafiya1075/Road-accident-data-analysis',
    accent: 'from-amber-500/20 via-orange-400/10 to-rose-500/15',
    motif: 'bars',
  },
  {
    id: 'adult-income-estimation',
    title: 'Adult Income Estimation',
    category: 'Data & ML',
    year: '2025',
    featured: false,
    summary:
      'Interactive Streamlit ML app comparing classification algorithms to predict income thresholds, achieving 87.22% accuracy with boosted Random Forest.',
    description:
      'Built a machine learning web application in Python and Streamlit that lets users enter demographic features and receive real-time income predictions alongside side-by-side model performance comparisons.',
    highlights: [
      'Evaluated multiple classification models including Logistic Regression, Decision Tree, and Random Forest with Boosting.',
      'Achieved the highest classification accuracy of 87.22% using Random Forest with Boosting.',
      'Shipped an intuitive Streamlit interface supporting real-time user inputs and model comparison charts.',
    ],
    metrics: [
      { label: 'Best Accuracy', value: '87.22%' },
      { label: 'Models Tested', value: '3+' },
      { label: 'UI Framework', value: 'Streamlit' },
    ],
    stack: ['Python', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
    liveUrl: null,
    repoUrl:
      'https://github.com/meetzadafiya1075/Adult-income-estimation-using-classification-algorithms',
    accent: 'from-violet-500/25 via-indigo-500/10 to-fuchsia-500/15',
    motif: 'terminal',
  },
  {
    id: 'car-rental-system',
    title: 'Car Rental System',
    category: 'Full-Stack',
    year: '2025',
    featured: false,
    summary:
      'Responsive SSR car rental web application featuring Google OAuth/local authentication, real-time rental cost calculation, and admin fleet management.',
    description:
      'Developed a full-stack server-side rendered booking platform for managing vehicle rentals end to end. Supports secure user login, dynamic fare estimation, booking workflows, and administrative fleet oversight with data export.',
    highlights: [
      'Implemented dual authentication supporting both Google OAuth and local email/password credentials.',
      'Built real-time rental cost calculation and streamlined booking flows across desktop and mobile.',
      'Added an admin dashboard for vehicle CRUD management and structured data export using SSR.',
    ],
    metrics: [
      { label: 'Auth', value: 'Google OAuth' },
      { label: 'Rendering', value: 'SSR / EJS' },
      { label: 'Database', value: 'MongoDB' },
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap'],
    liveUrl: null,
    repoUrl: 'https://github.com/meetzadafiya1075/Car-Rental-System',
    accent: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/15',
    motif: 'kanban',
  },
  {
    id: 'never-lost-remote',
    title: 'Never Lost Remote',
    category: 'Hardware',
    year: '2025',
    featured: false,
    summary:
      'Accessible RF-based remote retrieval prototype with glowing buttons and tactile shape differentiation designed for users with low vision.',
    description:
      'Human-centered hardware prototyping project combining embedded electronics with inclusive industrial design. Enables instant location of a misplaced remote via an RF-triggered buzzer alarm and reduces everyday navigational friction for visually impaired users.',
    highlights: [
      'Engineered an Arduino Uno + RF transmitter/receiver retrieval circuit triggering a built-in finder alarm.',
      'Designed glowing control buttons paired with distinct tactile shapes to support weak-vision accessibility.',
      'Focused on human-centered usability testing to simplify button identification without visual strain.',
    ],
    metrics: [
      { label: 'Controller', value: 'Arduino Uno' },
      { label: 'Signal', value: 'RF Module' },
      { label: 'Focus', value: 'Accessibility' },
    ],
    stack: ['Arduino Uno', 'RF Transmitter/Receiver', 'Human-Centered Design', 'Hardware Prototyping'],
    liveUrl: null,
    repoUrl: null,
    accent: 'from-teal-500/20 via-emerald-400/10 to-indigo-500/15',
    motif: 'hardware',
  },
];

export const timelineItems = [
  {
    id: 'exp-planicsdev',
    type: 'work',
    role: 'Full-Stack Developer Intern',
    organization: 'Planicsdev Infotech LLP',
    location: 'Surat, Gujarat',
    period: 'May 2026 — July 2026',
    link: {
      label: 'View Project on GitHub',
      url: 'https://github.com/meetzadafiya1075/garmentstore',
    },
    summary:
      'Built a production-ready MERN e-commerce platform and deployed an integrated RAG-based AI shopping assistant.',
    bullets: [
      'Engineered 20+ secure REST API endpoints using Node.js and Express.js covering authentication, product management, cart, wishlist, orders, payments, and admin operations.',
      'Developed a scalable MERN e-commerce platform with JWT authentication, administrative dashboards, and secure Razorpay payment integration.',
      'Architected and deployed a RAG-based AI shopping assistant using React.js, LangChain, ChromaDB, and Groq API for semantic product search and real-time recommendations.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'LangChain', 'ChromaDB', 'Groq API', 'Razorpay'],
  },
  {
    id: 'edu-nirma',
    type: 'education',
    role: 'B.Tech in Computer Science and Engineering',
    organization: 'Nirma University',
    location: 'Ahmedabad, Gujarat',
    period: '2023 — 2027',
    summary:
      'Undergraduate coursework and hands-on engineering focused on full-stack development, backend systems, databases, and AI/ML.',
    bullets: [
      'Current CGPA: 8.65 / 10.',
      "Winner — Coder's Hunt 2025, organized by the Computer Society of India (CSI), Nirma University.",
      'Solved 400+ problems on LeetCode and 520+ problems on Codeforces (Max Rating: 1523).',
    ],
    tags: ['CGPA: 8.65', 'DSA', 'System Design', 'Databases', 'AI / ML'],
  },
  {
    id: 'edu-ashadeep',
    type: 'education',
    role: 'Higher Secondary Certificate (HSC)',
    organization: 'Ashadeep Vidhyalaya 4',
    location: 'Surat, Gujarat',
    period: '2023',
    summary: 'Completed higher secondary education with strong distinction in science and mathematics.',
    bullets: [
      'HSC Board Examination: 99.24 Percentile.',
      'JEE Main: 95.65 Percentile.',
    ],
    tags: ['Board: 99.24 %ile', 'JEE Main: 95.65 %ile'],
  },
];

export const achievements = [
  {
    title: "Winner — Coder's Hunt 2025",
    issuer: 'Computer Society of India (CSI), Nirma University',
  },
];

export const codingProfiles = [
  {
    platform: 'LeetCode',
    stat: '400+ Problems Solved',
    detail: 'Consistent DSA & interview preparation',
  },
  {
    platform: 'Codeforces',
    stat: '520+ Solved · Max 1523',
    detail: 'Competitive programming & algorithmic contests',
  },
];

export const certifications = [
  { title: 'AI Fundamentals', issuer: 'Google' },
  { title: 'Foundations: Data, Data, Everywhere', issuer: 'Google' },
  { title: 'Foundations of Prompt Engineering', issuer: 'AWS' },
];

export const skillGroups = [
  {
    category: 'Languages',
    description: 'Core languages for software, DSA, and data work.',
    skills: [
      { name: 'JavaScript', level: 'Primary' },
      { name: 'Python', level: 'Primary' },
      { name: 'SQL', level: 'Primary' },
      { name: 'C++', level: 'Primary' },
      { name: 'Java', level: 'Proficient' },
      { name: 'C', level: 'Proficient' },
    ],
  },
  {
    category: 'Web Development',
    description: 'Frontend interfaces, real-time apps, and REST backends.',
    skills: [
      { name: 'React.js', level: 'Primary' },
      { name: 'Next.js', level: 'Primary' },
      { name: 'Node.js', level: 'Primary' },
      { name: 'Express.js', level: 'Primary' },
      { name: 'Django REST Framework', level: 'Proficient' },
      { name: 'FastAPI', level: 'Proficient' },
      { name: 'Socket.IO', level: 'Working' },
      { name: 'REST APIs', level: 'Primary' },
    ],
  },
  {
    category: 'AI / ML & RAG',
    description: 'LLM integration, semantic retrieval, and predictive modeling.',
    skills: [
      { name: 'RAG Chatbots', level: 'Primary' },
      { name: 'LangChain', level: 'Primary' },
      { name: 'ChromaDB', level: 'Primary' },
      { name: 'Groq API', level: 'Proficient' },
      { name: 'Machine Learning', level: 'Proficient' },
      { name: 'Scikit-learn', level: 'Proficient' },
    ],
  },
  {
    category: 'Databases',
    description: 'Relational, document, embedded, and vector storage.',
    skills: [
      { name: 'MongoDB', level: 'Primary' },
      { name: 'PostgreSQL', level: 'Primary' },
      { name: 'ChromaDB', level: 'Proficient' },
      { name: 'SQLite', level: 'Proficient' },
    ],
  },
  {
    category: 'Tools, Cloud & Analytics',
    description: 'Deployment, BI analytics, media storage, and integrations.',
    skills: [
      { name: 'Git & GitHub', level: 'Primary' },
      { name: 'Vercel', level: 'Primary' },
      { name: 'Render', level: 'Proficient' },
      { name: 'Tableau', level: 'Proficient' },
      { name: 'KNIME', level: 'Proficient' },
      { name: 'Cloudinary', level: 'Proficient' },
      { name: 'Razorpay', level: 'Proficient' },
      { name: 'Twilio', level: 'Working' },
      { name: 'Streamlit', level: 'Working' },
    ],
  },
];
