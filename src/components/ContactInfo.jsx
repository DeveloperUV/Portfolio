import { contact } from "../data/contact";
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-3xl font-bold text-white">
          {contact.subtitle}
        </h3>

        <p className="text-slate-400 mt-4 leading-8">
          {contact.description}
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-lg font-semibold text-blue-400">
            Email
          </h4>

          <a
             href={`mailto:${contact.email}`}
             className="text-slate-300 hover:text-blue-400 transition-colors" 
          >
            {contact.email} 
          </a>
          
        </div>

        <div>
          <h4 className="text-lg font-semibold text-blue-400">
            Phone
          </h4>

          <a
            href={`tel:${contact.phone}`}
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            {contact.phone}
          </a>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-blue-400">
            Location
          </h4>

          <p className="text-slate-300">
            {contact.location}
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-blue-400">
            GitHub
          </h4>

          <a
            href={contact.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my GitHub profile"
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            {contact.socialLinks.github}
          </a>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-blue-400">
            LinkedIn
          </h4>

          <a
            href={contact.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            {contact.socialLinks.linkedin}
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;