import wearVibePreview from '../assets/wearvibe-preview.jpg';

export const NAV_ITEMS = [
  { id: 'home', number: '01', label: 'HOME' },
  { id: 'work', number: '02', label: 'WORK' },
  { id: 'about', number: '03', label: 'ABOUT' },
  { id: 'skills', number: '04', label: 'SKILLS' },
  { id: 'contact', number: '05', label: 'CONTACT' },
];

export const PROFILE = {
  brand: 'ASIN®',
  name: 'Asin M.',
  role: 'Independent Web Developer',
  tagline: 'INDEPENDENT WEB DEVELOPER',
  portfolioLabel: 'PORTFOLIO / 2026',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  heroDescription:
    "I'm Asin M, a passionate Web Developer focused on creating modern, responsive and functional digital experiences.",
  aboutHeadline:
    'Building clean, scalable, and user-centered web applications from interface to database.',
  aboutSummary:
    'Motivated and enthusiastic Web Developer fresher with a strong interest in technology and software development. Possesses foundational knowledge of computer applications, front-end web development, and full-stack project implementation. Quick learner with strong communication and problem-solving skills, eager to contribute to building modern, user-friendly web applications.',
  aboutPillars: [
    {
      index: '01',
      title: 'FRONTEND ENGINEERING',
      detail: 'Crafting responsive, accessible interfaces with React.js, HTML5, CSS3, and modern JavaScript.',
    },
    {
      index: '02',
      title: 'BACKEND & API LOGIC',
      detail: 'Structuring server-side routing and RESTful endpoints using Node.js and Express.js.',
    },
    {
      index: '03',
      title: 'DATA & DEPLOYMENT',
      detail: 'Integrating relational MySQL schemas, Supabase services, and production Vercel deployments.',
    },
  ],
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    degreeShort: 'Bachelor of Computer Applications',
    college: 'Bon Secours College for Women (Autonomous)',
    location: 'Thanjavur, Tamil Nadu, India.',
  },
  contact: {
    email: 'asinmurugesan26@gmail.com',
    phone: '+91 8838998315',
    phoneHref: 'tel:+918838998315',
    linkedin: 'https://linkedin.com/in/asin-murugesan-a278b8439',
  },
  resumeFileName: 'Asin_M_Resume(1).pdf',
  resumePath: '/Asin_M_Resume(1).pdf',
};

export const WORK_FILTERS = ['All', 'Web Applications', 'E-commerce'];

export const PROJECTS = [
  {
    id: 'wear-vibe',
    number: '01',
    title: 'WEAR VIBE',
    category: 'Menswear Web Application',
    filters: ['All', 'Web Applications', 'E-commerce'],
    previewImage: wearVibePreview,
    liveUrl: 'https://menswearvibe.vercel.app/',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'Supabase',
    ],
    shortDescription:
      'Responsive full-stack menswear web application built with React.js, Node.js, Express.js, MySQL, and Supabase, deployed live on Vercel.',
    description:
      'Designed and developed a responsive menswear web application using HTML, CSS, JavaScript and React.js, deployed on Vercel. Built backend server logic and API endpoints using Node.js and Express.js to support application functionality. Integrated MySQL and Supabase for structured data storage and backend services.',
    caseStudy: {
      overview:
        'Wear Vibe is a full-stack menswear web application built to deliver a clean, responsive online shopping and browsing experience. Deployed on Vercel, it pairs a modular React.js interface with a Node.js and Express.js backend backed by MySQL and Supabase.',
      objectives: [
        'Create a responsive, user-friendly menswear storefront accessible across desktop, tablet, and mobile viewports.',
        'Structure reusable frontend components with React.js, HTML, CSS, and JavaScript.',
        'Implement reliable backend server logic and API endpoints using Node.js and Express.js.',
        'Connect structured relational storage and backend services with MySQL and Supabase.',
      ],
      designAndFrontend:
        'Built with semantic HTML, custom CSS, JavaScript, and React.js to maintain clean visual hierarchy, responsive product layouts, and smooth client-side navigation. Deployed on Vercel for fast static asset delivery and continuous deployment.',
      backendImplementation:
        'Engineered server-side application logic and RESTful API endpoints using Node.js and Express.js to handle data requests cleanly between the React client and data layer.',
      databaseIntegration:
        'Integrated MySQL for structured relational data storage alongside Supabase for modern backend services, ensuring consistent data handling across the application.',
      technologies: [
        { name: 'HTML', role: 'Semantic document structure' },
        { name: 'CSS', role: 'Responsive layout & styling' },
        { name: 'JavaScript', role: 'Client & server interactivity' },
        { name: 'React.js', role: 'Component-driven UI' },
        { name: 'Node.js', role: 'Server runtime environment' },
        { name: 'Express.js', role: 'Backend routing & API endpoints' },
        { name: 'MySQL', role: 'Structured relational database' },
        { name: 'Supabase', role: 'Backend services & data integration' },
      ],
    },
  },
];

export const SKILL_GROUPS = [
  {
    category: 'FRONTEND',
    index: '01',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    category: 'BACKEND',
    index: '02',
    items: ['Node.js', 'Express.js'],
  },
  {
    category: 'DATABASE',
    index: '03',
    items: ['MySQL', 'Supabase'],
  },
  {
    category: 'EMERGING TECHNOLOGY',
    index: '04',
    items: ['Generative AI'],
  },
  {
    category: 'CORE COMPETENCIES',
    index: '05',
    items: ['Communication', 'Problem Solving', 'Adaptability'],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understand the purpose and requirements.',
  },
  {
    number: '02',
    title: 'PLAN',
    description: 'Define the structure, features and technology.',
  },
  {
    number: '03',
    title: 'DEVELOP',
    description: 'Build responsive frontend and backend functionality.',
  },
  {
    number: '04',
    title: 'DEPLOY',
    description: 'Test, optimize and publish the application.',
  },
];
