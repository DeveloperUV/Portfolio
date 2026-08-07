import profileImage from "../assets/images/profile.jpeg";
import {about} from "../data/about";
import { FaCheckCircle } from "react-icons/fa";
function About() {
    return (
        <section 
            id="about"
            className="min-h-screen scroll-mt-24 bg-slate-900 text-white flex items-center"
        >
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div className="flex justify-center">
                    <img
                        src={profileImage}
                        alt="Utkarsh Sharma"
                        className=" w-80 h-80 object-cover rounded-2xl shadow-2xl transition-transform duration-300 hover:scale-105"
                    />
                </div>

                <div>
                    <h2 className="text-4xl font-bold text-white mb-4">
                        {about.title}
                    </h2>

                    <h3 className="text-2xl font-semibold text-blue-400 mb-6">
                        {about.heading}
                    </h3>

                    <p className="text-slate-300 leading-8 mb-8">
                        {about.description}
                    </p>

                    <ul className="mt-6 space-y-2">
                        {about.highlights.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-3 text-slate-300"
                            >
                                <FaCheckCircle className="text-blue-500" />
                                {item}
                            
                            </li>))

                        }
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default About;