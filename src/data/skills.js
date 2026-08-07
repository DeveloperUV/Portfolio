import { 
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
    FaPython,
    } from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  } from "react-icons/si";

export const skills = [
    {
        id: 1,
        name: "React",
        category: "Frontend",
        level: "Intermediate",
        icon: FaReact,
    },
    {
        id: 2,
        name: "JavaScript",
        category: "Programming Language",
        level: "Intermediate",
        icon: SiJavascript,
    },
    {
        id: 3,
        name: "Tailwind CSS",
        category: "Frontend",
        level: "Intermediate",
        icon: SiTailwindcss,
    },
    {
        id: 4,
        name: "HTML5",
        category: "Frontend",
        level: "Intermediate",
        icon: FaHtml5,
    },
    {
        id: 5,
        name: "CSS3",
        category: "Frontend",
        level: "Intermediate",
        icon: FaCss3Alt,
    },
    {
        id: 6,
        name: "MySQL",
        category: "Database",
        level: "Intermediate",
        icon: SiMysql,
    },
    {
        id: 7,
        name: "Git",
        category: "Version Control",
        level: "Beginner",
        icon: FaGitAlt,
    },
    {
        id: 8,
        name: "GitHub",
        category: "Version Control",
        level: "Beginner",
        icon: FaGithub,
    }
    
];