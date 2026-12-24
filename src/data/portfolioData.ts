export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'web' | 'tools' | 'competencies';
  verifiedInResume: boolean;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  statusLabel: 'Platform Concept' | 'Live Web Application';
  description: string;
  highlights: string[];
  technologies: string[];
  techNote?: string;
  visualType: 'bidding' | 'realestate' | 'portfolio';
  primaryActionLabel: string;
  secondaryActionLabel: string;
  liveUrl: string | null;
  repoUrl: string | null;
  repoPlaceholderNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  entryType: string;
  completionDate: string;
  certificateUrl: string;
  verificationNote: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    animatedRoles: string[];
    headline: string;
    supportingText: string;
    statusText: string;
    summary: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumePdfPath: string;
    resumeDownloadFilename: string;
    languages: string[];
    areasOfInterest: string[];
    softSkills: string[];
  };
  education: {
    institution: string;
    shortInstitution: string;
    degree: string;
    branch: string;
    duration: string;
    expectedGraduation: string;
    location: string;
    coursework: string[];
  };
  journey: JourneyMilestone[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Barnan Mandal',
    role: 'Information Technology Student | Aspiring Software Developer',
    animatedRoles: [
      'Information Technology Student',
      'Aspiring Software Developer',
      'Web Technologies Explorer',
      'Practical Problem Solver',
    ],
    headline: 'Building Ideas Into Digital Experiences.',
    supportingText:
      "I'm an Information Technology student at VIT Vellore passionate about software development, web technologies, problem-solving, and emerging technologies. I enjoy learning new skills and turning ideas into practical projects.",
    statusText: 'Open to Learning & Opportunities',
    summary:
      'Motivated Information Technology student at VIT Vellore with a strong interest in software development, problem-solving, and emerging technologies. Eager to apply programming fundamentals to practical projects, develop technical expertise, and collaborate with innovative teams. Seeking opportunities to learn, contribute, and grow through software development internships and hands-on projects.',
    location: 'Vellore, Tamil Nadu, India',
    email: 'barnanchamp2008@gmail.com',
    phone: '+91 7318781399',
    github: 'https://github.com/Barnan2008',
    linkedin: 'https://www.linkedin.com/in/barnan-mandal-750b6b419/',
    resumePdfPath: '/assets/aistudio/Barnan_Mandal_-_Resume_a91adaa5.pdf',
    resumeDownloadFilename: 'Barnan_Mandal_-_Resume.pdf',
    languages: ['English', 'Hindi', 'Bengali'],
    areasOfInterest: [
      'Software Development',
      'Web Technologies',
      'Artificial Intelligence',
      'Problem-Solving',
    ],
    softSkills: [
      'Communication',
      'Team Collaboration',
      'Adaptability',
      'Time Management',
      'Willingness to Learn',
    ],
  },
  education: {
    institution: 'Vellore Institute of Technology, Vellore',
    shortInstitution: 'VIT Vellore',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Information Technology',
    duration: '2026 – 2030',
    expectedGraduation: '2030',
    location: 'Vellore, Tamil Nadu, India',
    coursework: [
      'Programming Fundamentals',
      'Mathematics for Computing',
      'Computer Science Fundamentals',
    ],
  },
  journey: [
    {
      id: 'vit-btech',
      period: '2026 – Present',
      title: 'B.Tech in Information Technology',
      organization: 'Vellore Institute of Technology, Vellore',
      description:
        'Building core academic foundations in Programming Fundamentals, Mathematics for Computing, and Computer Science Fundamentals.',
    },
    {
      id: 'programming-core',
      period: 'Core Foundations',
      title: 'Programming & Algorithmic Problem-Solving',
      organization: 'Python & C++',
      description:
        'Practicing structured programming, logical thinking, and clean code habits while managing source workflows with Git, GitHub, and VS Code.',
    },
    {
      id: 'web-concepts',
      period: 'Project Exploration',
      title: 'Web Interfaces & Platform Concepts',
      organization: 'Self-Directed Development',
      description:
        'Designing and prototyping responsive web applications and full-stack concepts across real-time bidding, property discovery, and personal branding.',
    },
    {
      id: 'graduation-horizon',
      period: 'Expected 2030',
      title: 'Undergraduate Degree & Software Internships',
      organization: 'Open to Internships & Collaborative Projects',
      description:
        'Actively seeking software engineering internships, hackathons, and collaborative student engineering projects to contribute and grow.',
    },
  ],
  skills: [
    {
      id: 'python',
      name: 'Python',
      category: 'languages',
      verifiedInResume: true,
      summary: 'Scripting, programming fundamentals, and structured problem-solving.',
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'languages',
      verifiedInResume: true,
      summary: 'Core compiled language for algorithms, memory concepts, and logic.',
    },
    {
      id: 'html',
      name: 'HTML',
      category: 'web',
      verifiedInResume: true,
      summary: 'Semantic document structure and accessible web markup.',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'web',
      verifiedInResume: true,
      summary: 'Responsive layouts, Flexbox/Grid systems, and modern styling.',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'web',
      verifiedInResume: true,
      summary: 'Interactive client-side behavior, DOM manipulation, and asynchronous flows.',
    },
    {
      id: 'git',
      name: 'Git',
      category: 'tools',
      verifiedInResume: true,
      summary: 'Distributed version control, branching, and change tracking.',
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'tools',
      verifiedInResume: true,
      summary: 'Code hosting, repository management, and team collaboration.',
    },
    {
      id: 'vscode',
      name: 'Visual Studio Code',
      category: 'tools',
      verifiedInResume: true,
      summary: 'Primary development environment for coding, debugging, and extensions.',
    },
    {
      id: 'problem-solving',
      name: 'Problem-Solving',
      category: 'competencies',
      verifiedInResume: true,
      summary: 'Breaking complex requirements down into clear, testable steps.',
    },
    {
      id: 'logical-thinking',
      name: 'Logical Thinking',
      category: 'competencies',
      verifiedInResume: true,
      summary: 'Structured reasoning for algorithms, state flows, and edge cases.',
    },
    {
      id: 'teamwork',
      name: 'Teamwork',
      category: 'competencies',
      verifiedInResume: true,
      summary: 'Clear communication, adaptability, and collaborative execution.',
    },
  ],
  projects: [
    {
      id: 'realtime-bidding',
      title: 'Real-Time Bidding Platform',
      subtitle: 'Interactive Live Auction Concept',
      statusLabel: 'Platform Concept',
      description:
        'A platform concept focused on real-time online bidding, interactive user experiences, and live bid updates.',
      highlights: [
        'Developed a demo platform concept for real-time online bidding.',
        'Explored live bid updates and interactive user experiences.',
        'Focused on responsive design and real-time communication patterns.',
      ],
      technologies: ['JavaScript', 'WebSockets', 'HTML', 'CSS'],
      techNote: 'Stack listed per resume; editable in Portfolio Settings if updated.',
      visualType: 'bidding',
      primaryActionLabel: 'View Project',
      secondaryActionLabel: 'GitHub Repository',
      liveUrl: null,
      repoUrl: null,
      repoPlaceholderNote:
        'Resume lists placeholder github.com/your-username/Realtime-Bidding. Add the exact repository URL once published, or visit @Barnan2008 on GitHub.',
    },
    {
      id: 'real-estate-listing',
      title: 'Real Estate Listing Platform',
      subtitle: 'Property Discovery & Management Concept',
      statusLabel: 'Platform Concept',
      description:
        'A property listing platform concept that allows users to browse properties, filter listings, and explore property management features.',
      highlights: [
        'Designed a platform concept for browsing and listing properties.',
        'Planned multi-criteria property filtering by category, price, and location.',
        'Explored user authentication workflows and property management features.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Database'],
      techNote: 'Database layer customizable based on final implementation.',
      visualType: 'realestate',
      primaryActionLabel: 'Live Demo',
      secondaryActionLabel: 'View Code',
      liveUrl: null,
      repoUrl: null,
      repoPlaceholderNote:
        'Live demo and repository URLs are not yet attached in the resume. Inspect the concept architecture or link URLs in Portfolio Settings.',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio Website',
      subtitle: 'Developer Showcase & Resume Hub',
      statusLabel: 'Live Web Application',
      description:
        'A personal website designed to showcase my skills, projects, and technical journey.',
      highlights: [
        'Created a personal website to showcase technical skills, academic background, and projects.',
        'Focused on a clean interface, responsive layouts across desktop and mobile, and accessible navigation.',
        'Includes downloadable PDF resume integration and direct contact channels.',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
      visualType: 'portfolio',
      primaryActionLabel: 'Live Demo',
      secondaryActionLabel: 'View Code',
      liveUrl: '#home',
      repoUrl: 'https://github.com/Barnan2008',
    },
  ],
  certifications: [
    {
      id: 'cert-cloud-google',
      title: 'Cloud Computing',
      issuer: 'Google',
      entryType: 'Coursework / Learning Credential',
      completionDate: '',
      certificateUrl: '',
      verificationNote: 'Listed on resume. Add completion date or verification URL if applicable.',
    },
    {
      id: 'cert-python-youtube',
      title: 'Python',
      issuer: 'YouTube',
      entryType: 'Self-Directed Video Coursework',
      completionDate: '',
      certificateUrl: '',
      verificationNote: 'Self-paced Python learning resource listed on resume.',
    },
    {
      id: 'cert-webdev-hostinger',
      title: 'Web Development Course',
      issuer: 'Hostinger',
      entryType: 'Web Development Training',
      completionDate: '',
      certificateUrl: '',
      verificationNote: 'Listed on resume. Add completion date or credential link when verified.',
    },
  ],
};

export const STORAGE_KEY = 'barnan_portfolio_customizations_v1';
