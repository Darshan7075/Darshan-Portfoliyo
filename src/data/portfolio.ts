import portraitImg from '../assets/darshan-portrait.png'

// =============================================================================
// DARSHAN PANCHAL — PORTFOLIO DATA
// =============================================================================

export interface CounterStat {
  target: number
  decimals?: number
  suffix?: string
  label: string
  detail: string
}

export interface CapabilityItem {
  id: string
  index: string
  title: string
  description: string
  icon: 'ai' | 'fullstack' | 'backend' | 'analytics' | 'automation' | 'problem'
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  items: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  meta?: string
  period: string
  description: string
  bullets: string[]
  tags: string[]
  type: 'internship' | 'leadership'
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  badge: string
  description: string
  features: string[]
  tech: string[]
  liveUrl?: string
  category: 'AI & Full Stack' | 'Data & ML' | 'Analytics'
}

export interface CertificateItem {
  id: string
  index: string
  title: string
  issuer: string
  date: string
  description: string
  category: 'Hackathon' | 'Internship' | 'Certification' | 'Badge' | 'Leadership'
  credentialId?: string
  image?: string
  pdfUrl?: string
}

export interface AchievementItem {
  id: string
  index: string
  badge: string
  title: string
  subtitle: string
  footerMeta: string
  icon: 'brain' | 'briefcase' | 'heart' | 'award' | 'users'
}

export interface HackathonItem {
  id: string
  index: string
  name: string
  project: string
  badge: string
  summary: string
  highlights: string[]
}

export const PROFILE = {
  welcomeLine: 'WELCOME TO MY WORLD',
  name: 'Darshan Panchal',
  monogram: 'DP.',
  typingRoles: [
    'Data Analyst',
    'AI Automation Builder',
    'Hackathon Leader',
  ],
  intro:
    'I am a passionate Information Technology student specializing in Artificial Intelligence, Full Stack Development, Automation, and Data Analytics. I enjoy creating intelligent software solutions that solve real-world problems. My goal is to become an AI Engineer who develops impactful products using modern technologies.',
  aboutParagraphs: [
    "Hi! I'm Darshan Panchal, a passionate B.Tech Information Technology student at Sigma University with a CGPA of 8.34. I love building AI-powered applications, automation systems, modern web applications, and data-driven solutions.",
    'I actively participate in hackathons, technical competitions, internships, and innovation programs to continuously improve my technical and leadership skills.',
  ],
  portrait: portraitImg,
  resumeUrl: '/Darshan-Panchal-Resume.pdf',
  githubUrl: 'https://github.com/Darshan7075',
  githubHandle: '@Darshan7075',
  linkedinUrl: 'https://www.linkedin.com/in/darshan-panchal-45277b357',
  linkedinHandle: 'darshan-panchal-45277b357',
  email: 'darshanpanchal7075@gmail.com',
  phoneDisplay: '+91 81607 87916',
  phoneHref: '+918160787916',
  availability: ['Internship', 'Freelance', 'Full-Time'],
  location: 'Vadodara, Gujarat',
  timezone: 'Asia/Kolkata',
}

export const COUNTERS: CounterStat[] = [
  { target: 4, suffix: '+', label: 'Projects Built', detail: 'AI, web & analytics' },
  { target: 3, suffix: '+', label: 'Hackathons', detail: 'National & state level' },
  { target: 8.34, decimals: 2, label: 'CGPA', detail: 'Sigma University' },
  { target: 1, label: 'Internship', detail: 'GACL, Vadodara' },
]

export const WHAT_I_DO: CapabilityItem[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    description:
      'Building intelligent systems with ML models, LLMs, and platforms like IBM watsonx and Google Gemini.',
    icon: 'ai',
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full Stack Development',
    description:
      'Crafting responsive web apps end to end with React.js, Tailwind CSS, and modern tooling.',
    icon: 'fullstack',
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & APIs',
    description:
      'Designing scalable REST APIs and backend services using FastAPI and Python.',
    icon: 'backend',
  },
  {
    id: 'analytics',
    index: '04',
    title: 'Data Analytics',
    description:
      'Turning raw data into insights with Pandas, Excel, and Power BI dashboards.',
    icon: 'analytics',
  },
  {
    id: 'automation',
    index: '05',
    title: 'AI Automation',
    description:
      'Automating workflows and developer tasks with AI agents and intelligent tooling.',
    icon: 'automation',
  },
  {
    id: 'problem-solving',
    index: '06',
    title: 'Problem Solving',
    description:
      'Breaking complex problems into clean, optimized, and maintainable solutions.',
    icon: 'problem',
  },
]

export const EDUCATION = {
  institution: 'Sigma University',
  location: 'Vadodara, Gujarat, India',
  degree: 'Bachelor of Technology — Information Technology',
  status: '7th Semester (Currently Pursuing)',
  cgpa: '8.34',
  sgpa: '8.40',
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    items: ['Python', 'HTML', 'CSS', 'SQL'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    items: ['Tailwind CSS', 'Bootstrap', 'Streamlit'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    items: ['FastAPI', 'REST API'],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI / ML',
    items: [
      'Machine Learning',
      'AI',
      'IBM watsonx',
      'Data Analytics',
      'Predictive Modeling',
    ],
  },
  {
    id: 'databases',
    index: '05',
    title: 'Databases',
    items: ['MySQL', 'Firebase'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Excel', 'Power BI', 'Jupyter Notebook'],
  },
]

export interface SoftSkillItem {
  id: string
  title: string
  description: string
  icon:
    | 'puzzle'
    | 'trophy'
    | 'message'
    | 'handshake'
    | 'clock'
    | 'zap'
    | 'layers'
    | 'mic'
}

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Break complex problems into simple, elegant solutions.',
    icon: 'puzzle',
  },
  {
    id: 'team-leadership',
    title: 'Team Leadership',
    description: 'Led project teams in Code Unnati and Google hackathon.',
    icon: 'trophy',
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Clear and concise during teamwork and presentations.',
    icon: 'message',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    description: 'Comfortable collaborating in technical and hackathon teams.',
    icon: 'handshake',
  },
  {
    id: 'time-management',
    title: 'Time Management',
    description: 'Balances academics, projects, and coding practice effectively.',
    icon: 'clock',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description: 'Learns new tools and technologies quickly and confidently.',
    icon: 'zap',
  },
  {
    id: 'quick-learning',
    title: 'Quick Learning',
    description: 'Continuously improves through projects and certifications.',
    icon: 'layers',
  },
  {
    id: 'presentation-skills',
    title: 'Presentation Skills',
    description: 'Presented research and technical work confidently.',
    icon: 'mic',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gacl-intern',
    role: 'Industrial Intern – Python Developer & Data Analytics',
    organization: 'Gujarat Alkalies and Chemicals Limited (GACL)',
    meta: '3 Months · Vadodara, Gujarat',
    period: '2025',
    type: 'internship',
    description:
      'Built data-driven solutions to improve maintenance operations. Designed and developed the PM Notification Viewer dashboard to streamline analysis of Preventive Maintenance notifications from Excel datasets.',
    bullets: [
      'Developed PM Notification Viewer with Python & Streamlit',
      'Processed and analyzed industrial maintenance data',
      'Implemented advanced filtering and search',
      'Built interactive charts and visual reports',
      'Improved data accessibility and reporting efficiency',
      'Collaborated with industry professionals on requirements',
    ],
    tags: [
      'Python',
      'Streamlit',
      'Pandas',
      'Data Analytics',
      'Dashboard Development',
      'Report Automation',
    ],
  },
  {
    id: 'sap-code-unnati',
    role: 'Team Leader – SAP Code Unnati AI/ML Project',
    organization: 'SAP Code Unnati | Edunet Foundation',
    period: '2025',
    type: 'leadership',
    description:
      'Led an AI/ML project team under the SAP Code Unnati program, coordinating development, planning milestones, guiding implementation, and ensuring successful project completion.',
    bullets: [
      'Led team throughout project development',
      'Managed planning and task allocation',
      'Guided AI/ML implementation',
      'Conducted technical discussions',
      'Ensured timely project completion',
      'Improved team collaboration',
    ],
    tags: [
      'Leadership',
      'AI/ML',
      'Team Management',
      'Project Planning',
      'Problem Solving',
    ],
  },
  {
    id: 'ibm-bob-leader',
    role: 'Team Leader – IBM BOB Hackathon',
    organization: 'IBM',
    period: '2025',
    type: 'leadership',
    description:
      'Served as Team Leader during the IBM BOB Hackathon, leading the design and development of an AI-powered solution. Managed task distribution, coordinated collaboration, guided technical discussions, and ensured timely delivery while solving real-world problems with AI and full stack development.',
    bullets: [
      'Led and coordinated the development team',
      'Planned project workflow and assigned tasks',
      'Managed collaboration and project timelines',
      'Guided technical decision-making and problem-solving',
      'Presented the final project and ensured successful delivery',
    ],
    tags: [
      'Leadership',
      'Team Management',
      'Project Planning',
      'AI Development',
      'Problem Solving',
      'Communication',
      'Collaboration',
      'Full Stack Development',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devboost-ai',
    index: '01',
    title: 'DevBoost AI',
    badge: 'IBM Hackathon',
    category: 'AI & Full Stack',
    description:
      'AI-powered developer productivity platform that helps developers understand repositories, generate documentation, detect bugs, create test cases, explain code, and improve development workflow.',
    features: [
      'AI Repo Analysis',
      'Code Explanation',
      'Bug Detection',
      'Docs Generator',
      'Test Case Generator',
      'Repo Chat',
      'Architecture Visualization',
      'GitHub Integration',
    ],
    tech: ['Python', 'FastAPI', 'React', 'IBM watsonx', 'GitHub API', 'REST API'],
    liveUrl: 'https://devbost-ai.vercel.app',
  },
  {
    id: 'sevasync-ai',
    index: '02',
    title: 'SevaSync AI',
    badge: 'AI Crisis Platform',
    category: 'AI & Full Stack',
    description:
      'AI-powered crisis response platform for emergency coordination and resource management, using Google Gemini AI for incident analysis and urgency prediction.',
    features: [
      'Gemini AI Incident Analysis',
      'Urgency Prediction',
      'Real-time Dashboards',
      'Volunteer Tracking',
      'Logistics Monitoring',
      'Smart Recommendations',
    ],
    tech: [
      'React.js',
      'FastAPI',
      'Python',
      'SQLite',
      'Tailwind CSS',
      'Google Gemini AI',
    ],
    liveUrl: 'https://sevasync-ai.vercel.app',
  },
  {
    id: 'ai-study-planner',
    index: '03',
    title: 'AI Study Planner & Performance Predictor',
    badge: 'ML + Web App',
    category: 'Data & ML',
    description:
      'Intelligent web app that uses ML to predict student academic performance and generate personalized study plans from study hours, sleep, stress, focus, and screen time — with burnout risk detection.',
    features: [
      'Performance Prediction',
      'Personalized Study Plan',
      'Burnout Risk Detection',
      'Analytics Dashboard',
      'Weekly Planner',
      'Smart AI Recommendations',
    ],
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'Joblib'],
    liveUrl: 'https://ai-study-planner-qhevvud6tc8hjbjzbcccck.streamlit.app/',
  },
  {
    id: 'pm-notification-viewer',
    index: '04',
    title: 'PM Notification Viewer',
    badge: 'Internship Project',
    category: 'Analytics',
    description:
      'Interactive industrial dashboard to analyze Preventive Maintenance notifications from Excel datasets — with dynamic filters, equipment monitoring, and trend insights for better maintenance planning.',
    features: [
      'Excel Upload & Analysis',
      'Filter by Date, Plant & Type',
      'Equipment Performance Monitoring',
      'Maintenance Trend Analysis',
      'Interactive Charts',
      'Export Filtered Reports',
    ],
    tech: ['Python', 'Streamlit', 'Pandas', 'Altair', 'OpenPyXL'],
  },
  {
    id: 'futureself-ai',
    index: '05',
    title: 'FutureSelf AI',
    badge: 'AI Digital Twin',
    category: 'AI & Full Stack',
    description:
      'AI-powered Digital Twin that simulates human-like conversations via text and voice — with context-aware responses, voice input, and text-to-speech on a scalable FastAPI backend.',
    features: [
      'Conversational AI Assistant',
      'Voice Input',
      'Text-to-Speech',
      'Context-Aware Responses',
      'FastAPI Backend',
      'Responsive Web Interface',
    ],
    tech: [
      'Python',
      'FastAPI',
      'OpenAI/OpenRouter API',
      'Speech Recognition',
      'Text-to-Speech',
      'JavaScript',
    ],
  },
  {
    id: 'ipl-data-analysis',
    index: '06',
    title: 'IPL Data Analysis',
    badge: 'Data Analytics',
    category: 'Analytics',
    description:
      'Sports analytics application that turns historical IPL match data into interactive dashboards — exploring team & player performance, match outcomes, venue and seasonal trends.',
    features: [
      'Team & Player Analysis',
      'Win Percentage Visualization',
      'Venue & Season Insights',
      'Interactive Dashboards',
      'Data Cleaning & Processing',
      'Performance Comparison',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Jupyter Notebook'],
  },
]

// NOTE: Add optional `image: '/certificates/<filename>.jpg'` when you drop
// certificate scans inside `public/certificates/`.
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'craftathon',
    index: '01',
    title: 'CRAFTATHON – Certificate of Participation',
    issuer: 'Gandhinagar University · IEEE Computer Society (Gujarat Chapter)',
    date: 'Apr 2026',
    description:
      'Participated with Team Dhaniyaa in CRAFTATHON, a 36-hour offline hackathon at Gandhinagar University on 3rd & 4th April 2026 — rapid prototyping and teamwork under tight deadlines.',
    category: 'Hackathon',
  },
  {
    id: 'ibm-skillsbuild-genai',
    index: '02',
    title: 'IBM SkillsBuild Gen AI & Cloud Computing Internship',
    issuer: 'BharatCares × AICTE × IBM SkillsBuild',
    date: 'Jun – Jul 2026',
    description:
      '6-week internship (22 Jun – 31 Jul 2026) covering Generative AI and Cloud Computing fundamentals, with hands-on labs on IBM SkillsBuild. Certificate ID: BHIBMAC06035.',
    credentialId: 'BHIBMAC06035',
    category: 'Internship',
    pdfUrl: '/certificates/ibm-skillsbuild-genai.pdf',
  },
  {
    id: 'deloitte-data-analytics',
    index: '03',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Aug 2026',
    description:
      'Virtual job simulation with Deloitte covering real-world data analysis and forensic technology tasks — spreadsheet analysis, data classification and insight reporting.',
    category: 'Certification',
  },
  {
    id: 'google-solution-cert',
    index: '04',
    title: 'Google Solution Challenge 2026 – Certificate of Participation',
    issuer: 'Build with AI · Hack2Skill',
    date: 'Jul 2026',
    description:
      'Awarded for a successful prototype submission to Solution Challenge 2026: Build with AI, recognising contribution to innovation and real-world problem-solving.',
    credentialId: '2026H2S07SCBWAI-PS12596',
    category: 'Certification',
    pdfUrl: '/certificates/google-solution-challenge.pdf',
  },
  {
    id: 'code-unnati-advance',
    index: '05',
    title: 'Code Unnati – Advance Course (AI, ML, Deep Learning & SAP BTP)',
    issuer: 'SAP & Edunet Foundation',
    date: '2025–2026',
    description:
      'Advanced program on Artificial Intelligence, Machine Learning, Deep Learning and SAP Business Technology Platform with an end-to-end capstone project.',
    credentialId: 'CU26_27436',
    category: 'Certification',
    pdfUrl: '/certificates/code-unnati-advance.pdf',
  },
  {
    id: 'code-unnati-foundation',
    index: '06',
    title: 'Code Unnati – Foundation Course (Python, Data Analysis & AI)',
    issuer: 'SAP & Edunet Foundation',
    date: '2024–2025',
    description:
      'Foundation training in Python programming, data analysis, and core AI concepts, including guided practical assignments.',
    credentialId: 'CU26_27436',
    category: 'Certification',
    pdfUrl: '/certificates/code-unnati-foundation.pdf',
  },
  {
    id: 'ibm-bob-hackathon',
    index: '07',
    title: 'IBM Bob Hackathon – Certificate of Completion',
    issuer: 'lablab × NativelyAI',
    date: 'May 2026',
    description:
      'Completed the hackathon by building DevBoost AI, an AI-powered developer productivity platform using IBM watsonx, FastAPI and React.',
    category: 'Hackathon',
  },
  {
    id: 'google-solution-badge',
    index: '08',
    title: 'Google Solution Challenge – Badge',
    issuer: 'Build with AI · Hack2Skill',
    date: '2026',
    description:
      'Participation badge for the Google Developer-led Solution Challenge, building AI solutions aligned with the UN Sustainable Development Goals.',
    category: 'Badge',
  },
  {
    id: 'ia-foundation',
    index: '09',
    title: 'Innovation Ambassador – Foundation Level',
    issuer: "MoE's Innovation Cell & AICTE",
    date: 'May 2026',
    description:
      'Foundation-level training on innovation, design thinking, IPR and entrepreneurship under the MoE Innovation Cell program.',
    credentialId: 'IA/Foundation/1097390',
    category: 'Leadership',
    pdfUrl: '/certificates/ia-foundation.pdf',
  },
  {
    id: 'ia-advanced',
    index: '10',
    title: 'Innovation Ambassador – Advanced Level',
    issuer: "MoE's Innovation Cell & AICTE",
    date: 'Jun 2026',
    description:
      'Advanced sessions on idea validation, prototyping, startup funding and taking innovations from concept to market.',
    credentialId: 'IA/Foundation/1097390',
    category: 'Leadership',
    pdfUrl: '/certificates/ia-advanced.pdf',
  },
  {
    id: 'ia-reskilling',
    index: '11',
    title: 'Innovation Ambassador – Reskilling',
    issuer: "MoE's Innovation Cell & AICTE",
    date: 'Jun 2026',
    description:
      'Reskilling module focused on mentoring students, driving campus innovation activities and strengthening the startup ecosystem.',
    credentialId: 'IA/Foundation/1097390',
    category: 'Leadership',
    pdfUrl: '/certificates/ia-reskilling.pdf',
  },
  {
    id: 'gacl-internship-cert',
    index: '12',
    title: 'Industrial Internship – Completion Certificate',
    issuer: 'Gujarat Alkalies and Chemicals Limited (GACL)',
    date: 'Aug 2025',
    description:
      '3-month industrial internship building the PM Notification Viewer dashboard with Python and Streamlit for preventive maintenance analytics.',
    category: 'Internship',
  },
  {
    id: 'codec-cybersecurity-intern',
    index: '13',
    title: 'Cyber Security Internship – Certificate of Internship',
    issuer: 'Codec Technologies Pvt. Ltd. · AICTE & ICAC',
    date: 'Jul – Aug 2025',
    description:
      'Completed the 1-month AICTE & ICAC approved internship program (24/07/2025 – 23/08/2025) as a Cyber Security Intern. Google for Education Partner.',
    credentialId: 'E19E86-0116588288923',
    category: 'Internship',
    pdfUrl: '/certificates/codec-cybersecurity-intern.pdf',
  },
  {
    id: 'simplilearn-ethical-hacking',
    index: '14',
    title: 'Ethical Hacking 101 – Certificate of Completion',
    issuer: 'Simplilearn SkillUP',
    date: 'Apr 2025',
    description:
      'Completed the Beginners Guide to Ethical Hacking online course on Simplilearn SkillUP (30th April 2025).',
    credentialId: '8279449',
    category: 'Certification',
    pdfUrl: '/certificates/simplilearn-ethical-hacking.pdf',
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-ibm-bob',
    index: '01',
    badge: 'HACKATHON',
    title: 'IBM Bob Hackathon 2026',
    subtitle:
      'Led the team and built DevBoost AI, an AI-powered developer productivity platform using IBM watsonx.',
    footerMeta: 'STATUS: CERTIFICATE EARNED',
    icon: 'brain',
  },
  {
    id: 'ach-gacl',
    index: '02',
    badge: 'INTERNSHIP',
    title: 'GACL Industrial Internship',
    subtitle:
      'Completed a 3-month internship building the PM Notification Viewer dashboard for Preventive Maintenance analytics.',
    footerMeta: 'PROOF: CERTIFICATE VERIFIED',
    icon: 'briefcase',
  },
  {
    id: 'ach-gsc',
    index: '03',
    badge: 'HACKATHON',
    title: 'Google Solution Challenge 2026',
    subtitle:
      'Working on SevaSync AI, an AI-powered smart resource allocation platform for social impact.',
    footerMeta: 'STATUS: ONGOING',
    icon: 'heart',
  },
  {
    id: 'ach-gandhinagar',
    index: '04',
    badge: 'HACKATHON',
    title: 'Gandhinagar State-Level Hackathon',
    subtitle:
      'Participated in a state-level hackathon focused on rapid prototyping and teamwork.',
    footerMeta: 'PROOF: ID CARD VERIFIED',
    icon: 'award',
  },
  {
    id: 'ach-sap-lead',
    index: '05',
    badge: 'TECHNICAL',
    title: 'Team Leader – SAP Code Unnati',
    subtitle:
      'Led an AI/ML project team under the SAP Code Unnati program from planning to delivery.',
    footerMeta: 'ROLE: TEAM LEADER',
    icon: 'users',
  },
]

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'hack-ibm-bob',
    index: '01',
    name: 'IBM Bob Hackathon',
    project: 'Project: DevBoost AI · lab.lab × NativelyAI',
    badge: 'Team Leader',
    summary:
      '“Reducing Developer Productivity Loss through AI-Powered Code Understanding and Automation”',
    highlights: [
      'Certificate of Completion awarded',
      'Built on AI/ML API, AgentOps, ChatGPT & Cursor',
      'FastAPI backend + React frontend',
      'IBM watsonx integration',
    ],
  },
  {
    id: 'hack-google-sc',
    index: '02',
    name: 'Google Solution Challenge',
    project: 'Build with AI · Hack2Skill · India',
    badge: 'UN SDGs',
    summary:
      '“Building solutions to solve real-world problems aligned with the UN SDGs”',
    highlights: [
      'Google Developer-led challenge',
      'Full-stack AI solution',
      'GitHub collaboration',
      'Technical presentation & scalable architecture',
    ],
  },
  {
    id: 'hack-gandhinagar',
    index: '03',
    name: 'Gandhinagar State-Level Hackathon',
    project: 'Role: Finalist · Team Member',
    badge: 'Finalist · 2-Day Offline',
    summary:
      '“Selected as a Finalist in a 2-day offline hackathon focused on real-world problem solving. Collaborated in a team to build and prototype impactful solutions under intense time constraints.”',
    highlights: [
      'Selected as a Finalist in a 2-day offline hackathon',
      'Built real-world solution under time pressure',
      'Worked in a team-based competitive environment',
      'Focus on rapid development & innovation',
      'Strengthened teamwork and rapid problem-solving',
      'Participation verified via ID card',
    ],
  },
]
