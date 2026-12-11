export const profile = {
  brandName: 'Ramesh Reddy',
  name: 'Ramesh Reddy',
  fullName: 'Ramesh Reddy Eedulakanti',
  role: 'Python Developer',
  location: 'Hyderabad, Telangana, India',
  email: 'eedulakantiramesh@gmail.com',
  phone: '+91 9542620470',
  photoUrl: import.meta.env.BASE_URL + "profile.jpg",
  githubUsername: 'rameshreddyeedula',
  githubDisplay: 'github.com/rameshreddyeedula',
  github: 'https://github.com/rameshreddyeedula',
  linkedinDisplay: 'linkedin.com/in/ramesh-reddy-eedulakanti',
  linkedin: 'https://www.linkedin.com/in/ramesh-reddy-eedulakanti/',
  leetcodeDisplay: 'leetcode.com/u/eedulakantiramesh',
  leetcode: 'https://leetcode.com/u/eedulakantiramesh/',
  resumeUrl: 'https://drive.google.com/file/d/1h_hmKYpNQtPBdNLS3KgPtMO6KwYzzabg/view?usp=sharing',
  resumeDownloadUrl: 'https://drive.google.com/uc?export=download&id=1h_hmKYpNQtPBdNLS3KgPtMO6KwYzzabg',
  resumeFileName: 'Ramesh_Reddy_Resume.pdf',
  heroBio:
    'Building full-stack web applications and AI-powered solutions using Python, React.js, Django, and SQL. Passionate about creating practical, scalable applications and turning ideas into real-world products.'
};

export const about = {
  summary:
    'Python Developer passionate about creating full-stack web applications and AI-powered solutions. Experienced in developing and deploying applications using Python, React.js, Django, JavaScript, and SQL. Enjoy solving real-world problems through clean, efficient, and scalable software solutions.',
  stats: [
    { value: '3', label: 'projects deployed' },
    { value: '80+', label: 'LeetCode problems solved' },
    { value: '8.4', label: 'B.Tech CGPA' }
  ]
};

export const education = [
  {
    period: '2022 – 2026',
    title: 'Bachelor of Technology (B.Tech)',
    branch: 'Electronics and Communication Engineering',
    institution: 'AVN Institute of Engineering and Technology, Hyderabad',
    score: 'CGPA: 8.4 / 10'
  },
  {
    period: '2020 – 2022',
    title: 'Intermediate (MPC)',
    branch: 'Mathematics, Physics & Chemistry',
    institution: 'Alphores Junior College, Karimnagar',
    score: 'Percentage: 96%'
  }
];

export const certifications = [
  {
    title: 'CCBP 4.0 Intensive — Gold Certificate',
    issuer: 'NASSCOM',
    badge: 'GOLD · 97%',
    detail: 'Score: 97% (Gold Category)',
    url: 'https://drive.google.com/file/d/14k9EL-vOJlkNzNfyqtTUFqEyh422juyR/view?usp=sharing'
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    badge: 'SILVER · 75%',
    detail: 'Consolidated Score: 75% (Silver)',
    url: 'https://drive.google.com/file/d/1izITWQX6k9eMH9sabZnTdWesTzzcvF2S/view?usp=sharing'
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL',
    badge: 'ELITE · 60%',
    detail: 'Consolidated Score: 60% (Elite)',
    url: 'https://drive.google.com/file/d/1yZ0BkkbiFTOpyzvN6slJX3TIiV2_uaxL/view?usp=sharing'
  }
];

export const techSkills = [
  { name: 'Python', code: 'Py', color: '#3b82f6' },
  { name: 'JavaScript', code: 'JS', color: '#eab308' },
  { name: 'React.js', code: 'Re', color: '#06b6d4' },
  { name: 'SQL', code: 'SQL', color: '#6366f1' },
  { name: 'HTML5', code: 'H5', color: '#f97316' },
  { name: 'CSS3', code: 'C3', color: '#0ea5e9' },
  { name: 'Django', code: 'Dj', color: '#10b981' },
  { name: 'REST APIs', code: 'API', color: '#8b5cf6' },
  { name: 'SQLite', code: 'DB', color: '#0284c7' },
  { name: 'AI (Gemini & Ollama)', code: 'AI', color: '#ec4899' }
];

export const tools = [
  { name: 'Git', code: 'Gi', color: '#ef4444' },
  { name: 'GitHub', code: 'GH', color: '#475569' },
  { name: 'VS Code', code: 'VS', color: '#2563eb' },
  { name: 'Netlify', code: 'Nt', color: '#14b8a6' },
  { name: 'Vercel', code: 'Vc', color: '#334155' }
];

export const projects = [
  {
    id: 'skillbridge',
    number: '01',
    name: 'SkillBridge',
    subtitle: 'AI-Powered Student–Job Matching Platform',
    description:
      'AI-powered platform connecting students with job opportunities through resume analysis, skill-gap detection, and personalized interview preparation using Google Gemini API.',
    highlights: [
      'Built student and recruiter modules for authentication, resume uploads, job postings, applicant management, and application tracking.',
      'Integrated Google Gemini API to identify skill gaps and provide personalized interview preparation suggestions.',
      'Connected Python backend APIs and SQL persistence with a clean React.js interface.'
    ],
    stack: ['Python', 'React.js', 'SQL', 'REST APIs', 'Gemini API'],
    github: 'https://github.com/rameshreddyeedula/SkillBridge',
    live: 'https://skill-bridge-rose-chi.vercel.app/',
    visual: 'skillbridge',
    imageUrl: import.meta.env.BASE_URL + 'projects/skillbridge.jpg'
  },
  {
    id: 'intellidesk',
    number: '02',
    name: 'IntelliDesk AI',
    subtitle: 'AI-Powered Task Management Application',
    description:
      'Task management application supporting creation, updating, deletion, and progress tracking with SQLite storage and Ollama AI priority and action-step suggestions.',
    highlights: [
      'Developed full task lifecycle operations covering creation, updates, deletion, and progress tracking.',
      'Used SQLite to store task information and REST APIs to manage task operations reliably.',
      'Integrated Ollama AI to analyze tasks and suggest priorities, estimated completion times, and action steps.'
    ],
    stack: ['Python', 'React.js', 'SQLite', 'REST APIs', 'Ollama AI'],
    github: 'https://github.com/rameshreddyeedula/IntelliDesk-AI',
    live: 'https://intelli-desk-ai-chi.vercel.app/',
    visual: 'intellidesk',
    imageUrl: import.meta.env.BASE_URL + 'projects/intellidesk.jpg'
  },
  {
    id: 'cinescope',
    number: '03',
    name: 'CineScope',
    subtitle: 'Movie Discovery Platform',
    description:
      'Responsive movie discovery application built with React.js and the TMDB API featuring live search, language filters, sorting, pagination, and persistent favorites.',
    highlights: [
      'Built a responsive movie discovery interface using React.js and the TMDB API to search and explore movies.',
      'Implemented language filters, sorting, pagination, and a favorites feature stored in browser local storage.'
    ],
    stack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'TMDB API'],
    github: 'https://github.com/rameshreddyeedula/cinescope',
    live: 'https://cinescope-ramesh.netlify.app/',
    visual: 'cinescope',
    imageUrl: import.meta.env.BASE_URL + 'projects/cinescope.jpg'
  }
];



