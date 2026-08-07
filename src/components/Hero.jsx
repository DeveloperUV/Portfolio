import profileImage from "../assets/images/profile.jpeg";
import {profile} from "../data/profile";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen scroll-mt-24 bg-slate-900 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-blue-400 text-lg mb-2">
            {profile.greeting}
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {profile.name}
          </h1>

          <h2 className="text-2xl text-slate-300 mb-6">
            {profile.title}
          </h2>

          <p className="text-slate-400 leading-8 max-w-xl mb-8">
            {profile.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
             href="Resume_Utkarsh_Vardhan_Sharma.pdf"
             download
             className="bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 px-6 py-3 rounded-lg font-semibold"
            >
              Download Resume
            </a>

            <a
             href="#contact"
             className="bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 px-6 py-3 rounded-lg font-semibold"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={profileImage}
            alt="Utkarsh Sharma"
            className="w-80 h-80 rounded-full object-cover border-4 border-blue-500 shadow-xl transition-transform duration-300 hover:scale-105"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;