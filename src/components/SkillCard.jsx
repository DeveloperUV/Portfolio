function SkillCard({ skill }) {
    const Icon = skill.icon;
  return (
    <div 
     tabIndex={0}
     className="group bg-slate-800 rounded-xl p-6 min-h-[220px] text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 cursor-pointer focus:ring-2 focus:ring-blue-500">
      {Icon && (
        <Icon className="text-5xl text-blue-500 mb-4 mx-auto transition-transform duration-300 group-hover:scale-110" />
     )}
      <h3 className="text-xl font-semibold text-white">
        {skill.name}
      </h3>

      <p className="text-slate-500 mt-2">
        {skill.category}
      </p>

      <p className="text-blue-400 mt-2 font-medium mt-1">
        {skill.level}
      </p>
    </div>
  );
}

export default SkillCard;