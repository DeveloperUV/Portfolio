import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { contact } from "../data/contact";
function Footer() {
    return (
        <footer className="bg-slate-950 text-white py-10 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
                <h2 className="text-2xl font-bold">
                    {contact.name}
                </h2>
                <p className="text-slate-400 mt-3 max-w-xl">
                    {contact.footerDescription}
                </p>

                <div className="flex gap-6 mt-6 text-2xl">
                    <a
                        href={contact.socialLinks.github}
                        aria-label="Visit my GitHub profile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
                    >
                        <FaGithub />
                    </a>
                    
                    <a
                        href={contact.socialLinks.linkedin}
                        aria-label="Visit my LinkedIn profile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="#home"
                        aria-label="Back to top"
                        className="hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
                    >
                        <FaArrowUp className="animate-bounce"  />
                    </a>
                </div>
                <p className="mt-8 text-sm text-slate-500">
                    © {new Date().getFullYear()} {contact.name}. All Rights Reserved.
                </p>
            </div>
        </footer>
    ); 
}

export default Footer;