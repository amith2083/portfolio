import {
  Github,
  Linkedin,
  Home,
  User,
  Briefcase,
  FolderOpen,
  Mail,
  Download,
  ExternalLink,
} from "lucide-react";

// Hero
export const heroIcons = [
  {
    href: "https://github.com/amith2083",
    icon: <Github className="w-5 h-5" />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/amith-k-m/",
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn",
  },
];

// About
export const aboutData = [
  { title: "Github Repos", amount: 16 },
  { title: "Projects", amount: 3 },
];

export const aboutText =
  "Hi, I'm Amith – a MERN Stack Developer passionate about building full-stack web applications. I work with JavaScript, TypeScript, Node.js, Express.js, and MongoDB to develop fast, scalable, and secure back-end systems. On the front end, I use React to create dynamic, responsive user interfaces that deliver smooth experiences across devices. I enjoy turning ideas into functional, user-friendly applications and writing clean, maintainable code that performs well. Always learning, always building.";

// Skills
export const skillsData = [
  { name: "HTML", image: "/skills/html.png" },
  { name: "CSS", image: "/skills/css.png" },
  { name: "JavaScript", image: "/skills/JavaScript.png" },
  { name: "TailwindCSS", image: "/skills/tailwind.png" },
  { name: "ReactJS", image: "/skills/react.png" },
  { name: "TypeScript", image: "/skills/TypeScript.png" },
  { name: "NextJS", image: "/skills/nextjs.png" },
  { name: "NodeJS", image: "/skills/Node.js.png" },
  { name: "MongoDB", image: "/skills/mongodb.png" },
  { name: "Redux", image: "/skills/redux.png" },
  { name: "TanStack Query", image: "/skills/query.png" },
  { name: "Framer Motion", image: "/skills/framer.png" },
  { name: "ShadCN", image: "/skills/shadcn.png" },
  { name: "Github", image: "/skills/github.png" },
  { name: "JWT", image: "/skills/jwt.png" },
  { name: "OAuth 2.0", image: "/skills/oauth.png" },
  { name: "Razorpay", image: "/skills/razorpay.png" },
  { name: "Stripe", image: "/skills/stripe.png" },
  { name: "Docker", image: "/skills/Docker.png" },
  { name: "Redis", image: "/skills/Redis.png" },
  { name: "CI/CD (GitHub Actions)", image: "/skills/ci-cd.png" },
  { name: "SOLID Principles", image: "/skills/Solid-principles.png" },
  { name: "AWS (EC2, S3)", image: "/skills/AWS.png" },
];


// Projects
export const projectsData = [
  {
    name: "AI-Powered Learning Management System",
    description:
      "Full-featured Educational Platform with course management and progress tracking.",
    github: "https://github.com/amith2083/LMS-Backend",
 demo: "https://skillseedlms.vercel.app/",
 youtube: "https://www.youtube.com/watch?v=-mKrRHHC-zk",
  image: "/projects/lms.png",
    tech: ["TypeScript", "NodeJs", "MongoDB", "NextJs", "TanStack Query"],
  },
  {
    name: "Ecommerce",
    description:
      "Full-stack e-commerce platform with product management, cart, and payments.",
    github: "https://github.com/amith2083/full_stack_ecommerce_mern",
    demo: "https://trendzcart.vercel.app/",
     image: "/projects/ecommerce.png",
    tech: [
      "TailwindCSS",
      "JavaScript",
      "NodeJs",
      "MongoDB",
      "ReactJs",
      "Redux",
    ],
  },
  {
    name: "chatSphere",
    description:
      "AI-powered chat application built with Gemini API and Firebase.",
    demo: "https://chatsphere-ai.netlify.app/",
    github: "https://github.com/amith2083/Gemini-Powered-DevTool",
     image: "/projects/chat.png",
    tech: ["TailwindCSS", "ReactJs", "JavaScript", "Firebase"],
  },

  // {
  //   name: "Todo App",
  //   description:
  //     "Minimalist task management app with clean UI and local storage.",
  //   github: "https://github.com/amith2083/todo/tree/master",
  //   demo: "https://amith2083.github.io/todo/",
  //   tech: ["JavaScript", "TailwindCSS", "ReactJs"],
  // },
 
];

export const projectsButton = [
  "All",
  "JavaScript",
  "NodeJs",
  "MongoDB",
  "ReactJs",
  "Redux",
  "TailwindCSS",
  "TanStack Query",
  "NextJs",
  "TypeScript",
  "Firebase",
];

// Navbar
export const navbarData = [
  { id: "home", name: "Home", icon: <Home className="w-4 h-4" /> },
  { id: "about", name: "About", icon: <User className="w-4 h-4" /> },
  { id: "skills", name: "Skills", icon: <Briefcase className="w-4 h-4" /> },
  {
    id: "projects",
    name: "Projects",
    icon: <FolderOpen className="w-4 h-4" />,
  },
  { id: "contact", name: "Contact", icon: <Mail className="w-4 h-4" /> },
];
