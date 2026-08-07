import SectionTitle from "./SectionTitle";
import SkillCard from "./SkillCard";
import { skills } from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen scroll-mt-24 bg-slate-900 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Skills" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;