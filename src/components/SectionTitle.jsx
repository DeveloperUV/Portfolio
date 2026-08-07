function SectionTitle({ title }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>

      <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full transition-all duration-300"></div>
    </div>
  );
}

export default SectionTitle;