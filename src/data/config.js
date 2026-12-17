/**
 * ─────────────────────────────────────────────────────────────
 *  Central personal configuration
 *  Edit this one file to update everything on the site.
 *
 *  Any value set to `null` shows up on the page as a dashed
 *  "Add …" placeholder, so you can see what is still missing.
 *  Replace `null` with your real details when you have them.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Joe Joseph',
  firstName: 'Joe',
  initials: 'JJ',
  title: 'Full Stack Developer',
  headline: 'Building Digital Experiences Through Code.',
  roles: ['Full Stack Developer', 'Backend Developer', 'Python Developer', 'Software Engineer'],
  intro:
    'I build fast, reliable web applications end to end with the MERN stack and Python, from clean React interfaces to well-structured APIs and databases.',
  location: null, // e.g. 'Kochi, India'
  availability: 'Open to full-time roles and internships',

  // Put a square photo in /public (e.g. /public/profile.jpg) and set: 'profile.jpg'
  photo: null,

  // Replace /public/resume.pdf with your real resume (keep the same file name).
  resume: 'resume.pdf',
  resumeFileName: 'Joe-Joseph-Resume.pdf',
}

export const links = {
  email: 'joekumbalassery@gmail.com',
  github: 'https://github.com/hpesojeoj',
  linkedin: 'https://www.linkedin.com/in/hpesojeoj/',
}

/**
 * Contact form delivery.
 * Leave null to open the visitor's email app with the message filled in
 * (uses links.email). For direct delivery, create a free form at
 * https://formspree.io and paste its endpoint, e.g. 'https://formspree.io/f/abcdwxyz'.
 */
export const formEndpoint = null

export const about = {
  paragraphs: [
    "I'm a software developer with a BTech in Computer Science and Engineering. I enjoy working across the whole stack: shaping interfaces in React, designing APIs in Node.js and Express, and modelling data in MongoDB.",
    'My studies pulled me toward backend development and artificial intelligence. I like systems that are well structured underneath, and I use Python and machine learning to build software that can classify, explain and make sense of data.',
    "I learn by building. Each project is a chance to pick up a new tool, read the docs properly and ship something that works. I'm now looking for a team where I can grow as an engineer and help build products people rely on.",
  ],
  interests: [
    'Full Stack Development',
    'Backend Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Web Technologies',
  ],
}

/**
 * Skill groups. `icon` is the tool's real logo file in /public/assets/icons
 * (fetched with the taste-skill icons.mjs script); a tool without a logo is shown by name.
 */
export const skillGroups = [
  {
    title: 'Frontend',
    blurb: 'Interfaces that are fast, accessible and responsive.',
    items: [
      { name: 'HTML5', icon: 'html-5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'APIs and services with a clear structure.',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Python', icon: 'python' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Data models that fit the application.',
    items: [{ name: 'MongoDB', icon: 'mongodb' }],
  },
  {
    title: 'AI and machine learning',
    blurb: 'Classifiers, NLP and models that explain themselves.',
    items: [
      { name: 'Flask', icon: 'flask' },
      { name: 'Machine learning' },
      { name: 'NLP' },
      { name: 'LIME and SHAP' },
    ],
  },
  {
    title: 'Mobile',
    blurb: 'Cross-platform apps from one codebase.',
    items: [
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Dart', icon: 'dart' },
    ],
  },
  {
    title: 'Tools',
    blurb: 'Version control and the editor I work in.',
    items: [
      { name: 'Git', icon: 'git-icon' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'visual-studio-code' },
    ],
  },
]

/**
 * Projects. `art` picks the built-in illustration; set `image`
 * to a screenshot in /public (e.g. 'projects/spamshield.webp') to use it instead.
 * Set `github` / `demo` to URLs; a null demo hides the Live demo button.
 */
export const projects = [
  {
    title: 'SpamShield',
    subtitle: 'AI-powered spam detection system',
    description:
      'A full-stack application that detects spam messages with machine learning. Text is turned into TF-IDF features and classified by a Multinomial Naive Bayes model served from a Python Flask service, with a MERN web app as the interface.',
    tags: ['MERN Stack', 'Python', 'Flask', 'Machine Learning', 'TF-IDF', 'Multinomial Naive Bayes'],
    art: 'spam',
    image: null,
    github: null,
    demo: null,
    featured: true,
  },
  {
    title: 'Explainable Meme Classification',
    subtitle: 'Emotion and offensive content detection',
    description:
      'A machine learning and NLP project that classifies memes by emotion and flags offensive content, using LIME and SHAP to show which parts of the input drove each prediction.',
    tags: ['Machine Learning', 'NLP', 'Explainable AI', 'LIME', 'SHAP'],
    art: 'meme',
    image: null,
    github: null,
    demo: null,
  },
  {
    title: 'Instagram Clone',
    subtitle: 'Cross-platform social media app',
    description:
      'A photo-sharing mobile app built with Flutter and Dart, modelled on the core screens of Instagram.',
    // Add 'Firebase' to the tags if your build used it.
    tags: ['Flutter', 'Dart'],
    art: 'insta',
    image: null,
    github: null,
    demo: null,
  },
]

/**
 * Experience timeline. Fill in real entries; null fields show as placeholders.
 * Add or remove objects as needed.
 */
export const experience = [
  {
    role: null, // e.g. 'Software Developer Intern'
    company: null,
    type: 'Internship',
    period: null, // e.g. 'Jun 2025 – Aug 2025'
    location: null,
    points: [], // e.g. ['Built REST APIs with Express and MongoDB']
  },
  {
    role: null,
    company: null,
    type: 'Professional experience',
    period: null,
    location: null,
    points: [],
  },
]

export const education = [
  {
    degree: 'BTech in Computer Science and Engineering',
    institution: null, // e.g. 'Your college or university'
    year: null, // e.g. '2021 – 2025'
    details: null, // e.g. 'CGPA 8.5 / 10 · Final-year project: SpamShield'
  },
]

/** Certifications. Each null entry renders as an "Add certification" card. */
export const certifications = [
  { name: null, issuer: null, date: null, url: null },
  { name: null, issuer: null, date: null, url: null },
  { name: null, issuer: null, date: null, url: null },
  { name: null, issuer: null, date: null, url: null },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
