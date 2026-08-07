function Navbar() {
  return (
    <nav 
     aria-label="Main navigation"
     className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        
          <a
           href="#home"
           className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-colors"
          >
              Utkarsh
          </a>
          
        

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-400 transition-colors duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-blue-400 transition-colors duration-300">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-blue-400 transition-colors duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-400 transition-colors duration-300">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;