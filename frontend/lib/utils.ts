import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Profile, Project, Skill, GitHubRepo } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString?: string): string {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

export const CONTACT_EMAIL = "bibhav.bale@gmail.com";

// Opens a Gmail draft in the browser, which works without a desktop mail app
export const gmailComposeUrl = (subject = "", body = "") =>
  `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL, su: subject, body })}`;

// Older entries still in the database that are not shown publicly
const UNLISTED_TITLES = [
  "full-stack mern blog platform",
  "interactive web novel reader",
  "odoo business workflow customization",
  "cloud infrastructure & deployment demo",
];

export const isListedProject = (project: Project) =>
  !UNLISTED_TITLES.includes(project.title.trim().toLowerCase());

// The listed API projects, plus the e-commerce entry until the database has it
export const listedProjects = (projects: Project[]) => {
  const listed = projects.filter(isListedProject);
  const [ecommerce] = FALLBACK_PROJECTS;
  const all = listed.some((p) => p.slug === ecommerce.slug) ? listed : [ecommerce, ...listed];
  // E-commerce first, then other full-stack work, then the rest
  const rank = (p: Project) => (p.slug === ecommerce.slug ? 0 : p.category === "Full Stack" ? 1 : 2);
  return [...all].sort((a, b) => rank(a) - rank(b));
};

// Fallback profile for resilient offline/development experience
export const FALLBACK_PROFILE: Profile = {
  fullName: "Bibhav Pokharel",
  professionalTitle:
    "Junior Full-Stack Developer | MERN Stack",
  shortIntro:
    "Junior Full-Stack Developer with an MSc in Advanced Computer Science (Distinction) from Keele University, building web applications with React, Next.js, Node.js and Express.",
  aboutDescription:
    "I hold an MSc in Advanced Computer Science with Distinction from Keele University, studied at British International College, and a BSc in CSIT from Tribhuvan University (2019–2024). I worked as an Odoo ERP Developer Intern at Shreeram Group Pvt Ltd. My core focus is full-stack web development (Next.js, React, Node.js, Express, PostgreSQL, TypeScript). I am looking for MERN Stack and junior full-stack developer roles.",
  profileImage: "/profile.jpg",
  email: CONTACT_EMAIL,
  phone: "[ADD YOUR PHONE]",
  location: "Kathmandu, Nepal / Keele, UK",
  githubUrl: "https://github.com/bob2056",
  linkedinUrl: "https://www.linkedin.com/in/bibhav-pokharel-47669a31a/",
  cvUrl: "[ADD YOUR CV]",
  personalWebsiteUrl: "https://bibhavpokharel.com",
  yearsOfExperience: "1+ Years (Academic & Practical Development)",
  availability: "Available for MERN Stack & Junior Full-Stack Roles",
};

// Fallback featured projects
export const FALLBACK_PROJECTS: Project[] = [
  {
    _id: "p1",
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    shortDescription:
      "E-commerce web app with a Next.js storefront and admin panel on a TypeScript / Express API.",
    fullDescription:
      "A full-stack e-commerce project: a Next.js storefront and admin panel for brands, categories and banners, backed by a TypeScript / Express API with JWT authentication, role-based access, image uploads and real-time chat over Socket.IO.",
    technologies: ["Next.js", "React", "TypeScript", "Express", "MongoDB", "PostgreSQL", "Socket.IO", "Tailwind CSS"],
    category: "Full Stack",
    image: "",
    githubUrl: "https://github.com/bob2056/Ecommerce-simple-crud-app",
    liveUrl: "",
    featured: true,
  },
  {
    _id: "p3",
    title: "Data Visualization & ML Analytics Case Study",
    slug: "data-visualization-ml-analytics",
    shortDescription:
      "Exploratory data analysis, statistical modeling, and machine learning visualization pipelines in Python.",
    fullDescription:
      "Advanced exploratory data analysis and predictive modeling using Python, Pandas, Matplotlib, Seaborn, and Scikit-learn. Explores clustering, feature correlation analysis, and regression modeling with comprehensive visual reports.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Jupyter",
    ],
    category: "AI/ML",
    image: "/projects/data-viz.jpg",
    githubUrl: "https://github.com/bob2056/Data-visualization-case-2-",
    liveUrl: "",
    featured: true,
  },
];

// Fallback skills matching Bibhav's exact profile
export const FALLBACK_SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend', level: 80, icon: 'code', order: 1 },
  { name: 'Next.js', category: 'Frontend', level: 80, icon: 'code', order: 2 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 80, icon: 'code', order: 3 },
  { name: 'shadcn/ui', category: 'Frontend', level: 80, icon: 'code', order: 4 },
  { name: 'Responsive Web Design', category: 'Frontend', level: 80, icon: 'code', order: 5 },
  { name: 'Node.js', category: 'Backend', level: 80, icon: 'code', order: 1 },
  { name: 'Express.js', category: 'Backend', level: 80, icon: 'code', order: 2 },
  { name: 'RESTful APIs', category: 'Backend', level: 80, icon: 'code', order: 3 },
  { name: 'API Integration', category: 'Backend', level: 80, icon: 'code', order: 4 },
  { name: 'Middleware', category: 'Backend', level: 80, icon: 'code', order: 5 },
  { name: 'CRUD', category: 'Backend', level: 80, icon: 'code', order: 6 },
  { name: 'Axios', category: 'Backend', level: 80, icon: 'code', order: 7 },
  { name: 'JWT Authentication', category: 'Backend', level: 80, icon: 'code', order: 8 },
  { name: 'Role-Based Access Control', category: 'Backend', level: 80, icon: 'code', order: 9 },
  { name: 'Socket.IO', category: 'Backend', level: 80, icon: 'code', order: 10 },
  { name: 'File Uploads', category: 'Backend', level: 80, icon: 'code', order: 11 },
  { name: 'Email Integration', category: 'Backend', level: 80, icon: 'code', order: 12 },
  { name: 'Validation & Error Handling', category: 'Backend', level: 80, icon: 'code', order: 13 },
  { name: 'CMS Development', category: 'Backend', level: 80, icon: 'code', order: 14 },
  { name: 'PostgreSQL', category: 'Database', level: 80, icon: 'code', order: 1 },
  { name: 'MongoDB', category: 'Database', level: 80, icon: 'code', order: 2 },
  { name: 'Mongoose', category: 'Database', level: 80, icon: 'code', order: 3 },
  { name: 'Database Design', category: 'Database', level: 80, icon: 'code', order: 4 },
  { name: 'JavaScript', category: 'Programming', level: 80, icon: 'code', order: 1 },
  { name: 'TypeScript', category: 'Programming', level: 80, icon: 'code', order: 2 },
  { name: 'Python', category: 'Programming', level: 80, icon: 'code', order: 3 },
  { name: 'HTML5 & CSS3', category: 'Programming', level: 80, icon: 'code', order: 4 },
  { name: 'Git & GitHub', category: 'Tools', level: 80, icon: 'code', order: 1 },
  { name: 'Linux', category: 'Tools', level: 80, icon: 'code', order: 2 },
  { name: 'Postman', category: 'Tools', level: 80, icon: 'code', order: 3 },
  { name: 'npm', category: 'Tools', level: 80, icon: 'code', order: 4 },
  { name: 'Vercel', category: 'Tools', level: 80, icon: 'code', order: 5 },
  { name: 'Odoo', category: 'Tools', level: 80, icon: 'code', order: 6 },
  { name: 'AI API Integration', category: 'AI / Machine Learning', level: 80, icon: 'code', order: 1 },
];

export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 101,
    name: "BLOG_APP-PERN_STACK-",
    fullName: "bob2056/BLOG_APP-PERN_STACK-",
    description:
      "Full-stack PERN blogging application with TypeScript, authentication, and REST APIs.",
    htmlUrl: "https://github.com/bob2056/BLOG_APP-PERN_STACK-",
    language: "TypeScript",
    stars: 1,
    forks: 0,
    updatedAt: new Date().toISOString(),
    homepage: null,
    topics: ["pern", "react", "nodejs", "typescript", "postgresql"],
    fork: false,
  },
  {
    id: 102,
    name: "WEB_NOVELS",
    fullName: "bob2056/WEB_NOVELS",
    description:
      "Web novel platform and reader built with TypeScript and modern web technologies.",
    htmlUrl: "https://github.com/bob2056/WEB_NOVELS",
    language: "TypeScript",
    stars: 1,
    forks: 0,
    updatedAt: new Date().toISOString(),
    homepage: null,
    topics: ["typescript", "react", "web-novels"],
    fork: false,
  },
  {
    id: 103,
    name: "Data-visualization-case-2-",
    fullName: "bob2056/Data-visualization-case-2-",
    description:
      "Data analytics, visualization, and machine learning case study in Python.",
    htmlUrl: "https://github.com/bob2056/Data-visualization-case-2-",
    language: "Python",
    stars: 0,
    forks: 0,
    updatedAt: new Date().toISOString(),
    homepage: null,
    topics: ["python", "data-science", "machine-learning", "visualization"],
    fork: false,
  },
  {
    id: 104,
    name: "Cloud-Demo",
    fullName: "bob2056/Cloud-Demo",
    description: "Cloud deployment and architecture demonstration repository.",
    htmlUrl: "https://github.com/bob2056/Cloud-Demo",
    language: "HTML",
    stars: 0,
    forks: 0,
    updatedAt: new Date().toISOString(),
    homepage: null,
    topics: ["cloud", "html", "deployment"],
    fork: false,
  },
  {
    id: 105,
    name: "colllegeapp",
    fullName: "bob2056/colllegeapp",
    description: "Academic college portal and management application.",
    htmlUrl: "https://github.com/bob2056/colllegeapp",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: new Date().toISOString(),
    homepage: null,
    topics: ["college-app", "web"],
    fork: false,
  },
];

export const FALLBACK_GITHUB_REPOS = FALLBACK_REPOS;
