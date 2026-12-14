import formBuilderImage from "../assets/images/Form-builder.png";
import portfolioImage from "../assets/images/portfolio.png";
import taskflowImage from "../assets/images/taskflow.png";
export const projects = [
    {
        id: 1,
        title: "Low Code Form Builder",
        description:
        "A full-stack web app for creating, sharing and managing multi-step forms without writing code.",
        technologies: ["React", "TypeScript", "Material UI", "Vite", "Node.js", "Express", "Zod", "PostgreSQL", "Prisma ORM", "Scrypt Password Hashing", "HTTP-only session cookies", "Rate Limiting", "Render", "GitHub"],
        image: formBuilderImage,
        github: "https://github.com/DeveloperUV/Form-Builder",
        live: "https://form-builder-5psb.onrender.com",
    },

    {
    id: 2,
    title: "Portfolio",
    description:
      "A modern, responsive personal portfolio website showcasing my skills, projects, and experience as a Web Developer and Data Analyst. Built with React, Tailwind CSS, and Vite, it features a clean interface, interactive components, and links to my projects and professional profiles.",
    technologies: ["React", "JavaScript", "TailwindCSS", "Vercel", "Github",],
    image: portfolioImage,
    github: "https://github.com/DeveloperUV/Portfolio",
    live: "https://portfolio-utkarsh-d50c.vercel.app",
  },
  {
    id: 3,
    title: "Taskflow",
    description:
      "TaskFlow is a responsive task management dashboard that helps users organize, prioritize, track, and manage daily tasks. It features task creation, editing, deletion, search, filtering, progress tracking, and LocalStorage persistence.",
    technologies: ["Vanilla JavaScript", "HTML5", "CSS3", "Browser LocalStorage", "Git", "GitHub"],
    image: taskflowImage,
    github: "https://github.com/DeveloperUV/taskflow",
    live: "https://developeruv.github.io/taskflow/",
  },
]
