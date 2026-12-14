import SectionTitle from "./SectionTitle";
import { projects } from "../data/project";
import ProjectCard from "./ProjectCard";
import FormBuilder from "../assets/images/Form-builder.png"
function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen scroll-mt-24 bg-slate-900 text-white py-20"
        >
                  <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {projects.map((project) => (
            <ProjectCard
                key={project.id}
                project={project}
            />
          ))}

        </div>
      </div>
        </section>
    );
}

export default Projects;
