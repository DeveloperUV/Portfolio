import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
function ProjectCard({ project }) {
  return (
    <div
     className="group bg-slate-800 
     border 
     border-slate-700 
     rounded-2xl 
     overflow-hidden 
     shadow-xl 
     hover:shadow-2xl 
     transform hover:-translate-y-3 
     hover:shadow-blue-500/20 
     transition-all 
     duration-300">
        <div 
         className="relative overflow-hidden">
                    <img
                     loading="lazy"
                     src={project.image}
                     alt={project.title}
                     className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
        </div>


        <div className="p-6">
            <h3 
             className="text-2xl 
             font-bold 
             text-white mb-3"
            >
                {project.title}
            </h3>

            <p
             className="text-slate-400 
             leading-7 
             mb-5 
             line-clamp-2"
            >

                {project.description}

            </p>

            <div
             className="flex 
             flex-wrap 
             gap-2 
             mb-6"
            >
                {project.technologies.map((tech) => (
                    <span 
                     key={tech}
                     className="bg-blue-500/20 text-blue-300 text-xs font-medium px-3 py-1 rounded-full border border-blue-500/30">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="flex gap-4">
                <a 
                 href={project.github}
                 aria-label={`View ${project.title} source code on GitHub`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex-1 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 hover:-translate-y-1 transition-all duration-300 py-3 rounded-lg"
                >
                    <FaGithub aria-hidden="true" />
                    GitHub
                </a>

                <a 
                 href={project.live}
                 aria-label={`View live demo of ${project.title}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 py-3 rounded-lg"
                >
                    <FiExternalLink aria-hidden="true" />
                    Live Demo
                </a>
            </div>
        </div>
    </div>
  );
}

export default ProjectCard;