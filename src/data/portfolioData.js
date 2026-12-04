export const PERSONAL_INFO = {
  name: 'Faisal Mahmud',
  initials: 'FM',
  title: 'AI Engineer Learner',
  heroHeading: "Hello, I'm Faisal Mahmud",
  heroSubtitle: 'An Aspiring AI Engineer',
  heroDescription:
    'Exploring the world of Artificial Intelligence, Machine Learning, and Deep Learning. Passionate about transforming data into meaningful insights and building intelligent solutions through technology.',
  university: 'Daffodil International University',
  department: 'Software Engineering',
  email: 'fmahmud2817@gmail.com',
  phone: '01860041597',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/FaisalMahmudArzu',
      handle: 'FaisalMahmudArzu',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/faisal-mahmud-808766201/',
      handle: 'faisal-mahmud',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/faisal.mahmud.169573',
      handle: 'faisal.mahmud',
    },
    {
      id: 'x',
      label: 'X',
      url: 'https://x.com/Faisal3271',
      handle: '@Faisal3271',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Faisal Mahmud, a Software Engineering student at Daffodil International University with a strong interest in Artificial Intelligence and Machine Learning.",
  "I'm continuously learning Python, data analysis, machine learning algorithms, and deep learning technologies. My goal is to strengthen my technical knowledge and develop intelligent solutions that can solve real-world problems.",
  'I believe in continuous learning, practical experimentation, and growing through new challenges.',
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming-database',
    title: 'Programming & Database',
    description: 'Core languages for computation, scripting, and structured data querying.',
    accent: 'blue',
    gradient: 'from-blue-500 via-indigo-500 to-cyan-400',
    glow: 'group-hover:shadow-blue-500/20',
    badgeClass:
      'bg-blue-500/10 text-blue-700 border-blue-500/25 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/30',
    skills: [
      { id: 'python', name: 'Python', tag: 'Core Language' },
      { id: 'sql', name: 'SQL', tag: 'Structured Queries' },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis & Visualization',
    description: 'Libraries for numerical computing, tabular exploration, and visual storytelling.',
    accent: 'cyan',
    gradient: 'from-cyan-400 via-teal-400 to-blue-500',
    glow: 'group-hover:shadow-cyan-500/20',
    badgeClass:
      'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30',
    skills: [
      { id: 'numpy', name: 'NumPy', tag: 'Array Computing' },
      { id: 'pandas', name: 'Pandas', tag: 'Data Manipulation' },
      { id: 'matplotlib', name: 'Matplotlib', tag: 'Data Plotting' },
      { id: 'seaborn', name: 'Seaborn', tag: 'Statistical Visuals' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description: 'Algorithms and practical toolkits for pattern discovery and predictive modeling.',
    accent: 'purple',
    gradient: 'from-purple-500 via-violet-500 to-pink-500',
    glow: 'group-hover:shadow-purple-500/20',
    badgeClass:
      'bg-purple-500/10 text-purple-700 border-purple-500/25 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-400/30',
    skills: [
      { id: 'machine-learning', name: 'Machine Learning', tag: 'Core Discipline' },
      { id: 'scikit-learn', name: 'Scikit-learn', tag: 'ML Toolkit' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    description: 'Neural architectures and frameworks powering modern intelligent systems.',
    accent: 'pink',
    gradient: 'from-pink-500 via-rose-500 to-orange-400',
    glow: 'group-hover:shadow-pink-500/20',
    badgeClass:
      'bg-pink-500/10 text-pink-700 border-pink-500/25 dark:bg-pink-500/15 dark:text-pink-300 dark:border-pink-400/30',
    skills: [
      { id: 'deep-learning', name: 'Deep Learning', tag: 'Neural Paradigm' },
      { id: 'tensorflow', name: 'TensorFlow', tag: 'DL Ecosystem' },
      { id: 'keras', name: 'Keras', tag: 'Neural API' },
    ],
  },
];

export const LEARNING_JOURNEY_STEPS = [
  {
    id: 'python-programming',
    step: '01',
    title: 'Python Programming',
    stage: 'Foundation',
    description:
      'Building fluency in clean Python syntax, problem-solving logic, and structured data handling as the gateway to AI development.',
    gradient: 'from-blue-500 to-cyan-400',
    dotColor: 'bg-blue-400',
  },
  {
    id: 'data-analysis',
    step: '02',
    title: 'Data Analysis',
    stage: 'Exploration',
    description:
      'Exploring datasets, uncovering patterns, and turning raw numbers into clear visual insights through structured experimentation.',
    gradient: 'from-cyan-400 to-teal-400',
    dotColor: 'bg-cyan-400',
  },
  {
    id: 'machine-learning',
    step: '03',
    title: 'Machine Learning',
    stage: 'Modeling',
    description:
      'Studying classical algorithms, feature representations, and model evaluation to understand how systems learn from data.',
    gradient: 'from-indigo-500 to-purple-500',
    dotColor: 'bg-indigo-400',
  },
  {
    id: 'deep-learning',
    step: '04',
    title: 'Deep Learning',
    stage: 'Representation',
    description:
      'Learning multi-layered architectures and modern frameworks to model complex, high-dimensional patterns.',
    gradient: 'from-purple-500 to-pink-500',
    dotColor: 'bg-purple-400',
  },
  {
    id: 'neural-networks',
    step: '05',
    title: 'Neural Networks',
    stage: 'Architecture',
    description:
      'Understanding how interconnected layers, activations, and optimization work together beneath modern AI systems.',
    gradient: 'from-pink-500 to-rose-400',
    dotColor: 'bg-pink-400',
  },
  {
    id: 'artificial-intelligence',
    step: '06',
    title: 'Artificial Intelligence',
    stage: 'Intelligent Systems',
    description:
      'Working toward combining data, algorithms, and software engineering principles into thoughtful, real-world intelligent solutions.',
    gradient: 'from-orange-400 to-amber-400',
    dotColor: 'bg-orange-400',
  },
];
