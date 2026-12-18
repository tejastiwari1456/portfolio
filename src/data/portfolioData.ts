export interface ProjectSlide {
  src: string;
  alt: string;
  label: string;
  title: string;
  caption: string;
}

export interface ProjectCaseStudy {
  problem: string;
  built: string;
  result: string;
  browserUrl: string;
  heroSlideIndex: number;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  timeline?: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  techStack: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  statusText?: string;
  highlights?: string[];
  role?: string;
  architectureNotes?: string;
  slides?: ProjectSlide[];
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    inProjects?: string[];
    highlight?: boolean;
  }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  issuedDate?: string;
  credentialId?: string;
  category:
    | 'AI & Machine Learning'
    | 'Problem Solving'
    | 'Backend & Full-Stack'
    | 'Databases & SQL'
    | 'Programming';
  verificationUrl?: string;
  credentialLabel?: string;
  assetUrl?: string;
  assetType?: 'pdf' | 'image';
  skillsAcquired: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  sublabel: string;
  description: string;
  accent: 'amber' | 'blue' | 'emerald' | 'indigo';
  url?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score: string;
  scoreLabel: string;
  location: string;
  details: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    educationHeadline: string;
    university: string;
    location: string;
    duration: string;
    currentCgpa: number;
    cgpaDisplay: string;
    careerStage: string;
    introduction: string;
    bioParagraphs: string[];
    careerInterests: string[];
    availability: string;
    contactEmail: string;
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
    leetcodeUrl: string;
    hackerrankUrl: string;
    leetcodeSolved: string;
    leetcodeRating: string;
    leetcodePeakRating: string;
    jeePercentile: string;
    resumeUrl: string;
    resumeFileName: string;
    profilePicture?: string;
  };
  skillCategories: SkillCategory[];
  featuredProjects: Project[];
  miniProjects: Project[];
  certifications: Certification[];
  achievements: AchievementItem[];
  education: EducationItem[];
  achievementsSummary: {
    label: string;
    value: string;
    context: string;
  }[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: "Tejas Tiwari",
    headline: "Full-Stack Developer | Java & DSA | AI-Integrated Applications",
    educationHeadline: "Bachelor of Technology in Computer Science (Artificial Intelligence and Machine Learning)",
    university: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
    location: "Kanpur, Uttar Pradesh, India",
    duration: "2024 – 2028",
    currentCgpa: 8.43,
    cgpaDisplay: "8.43/10",
    careerStage: "Undergraduate / Fresher",
    introduction:
      "Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience building full-stack applications using React.js, Node.js, Express.js, and PostgreSQL.",
    bioParagraphs: [
      "I build full-stack web applications and AI-powered systems using React, TypeScript, Node.js, and PostgreSQL.",
      "My work focuses on clean REST APIs, JWT and RBAC security, and automated LLM evaluation workflows.",
      "Grounded in Java and algorithms, I am ready for immediate Software Engineering and Full-Stack internships."
    ],
    careerInterests: [
      "Software Development Engineer (SDE)",
      "Full-Stack Developer",
      "Backend Developer",
      "Java Developer",
      "AI-Integrated Engineer"
    ],
    availability: "Open to immediate internship opportunities",
    contactEmail: "tejastiwari724@gmail.com",
    phone: "+91 88403 24134",
    githubUrl: "https://github.com/tejastiwari1456",
    linkedinUrl: "https://www.linkedin.com/in/tejastiwari1226/",
    leetcodeUrl: "https://leetcode.com/u/tejas_tiwari_1456/",
    hackerrankUrl: "https://www.hackerrank.com/profile/tejastiwari724",
    leetcodeSolved: "600+",
    leetcodeRating: "1514",
    leetcodePeakRating: "1538",
    jeePercentile: "96.7%ile",
    resumeUrl: "/assets/aistudio/tejas_resume_15ab8ba6.pdf",
    resumeFileName: "Tejas_Tiwari_SDE_Resume.pdf",
    profilePicture: "/assets/aistudio/Tejas_b16d8a21.jpeg"
  },

  achievementsSummary: [
    {
      label: "Full-Stack Systems",
      value: "2",
      context: "Production-grade web platforms with auth & RBAC"
    },
    {
      label: "Interactive Builds",
      value: "5",
      context: "Frontend applications with live state & UI demos"
    },
    {
      label: "AI Integrations",
      value: "Gemini & OpenAI",
      context: "Automated Viva Voce & interview evaluation"
    },
    {
      label: "Primary Stack",
      value: "React · Node · SQL",
      context: "TypeScript, Express.js & PostgreSQL"
    }
  ],

  skillCategories: [
    {
      title: "Languages",
      description: "Core languages for algorithmic problem solving, type-safe web engineering, and relational querying",
      skills: [
        { name: "Java", level: "OOP & Algorithms", highlight: true },
        { name: "TypeScript", level: "Full-Stack Type Safety", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "JavaScript", level: "ES6+, Async & DOM", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "SQL", level: "Relational Querying", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true }
      ]
    },
    {
      title: "Frontend Development",
      description: "Modern, responsive, component-driven user interfaces and interactive dashboards",
      skills: [
        { name: "React.js", inProjects: ["SimLab Hub"], highlight: true },
        { name: "React Router", inProjects: ["SimLab Hub"], highlight: true },
        { name: "Tailwind CSS", inProjects: ["SimLab Hub"], highlight: true },
        { name: "CSS3", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "HTML5", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true }
      ]
    },
    {
      title: "Backend Development",
      description: "REST API architecture, secure JWT authentication, session management, and RBAC",
      skills: [
        { name: "Node.js", level: "HackerRank Certified", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "Express.js", inProjects: ["SimLab Hub"], highlight: true },
        { name: "REST API", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "JWT Authentication", inProjects: ["SimLab Hub"], highlight: true },
        { name: "RBAC", inProjects: ["SimLab Hub"], highlight: true },
        { name: "Session Management", inProjects: ["SimLab Hub"], highlight: true }
      ]
    },
    {
      title: "Databases",
      description: "Relational schema design, audit logging, and cloud-managed PostgreSQL storage",
      skills: [
        { name: "PostgreSQL", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true },
        { name: "MySQL", highlight: true },
        { name: "Supabase", inProjects: ["AI Interview System"], highlight: true }
      ]
    },
    {
      title: "AI Integration & APIs",
      description: "Automated evaluation workflows, prompt configuration, and LLM-powered assessment systems",
      skills: [
        { name: "Gemini API", level: "Viva Voce Automation", inProjects: ["SimLab Hub"], highlight: true },
        { name: "OpenAI API", level: "Interview Evaluation", inProjects: ["AI Interview System"], highlight: true },
        { name: "AI Evaluation Workflows", inProjects: ["SimLab Hub", "AI Interview System"], highlight: true }
      ]
    },
    {
      title: "Core CS Concepts",
      description: "Foundational computer science principles powering reliable software systems",
      skills: [
        { name: "Data Structures & Algorithms", level: "Competitive & Timed", highlight: true },
        { name: "Object-Oriented Programming (OOP)", highlight: true },
        { name: "Database Management Systems (DBMS)", highlight: true },
        { name: "Operating Systems (OS)", highlight: true },
        { name: "Problem Solving", level: "Certified", highlight: true }
      ]
    },
    {
      title: "Tools & Platforms",
      description: "Developer tooling, API testing, database administration, and edge deployment",
      skills: [
        { name: "Git & GitHub", highlight: true },
        { name: "Postman", highlight: true },
        { name: "VS Code", highlight: true },
        { name: "MySQL Workbench", highlight: true },
        { name: "Cloudflare Pages", inProjects: ["AI Interview System"], highlight: true },
        { name: "Vite", inProjects: ["SimLab Hub"], highlight: true }
      ]
    }
  ],

  featuredProjects: [
    {
      id: "simlab-competency-hub",
      name: "SimLab Competency Hub",
      category: "Full-Stack Development | EdTech & AI Assessment",
      timeline: "Aug 2026 – Sept 2026",
      shortDescription:
        "A full-stack virtual laboratory platform featuring interactive Optics and Electronics simulations, real-time experiment calculations, RBAC security, and AI-powered Viva Voce assessments.",
      fullDescription:
        "Engineered a full-stack virtual laboratory platform featuring interactive Optics and Electronics simulations, real-time experiment calculations, and competency-based student evaluation. Built with secure JWT authentication, bcrypt password hashing, database-backed session management and revocation, Role-Based Access Control (RBAC), audit logging, and Gemini AI-powered Viva Voce automated evaluation workflows.",
      features: [
        "Engineered a full-stack virtual laboratory platform featuring interactive Optics and Electronics simulations, real-time experiment calculations, and competency-based student evaluation.",
        "Implemented secure authentication using JWT, bcrypt password hashing, session management and revocation, Role-Based Access Control (RBAC), and audit logging.",
        "Developed REST APIs with PostgreSQL for persistent user, session, and competency data management.",
        "Integrated AI-powered Viva Voce assessments (Gemini) to evaluate students' conceptual understanding and practical knowledge through automated evaluation workflows."
      ],
      techStack: [
        "React",
        "TypeScript",
        "Tailwind",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Gemini",
        "JWT Authentication",
        "RBAC"
      ],
      featured: true,
      githubUrl: "https://github.com/tejastiwari1456/SimpLab-Competency",
      statusText: "Full-Stack · AI Viva Voce",
      highlights: [
        "Interactive Optics & Electronics real-time calculations",
        "JWT, bcrypt, session revocation, RBAC & audit logging",
        "Gemini AI-powered Viva Voce automated evaluation"
      ],
      architectureNotes:
        "React + TypeScript + Tailwind client communicating with Node.js/Express REST APIs, guarded by JWT + bcrypt + RBAC middleware and backed by PostgreSQL with session revocation and audit trails, plus Gemini API assessment workflows.",
      caseStudy: {
        problem:
          "Engineering students lack interactive apparatus simulations paired with automated oral viva grading.",
        built:
          "Full-stack React, Node.js, and PostgreSQL virtual lab with real-time Optics ray tracing, JWT + bcrypt auth with session revocation, 3 RBAC portals, and Gemini Viva Voce evaluation.",
        result:
          "Supports 3 isolated roles (Student, Teacher, Admin), 5 competency dimensions with weighted 70/30 practical-viva scoring, and audit-logged PostgreSQL sessions.",
        browserUrl: "simlab.app/experiments/optical-bench",
        heroSlideIndex: 1
      },
      slides: [
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_010924_408a97a6.webp",
          alt: "SimLab Competency Hub landing page showing role switcher for Student, Teacher, and Admin",
          label: "Overview",
          title: "Platform Overview & Role Entry",
          caption: "Syllabus-aligned virtual laboratory landing experience with instant Student, Teacher, and Admin portal entry."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_011056_41e2fa4d.webp",
          alt: "SimLab Precision Optical Bench simulation with ray diagram, projection screen view, and AI Lab Mentor",
          label: "Optical Bench",
          title: "Precision Optical Bench Simulation",
          caption: "Live u–v conjugate lens bench featuring real-time ray tracing, projection sharpness telemetry, and AI Lab Mentor support."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_011014_5c82efac.webp",
          alt: "SimLab Student Laboratory Workspace dashboard with mastery index, enrolled cohorts, and AI Viva average",
          label: "Student Hub",
          title: "Student Laboratory Workspace",
          caption: "Personalized overall competency index, enrolled class cohorts, assigned faculty mentors, and adaptive AI Viva history."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_011028_827f12c0.webp",
          alt: "SimLab Student Competency Radar chart and five-dimension mastery breakdown",
          label: "Competency Radar",
          title: "5-Dimension Competency Breakdown",
          caption: "Empirical radar chart comparing student scores against cohort averages alongside verified practical lab submissions."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_011122_bdc15c2f.webp",
          alt: "SimLab Faculty Executive Hub showing active teaching cohort spotlight and recent student AI Viva activities",
          label: "Faculty Hub",
          title: "Faculty Executive Hub",
          caption: "Real-time stream of practical lab submissions, AI Viva evaluations, cohort radar spotlight, and faculty review queues."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_011224_ed4aa9fb.webp",
          alt: "SimLab Faculty Competency Analytics with class-wise comparison bar chart and improvement trends",
          label: "Analytics",
          title: "Class-Wise Competency Analytics",
          caption: "Side-by-side cohort competency comparisons, chronological improvement trends, and per-experiment performance analysis."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_010958_0dc80747.webp",
          alt: "SimLab three dedicated portals screen detailing Student, Teacher, and Admin capabilities",
          label: "RBAC Portals",
          title: "Three Dedicated RBAC Portals",
          caption: "Role-preconfigured workspaces tailored for Students, Teachers, and Institutional Administrators with audit trails."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_010942_50f648b3.webp",
          alt: "SimLab Five Dimensions of Practical Mastery and Live Cohort Synchronization breakdown",
          label: "Mastery Engine",
          title: "Competency Engine & Cohort Sync",
          caption: "Weighted 70% practical / 30% Viva mastery decomposition paired with automatic roster and assignment synchronization."
        }
      ]
    },
    {
      id: "ai-interview-system",
      name: "AI Interview System",
      category: "AI-Powered Platform | Full-Stack Engineering",
      timeline: "May 2026 – Jul 2026",
      shortDescription:
        "An AI-powered technical interview platform supporting interactive chat-based interviews, automated candidate evaluation, transcript storage, and an administrative management dashboard.",
      fullDescription:
        "Developed an AI-powered technical interview platform supporting interactive, chat-based interviews and automated candidate evaluation based on interview responses. Powered by OpenAI, Node.js, Supabase, PostgreSQL, and Cloudflare deployment with a full administrative console for prompt configuration and candidate access-code generation.",
      features: [
        "Developed an AI-powered technical interview platform supporting interactive, chat-based interviews and automated candidate evaluation based on interview responses.",
        "Implemented AI-driven evaluation workflows and interview transcript storage using Supabase and PostgreSQL, enabling structured candidate assessment and interview history management.",
        "Built an administrative dashboard for interview management, prompt configuration, and candidate access-code generation, streamlining interview creation and candidate access."
      ],
      techStack: [
        "HTML",
        "CSS",
        "TypeScript",
        "Node.js",
        "Cloudflare",
        "Supabase",
        "OpenAI",
        "PostgreSQL"
      ],
      featured: true,
      githubUrl: "https://github.com/tejastiwari1456/codingwalalh-ai-interview-main",
      statusText: "AI Assessment · Admin Dashboard",
      highlights: [
        "Interactive chat-based technical interviews & AI scoring",
        "Transcript storage & history via Supabase + PostgreSQL",
        "Admin dashboard with prompt config & access-code generator"
      ],
      architectureNotes:
        "TypeScript & Node.js orchestration integrating OpenAI evaluation pipelines with Supabase + PostgreSQL transcript persistence, edge-hosted on Cloudflare with an admin control plane for dynamic prompts and candidate access codes.",
      caseStudy: {
        problem:
          "Hiring teams spend manual hours configuring role-specific interview rounds, invite codes, and unstructured evaluations.",
        built:
          "TypeScript, Node.js, Supabase, and PostgreSQL platform with OpenAI chat scoring, a recruiter Hiring Console, customizable prompt track editor, and 6-character invite-code access.",
        result:
          "Automates technical evaluations and full transcript persistence across 6+ role tracks (SDE 1, Backend, Frontend, Data) deployed on Cloudflare edge.",
        browserUrl: "interview-os.pages.dev/console/setup",
        heroSlideIndex: 2
      },
      slides: [
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_085446_7402c785.webp",
          alt: "Interview OS landing page with Open Hiring Console and Join with an invite code actions",
          label: "Overview",
          title: "Interview OS — Platform Overview",
          caption: "Structured technical hiring platform for preparing role-calibrated interviews, private invite codes, and automated evaluations."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_085503_5fa53b87.webp",
          alt: "Interview OS workspace selector featuring Hiring Console for teams and Join Your Interview for candidates",
          label: "Workspaces",
          title: "Hiring Console & Candidate Join Portal",
          caption: "Dual-entry workspace separating recruiter pipeline management from streamlined candidate access via invite link or 6-character code."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_085526_75be6749.webp",
          alt: "Interview OS Hiring Console Create Interview form with candidate details, prompt track, and duration selector",
          label: "Create Interview",
          title: "Interview Setup & Candidate Configuration",
          caption: "Create timed technical sessions by configuring candidate metadata, target role track (SDE 1, Backend, Frontend), and focus topics."
        },
        {
          src: "/assets/aistudio/Screenshot_2026-11-26_085544_7a62c62f.webp",
          alt: "Interview OS Prompt Library and Prompt Editor showing active interview tracks",
          label: "Prompt Library",
          title: "Prompt Library & Role Track Editor",
          caption: "Centralized prompt management console to customize role tracks, job-level mappings, and opening technical interview questions."
        }
      ]
    }
  ],

  miniProjects: [
    {
      id: "youtube-clone",
      name: "YouTube Clone",
      category: "Frontend UI | Video Interface",
      shortDescription:
        "A frontend web application inspired by YouTube, featuring a familiar video-sharing interface. Built to strengthen frontend development skills, UI structuring, component-based architecture, and responsive web design.",
      fullDescription:
        "A frontend web application inspired by YouTube, featuring a familiar video-sharing interface with structured media grids, category navigation, and an adaptable player layout. Built to strengthen frontend development skills, UI structuring, component-based architecture, and responsive web design across desktop and mobile screens.",
      features: [
        "Structured video-sharing layout with responsive thumbnail grids, channel metadata, and interactive category filtering.",
        "Component-based UI architecture separating header navigation, category filter bar, and video preview cards.",
        "Responsive layout rules that adapt cleanly across desktop, tablet, and mobile viewports.",
        "Clean visual hierarchy modeled after modern video streaming interfaces for effortless content scanning."
      ],
      techStack: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Component Architecture",
        "Responsive Design"
      ],
      featured: false,
      statusText: "Frontend UI",
      highlights: [
        "Familiar video-sharing grid & player hierarchy",
        "Component-based UI structuring",
        "Responsive across screen sizes"
      ],
      architectureNotes:
        "Modular frontend interface organized around reusable navigation, category filter, and media card components with fluid CSS grid layouts and responsive breakpoints."
    },
    {
      id: "amazon-clone",
      name: "Amazon Clone",
      category: "E-Commerce | React & Vite",
      shortDescription:
        "A React-based e-commerce frontend inspired by Amazon, replicating the look and feel of an online shopping platform. Focuses on reusable components, product presentation, and modern frontend development using React and Vite.",
      fullDescription:
        "A React-based e-commerce frontend inspired by Amazon, replicating the look and feel of a full online shopping platform. Engineered with Vite for fast builds and focused on reusable UI components, clear product presentation, pricing/rating cards, and interactive shopping cart state management.",
      features: [
        "Reusable React product card components displaying pricing, ratings, categories, and quick add-to-cart actions.",
        "Replicated e-commerce storefront structure with product showcase rows and dynamic cart item counting.",
        "Fast development and optimized bundling workflow powered by React and Vite.",
        "Clean state synchronization between catalog actions and live cart totals."
      ],
      techStack: [
        "React",
        "Vite",
        "JavaScript",
        "CSS3",
        "Reusable Components"
      ],
      featured: false,
      statusText: "React & Vite",
      highlights: [
        "Reusable React storefront components",
        "Structured product presentation & ratings",
        "Interactive cart quantity & subtotal state"
      ],
      architectureNotes:
        "React + Vite component tree separating catalog data, reusable product presentation cards, and centralized cart state calculations."
    },
    {
      id: "todo-list-app",
      name: "To-Do List Application",
      category: "Productivity | JavaScript & DOM",
      shortDescription:
        "A task management application that allows users to create, organize, and manage daily tasks. Demonstrates JavaScript fundamentals, DOM interactions, state management, and practical application development.",
      fullDescription:
        "A practical task management application that allows users to create, organize, complete, and remove daily tasks smoothly. Built to demonstrate core JavaScript fundamentals, responsive DOM interactions, predictable state management, and clean everyday usability.",
      features: [
        "Instant task creation with input validation to prevent blank entries.",
        "One-click completion toggling and task deletion with immediate UI updates.",
        "Live active vs. completed task tracking for clear daily organization.",
        "Demonstrates event handling, DOM manipulation, and clean state transitions."
      ],
      techStack: [
        "JavaScript",
        "HTML5",
        "CSS3",
        "DOM Manipulation",
        "State Management"
      ],
      featured: false,
      statusText: "JS Fundamentals",
      highlights: [
        "Create, complete, and delete daily tasks",
        "Clean DOM interaction & event handling",
        "Predictable task state management"
      ],
      architectureNotes:
        "Pure state transitions for adding, toggling, and deleting task items paired with immediate DOM synchronization and accessible form controls."
    },
    {
      id: "rock-paper-scissors",
      name: "Rock Paper Scissors",
      category: "Interactive Game | JavaScript Logic",
      shortDescription:
        "An interactive browser-based implementation of the classic Rock Paper Scissors game. Allows users to compete against the computer through real-time choices and game logic, demonstrating JavaScript fundamentals, conditional logic, and event handling.",
      fullDescription:
        "An interactive browser-based implementation of the classic Rock Paper Scissors game where players compete head-to-head against the computer in real time. Highlights JavaScript fundamentals, randomized opponent selection, conditional win/loss/draw evaluation, live score tracking, and responsive event handling.",
      features: [
        "Real-time player vs. computer gameplay with instant round evaluation.",
        "Clean conditional game logic handling all win, loss, and draw match-ups accurately.",
        "Live scoreboard tracking player wins, computer wins, and draws with one-click reset.",
        "Responsive button interactions and clear visual feedback after every move."
      ],
      techStack: [
        "JavaScript",
        "HTML5",
        "CSS3",
        "Game Logic",
        "Event Handling"
      ],
      featured: false,
      statusText: "Interactive Game",
      highlights: [
        "Real-time player vs. computer rounds",
        "Conditional win/loss/draw evaluation",
        "Live scoreboard & instant reset"
      ],
      architectureNotes:
        "Deterministic round resolver comparing player and randomized CPU moves, driving live score state and immediate visual feedback on each click event."
    },
    {
      id: "chatbot-application",
      name: "Chatbot Application",
      category: "Conversational UI | React & Vite",
      shortDescription:
        "A chatbot interface built using React and Vite, providing an interactive conversational experience. Demonstrates component-based development, user interaction handling, and the fundamentals of building chatbot-based web interfaces.",
      fullDescription:
        "An interactive conversational chatbot interface engineered using React and Vite. Focuses on component-based frontend development, smooth message stream rendering, user input handling, quick-prompt interactions, and the foundational patterns behind modern web chatbot UIs.",
      features: [
        "Interactive conversational message stream distinguishing user prompts and bot responses clearly.",
        "Real-time form submission and quick-prompt chips for smooth user interaction.",
        "Modular React component design built with Vite for fast, responsive updates.",
        "Foundational conversational UI patterns including message history state and scroll containment."
      ],
      techStack: [
        "React",
        "Vite",
        "JavaScript",
        "Conversational UI",
        "Component Architecture"
      ],
      featured: false,
      statusText: "React & Vite",
      highlights: [
        "Interactive conversational message stream",
        "Component-based React + Vite setup",
        "Prompt handling & instant bot replies"
      ],
      architectureNotes:
        "Component-driven React + Vite interface managing an ordered conversation state array, controlled text input, and responsive message handlers."
    }
  ],

  certifications: [
    {
      id: "aws-academy-ml-foundations",
      title: "AWS Academy Graduate - Machine Learning Foundations - Training Badge",
      issuer: "AWS Academy",
      year: "2026",
      issuedDate: "Oct 4, 2026",
      category: "AI & Machine Learning",
      verificationUrl: "https://www.credly.com/go/ai267r7b",
      credentialLabel: "credly.com/go/ai267r7b",
      assetUrl: "/assets/aistudio/AWS_Academy_Graduate___Machine_Learning_Foundations___Training_Badge_Badge20261126-21-wftepu_308c6811.pdf",
      assetType: "pdf",
      skillsAcquired: [
        "Machine Learning Foundations",
        "Model Training & Evaluation",
        "Feature Engineering",
        "AWS Cloud ML Workflows (20 Hours)"
      ]
    },
    {
      id: "coursera-supervised-ml",
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI & Stanford Online",
      year: "2026",
      issuedDate: "Sep 23, 2026",
      category: "AI & Machine Learning",
      verificationUrl: "https://coursera.org/verify/JN0W1X76Q2H2",
      credentialLabel: "coursera.org/verify/JN0W1X76Q2H2",
      assetUrl: "/assets/aistudio/Supervised_Machine_Learning_3e30f01e.pdf",
      assetType: "pdf",
      skillsAcquired: [
        "Linear & Logistic Regression",
        "Gradient Descent Optimization",
        "Regularization & Cost Functions",
        "Supervised Learning (Andrew Ng)"
      ]
    },
    {
      id: "oracle-oci-ai-foundations",
      title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
      issuer: "Oracle University",
      year: "2026",
      issuedDate: "Aug 1, 2026",
      credentialId: "102724677OCI26AICFA",
      category: "AI & Machine Learning",
      verificationUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=BCAD53626DBF0B1050E0B97AB957B7E2E77BEDE21D84F204A635B5632FF99C09",
      credentialLabel: "catalog-education.oracle.com/ords/certview",
      assetUrl: "/assets/aistudio/ociai_certificate_02cb0f84.webp",
      assetType: "image",
      skillsAcquired: [
        "OCI AI & Machine Learning Services",
        "Generative AI & LLM Foundations",
        "Deep Learning & Neural Networks",
        "Cloud AI Architecture"
      ]
    },
    {
      id: "hackerrank-problem-solving",
      title: "HackerRank Problem Solving Certificate",
      issuer: "HackerRank",
      year: "2026",
      category: "Problem Solving",
      verificationUrl: "https://www.hackerrank.com/certificates/ab77b4f2d4c9",
      credentialLabel: "hackerrank.com/certificates/ab77b4f2d4c9",
      skillsAcquired: [
        "Data Structures & Algorithms",
        "Time & Space Complexity",
        "Dynamic Programming & Recursion",
        "Graph & Tree Traversal"
      ]
    },
    {
      id: "hackerrank-nodejs",
      title: "HackerRank Node.js Certificate",
      issuer: "HackerRank",
      year: "2026",
      category: "Backend & Full-Stack",
      verificationUrl: "https://www.hackerrank.com/certificates/0061d1e9a620",
      credentialLabel: "hackerrank.com/certificates/0061d1e9a620",
      skillsAcquired: [
        "Node.js Runtime & Event Loop",
        "RESTful API Architecture",
        "Asynchronous Patterns & Streams",
        "Express Backend Services"
      ]
    },
    {
      id: "hackerrank-sql",
      title: "HackerRank SQL Certificate",
      issuer: "HackerRank",
      year: "2026",
      category: "Databases & SQL",
      verificationUrl: "https://www.hackerrank.com/certificates/ec1f2fc7ef95",
      credentialLabel: "hackerrank.com/certificates/ec1f2fc7ef95",
      skillsAcquired: [
        "Complex Relational Joins",
        "Aggregations & Window Functions",
        "Subqueries & Schema Optimization",
        "PostgreSQL / MySQL Querying"
      ]
    },
    {
      id: "oracle-java-foundations",
      title: "Oracle Java Foundations Badge",
      issuer: "Oracle",
      year: "2025",
      category: "Programming",
      skillsAcquired: [
        "Core Java Syntax & Types",
        "Object-Oriented Programming",
        "Inheritance & Polymorphism",
        "Exception Handling & Collections"
      ]
    }
  ],

  achievements: [
    {
      id: "coding-problems-600",
      title: "Cross-Platform Problem Solving",
      metric: "600+",
      sublabel: "Coding Problems Solved",
      description: "Solved problems across LeetCode, HackerRank, and GeeksforGeeks covering DSA, dynamic programming, graphs, and SQL.",
      accent: "blue",
      url: "https://leetcode.com/u/tejas_tiwari_1456/"
    },
    {
      id: "leetcode-rating",
      title: "LeetCode Contest Rating",
      metric: "1514",
      sublabel: "Peak Rating: 1538",
      description: "Competed consistently in timed weekly algorithmic contests focusing on optimal time and space complexity.",
      accent: "amber",
      url: "https://leetcode.com/u/tejas_tiwari_1456/"
    },
    {
      id: "hackerrank-stars",
      title: "HackerRank Proficiency Badges",
      metric: "5★ · 4★ · 3★",
      sublabel: "SQL · Problem Solving · Java",
      description: "Earned verified domain proficiency badges across relational querying, algorithmic thinking, and core Java.",
      accent: "emerald",
      url: "https://www.hackerrank.com/profile/tejastiwari724"
    },
    {
      id: "jee-main-2024",
      title: "JEE Main 2024 Rank Performance",
      metric: "96.7%ile",
      sublabel: "National Engineering Entrance",
      description: "Ranked in the top tier nationwide among over a million engineering entrance candidates.",
      accent: "indigo"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science (AI & ML)",
      institution: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
      location: "Kanpur, Uttar Pradesh",
      duration: "2024 – 2028",
      score: "8.43/10",
      scoreLabel: "CGPA",
      details: [
        "Specialization in Artificial Intelligence and Machine Learning.",
        "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java), DBMS, Operating Systems.",
        "Applied engineering focus on React.js, TypeScript, Node.js, Express.js, PostgreSQL, and AI-integrated applications."
      ]
    },
    {
      degree: "Class XII – Senior Secondary (CBSE)",
      institution: "Kendriya Vidyalaya I.I.T. Kanpur",
      location: "Kanpur, Uttar Pradesh",
      duration: "2023",
      score: "93%",
      scoreLabel: "Percentage",
      details: [
        "Science Stream with Mathematics, Physics, Chemistry, and Computer Science.",
        "Focused analytical preparation in mathematics, physics, and structured problem solving."
      ]
    },
    {
      degree: "Class X – Secondary School (CBSE)",
      institution: "Kendriya Vidyalaya I.I.T. Kanpur",
      location: "Kanpur, Uttar Pradesh",
      duration: "2021",
      score: "95%",
      scoreLabel: "Percentage",
      details: [
        "Comprehensive academic excellence across Mathematics, Science, and foundational computing."
      ]
    }
  ]
};
