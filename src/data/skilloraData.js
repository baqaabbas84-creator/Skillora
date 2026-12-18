export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Career Paths', href: '#career-paths' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export const COURSE_CATEGORIES = [
  'All',
  'Development',
  'AI & Data',
  'Design',
  'CS Fundamentals',
];

export const COURSES = [
  {
    id: 'web-dev',
    title: 'Web Development',
    category: 'Development',
    level: 'Beginner to Intermediate',
    duration: '12 Weeks',
    projects: '6 Real Projects',
    description:
      'Master modern HTML, CSS, JavaScript, React, and responsive UI architecture by building production-ready web apps.',
    iconName: 'Globe',
    accent: 'from-blue-500 to-indigo-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'java-prog',
    title: 'Java Programming',
    category: 'Development',
    level: 'Beginner',
    duration: '10 Weeks',
    projects: '5 Real Projects',
    description:
      'Build a rock-solid foundation in object-oriented programming, collections, exception handling, and backend logic.',
    iconName: 'Coffee',
    accent: 'from-indigo-500 to-purple-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    category: 'CS Fundamentals',
    level: 'Intermediate',
    duration: '14 Weeks',
    projects: '150+ Problems',
    description:
      'Strengthen problem-solving skills with arrays, trees, graphs, dynamic programming, and technical interview patterns.',
    iconName: 'Cpu',
    accent: 'from-purple-500 to-fuchsia-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    category: 'AI & Data',
    level: 'Intermediate',
    duration: '12 Weeks',
    projects: '4 AI Models',
    description:
      'Explore machine learning fundamentals, neural networks, prompt engineering, and applied AI workflows with Python.',
    iconName: 'Sparkles',
    accent: 'from-blue-600 to-violet-600',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    category: 'Design',
    level: 'Beginner',
    duration: '8 Weeks',
    projects: '4 Case Studies',
    description:
      'Learn user research, wireframing, design systems, and interactive prototyping to craft intuitive digital products.',
    iconName: 'Palette',
    accent: 'from-indigo-500 to-blue-500',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    category: 'AI & Data',
    level: 'Beginner to Intermediate',
    duration: '10 Weeks',
    projects: '5 Dashboards',
    description:
      'Turn raw datasets into actionable insights using SQL, Python, spreadsheet modeling, and interactive visualizations.',
    iconName: 'BarChart3',
    accent: 'from-violet-500 to-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

export const CAREER_PATHS = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    description: 'Craft fast, accessible, and interactive user interfaces for modern web applications.',
    skills: ['React.js', 'Tailwind CSS', 'TypeScript', 'Web Performance'],
    iconName: 'Layout',
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    description: 'Design scalable APIs, databases, and server-side architectures that power digital products.',
    skills: ['Java / Node.js', 'REST APIs', 'SQL & NoSQL', 'System Design'],
    iconName: 'Server',
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    description: 'Bridge frontend experiences with robust backend services to ship complete end-to-end apps.',
    skills: ['React & Node', 'Databases', 'Auth & Security', 'Cloud Deployment'],
    iconName: 'Layers',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyze complex datasets, build predictive models, and uncover patterns that drive decisions.',
    skills: ['Python', 'Machine Learning', 'Statistics', 'Data Visualization'],
    iconName: 'LineChart',
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Solve challenging engineering problems with clean architecture, algorithms, and testing.',
    skills: ['DSA', 'OOP Design', 'Git & CI/CD', 'Problem Solving'],
    iconName: 'Code2',
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    description: 'Shape how users experience products through research, empathy, and visual craft.',
    skills: ['Figma', 'User Research', 'Design Systems', 'Prototyping'],
    iconName: 'PenTool',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Industry-Relevant Skills',
    description: 'Curricula designed around the exact tools, frameworks, and workflows modern teams use daily.',
    iconName: 'Briefcase',
  },
  {
    title: 'Beginner-Friendly Learning',
    description: 'Clear, structured lessons that break down complex concepts without assuming prior experience.',
    iconName: 'BookOpen',
  },
  {
    title: 'Practical Projects',
    description: 'Apply every concept immediately by building portfolio-worthy projects instead of just watching videos.',
    iconName: 'FolderGit2',
  },
  {
    title: 'Career Guidance',
    description: 'Structured roadmaps and role-specific advice to help you navigate internships and full-time roles.',
    iconName: 'Compass',
  },
  {
    title: 'Placement Preparation',
    description: 'Targeted coding practice, mock interview guides, and resume reviews to help you stand out.',
    iconName: 'Award',
  },
  {
    title: 'Flexible Learning',
    description: 'Self-paced modules that fit seamlessly around your college classes, exams, or full-time schedule.',
    iconName: 'Clock',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Career Goal',
    description: 'Pick a target role—like Full Stack Developer or Data Scientist—based on your interests and strengths.',
  },
  {
    step: '02',
    title: 'Select Relevant Courses',
    description: 'Follow a curated sequence of beginner-to-advanced courses tailored to your chosen career path.',
  },
  {
    step: '03',
    title: 'Learn Through Practical Projects',
    description: 'Build real-world applications, analyze datasets, or design case studies to cement your skills.',
  },
  {
    step: '04',
    title: 'Become Career Ready',
    description: 'Polish your portfolio, practice technical interviews, and step into opportunities with confidence.',
  },
];

export const LEARNING_RESOURCES = [
  {
    title: 'Free Coding Resources',
    description: 'Interactive cheat sheets, starter templates, and curated coding exercises to sharpen your fundamentals.',
    tag: 'Open Access',
    iconName: 'Terminal',
  },
  {
    title: 'Interview Preparation',
    description: 'Structured checklists covering behavioral rounds, system thinking, and coding round strategies.',
    tag: 'Career Prep',
    iconName: 'CheckCircle2',
  },
  {
    title: 'Resume Building Tips',
    description: 'Actionable templates and bullet-point frameworks to highlight your projects and technical skills.',
    tag: 'Templates',
    iconName: 'FileText',
  },
  {
    title: 'Technical Interview Questions',
    description: 'Topic-wise practice questions for Java, Web Development, SQL, and Data Structures & Algorithms.',
    tag: 'Practice Bank',
    iconName: 'HelpCircle',
  },
  {
    title: 'Career Guidance Blogs',
    description: 'Practical articles on choosing a tech stack, building in public, and landing your first internship.',
    tag: 'Insights',
    iconName: 'Newspaper',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Aarav Mehta',
    role: 'Final Year B.Tech Student',
    quote:
      'Skillora helped me move from scattered tutorials to a clear Web Development roadmap. Building real projects gave me the confidence to talk about my work in interviews.',
    initials: 'AM',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Priya Nair',
    role: 'Aspiring Data Analyst',
    quote:
      'The Data Analytics track broke down SQL and Python into manageable steps. Having structured practice alongside resume tips made my preparation feel purposeful.',
    initials: 'PN',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Junior UI/UX Designer',
    quote:
      'I loved how practical the UI/UX Design course was. Instead of just theory, I finished with clean case studies and a much stronger understanding of design systems.',
    initials: 'RK',
    gradient: 'from-purple-500 to-blue-600',
  },
];

export const FAQS = [
  {
    question: 'Who is Skillora designed for?',
    answer:
      'Skillora is built for college students, recent graduates, and early-career professionals who want structured, practical training in software development, AI, data, and design.',
  },
  {
    question: 'Do I need prior coding experience to start?',
    answer:
      'No. Many of our foundational courses—including Web Development, Java Programming, UI/UX Design, and Data Analytics—start from the basics and guide you step by step.',
  },
  {
    question: 'How do Career Paths differ from individual courses?',
    answer:
      'Individual courses focus on a specific skill or technology, while Career Paths combine multiple courses, projects, and interview prep into a complete roadmap for a target job role.',
  },
  {
    question: 'Can I learn at my own pace alongside college classes?',
    answer:
      'Yes! All Skillora modules are self-paced with flexible milestones so you can balance your coursework, exams, and skill-building without stress.',
  },
  {
    question: 'Are the learning resources free to explore?',
    answer:
      'Yes, our Learning Resources hub—including coding cheat sheets, resume tips, and technical interview guides—is accessible to help you get started right away.',
  },
];
