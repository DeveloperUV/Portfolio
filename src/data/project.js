import formBuilderImage from "../assets/images/Form-builder.png";
import portfolioImage from "../assets/images/portfolio.png";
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
    title: "Project Two",
    description:
      "This is another placeholder project. You can update it whenever you complete a new project.",
    technologies: ["React", "JavaScript", "TailwindCSS", "Vercel", "Github",],
    image: portfolioImage,
    github: "https://github.com/DeveloperUV/Portfolio",
    live: "https://portfolio-utkarsh-d50c.vercel.app",
  },
  {
    id: 3,
    title: "Project Three",
    description:
      "Showcase your best work here. Add screenshots, GitHub links and live demos.",
    technologies: ["JavaScript", "React"],
    image: "https://placehold.co/600x400?text=Project+3",
    github: "#",
    live: "#",
  },
]
