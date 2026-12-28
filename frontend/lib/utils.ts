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
  return listed.some((p) => p.slug === ecommerce.slug) ? listed : [ecommerce, ...listed];
};

// Fallback profile for resilient offline/development experience
export const FALLBACK_PROFILE: Profile = {
  fullName: "Bibhav Pokharel",
  professionalTitle:
    "Advanced Computing Student | Full-Stack PERN & AI/ML Developer",
  shortIntro:
    "Passionate Advanced Computing student and Software Developer specializing in full-stack PERN (PostgreSQL, Express, React, Node.js, Next.js) web applications and applied AI / Machine Learning solutions.",
  aboutDescription:
    "I am an MSc Advanced Computing student at Keele University / British College, holding a BSc in Computer Science and Information Technology (CSIT) from Tribhuvan University (2019–2023). My core focus centers on modern full-stack PERN engineering (Next.js, React, Node.js, Express, PostgreSQL, TypeScript) and applied AI / Machine Learning pipelines in Python (Scikit-learn, neural networks, predictive modeling, NLP). I am committed to clean code, scalable architecture, and continuous learning.",
  profileImage: "/profile.jpg",
  email: CONTACT_EMAIL,
  phone: "[ADD YOUR PHONE]",
  location: "Kathmandu, Nepal / Keele, UK",
  githubUrl: "https://github.com/bob2056",
  linkedinUrl: "https://www.linkedin.com/in/bibhav-pokharel-47669a31a/",
  cvUrl: "[ADD YOUR CV]",
  personalWebsiteUrl: "https://bibhavpokharel.com",
  yearsOfExperience: "1+ Years (Academic & Practical Development)",
  availability: "Available for Full-Stack PERN & AI/ML Developer Roles",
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
    technologies: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Socket.IO", "Tailwind CSS"],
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
  // Frontend
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    level: 95,
    icon: "html",
    order: 1,
  },
  {
    name: "JavaScript (ES6+)",
    category: "Frontend",
    level: 90,
    icon: "javascript",
    order: 2,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: 85,
    icon: "typescript",
    order: 3,
  },
  { name: "React", category: "Frontend", level: 90, icon: "react", order: 4 },
  {
    name: "Next.js",
    category: "Frontend",
    level: 85,
    icon: "nextjs",
    order: 5,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    level: 90,
    icon: "tailwind",
    order: 6,
  },

  // Backend
  { name: "Node.js", category: "Backend", level: 88, icon: "nodejs", order: 1 },
  {
    name: "Express.js",
    category: "Backend",
    level: 88,
    icon: "express",
    order: 2,
  },
  { name: "Python", category: "Backend", level: 85, icon: "python", order: 3 },
  {
    name: "Flask / FastAPI",
    category: "Backend",
    level: 82,
    icon: "flask",
    order: 4,
  },
  {
    name: "RESTful API Architecture",
    category: "Backend",
    level: 88,
    icon: "api",
    order: 5,
  },

  // Database
  {
    name: "SQL / PostgreSQL",
    category: "Database",
    level: 82,
    icon: "postgresql",
    order: 1,
  },

  // Programming
  {
    name: "JavaScript",
    category: "Programming",
    level: 90,
    icon: "javascript",
    order: 1,
  },
  {
    name: "TypeScript",
    category: "Programming",
    level: 86,
    icon: "typescript",
    order: 2,
  },
  {
    name: "Python",
    category: "Programming",
    level: 88,
    icon: "python",
    order: 3,
  },

  // AI / ML
  {
    name: "Machine Learning",
    category: "AI / Machine Learning",
    level: 80,
    icon: "brain",
    order: 1,
  },
  {
    name: "Scikit-learn",
    category: "AI / Machine Learning",
    level: 82,
    icon: "scikit",
    order: 2,
  },
  {
    name: "TensorFlow",
    category: "AI / Machine Learning",
    level: 72,
    icon: "tensorflow",
    order: 3,
  },

  // Tools
  { name: "Git & GitHub", category: "Tools", level: 90, icon: "git", order: 1 },
  { name: "VS Code", category: "Tools", level: 95, icon: "vscode", order: 2 },
  { name: "Postman", category: "Tools", level: 88, icon: "postman", order: 3 },

  // DevOps
  {
    name: "Linux / Bash Scripting",
    category: "DevOps",
    level: 80,
    icon: "linux",
    order: 2,
  },
  {
    name: "CI/CD & Cloud Basics",
    category: "DevOps",
    level: 72,
    icon: "cloud",
    order: 3,
  },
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
