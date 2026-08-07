import {useState} from "react";
import SectionTitle from "./SectionTitle";
import { contact } from "../data/contact";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            alert("Please enter your name.");
            return;
        }

        if (!formData.email.trim()) {
            alert("Please enter your email.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!formData.message.trim()) {
            alert("Please enter your message.");
            return;
        }
        console.log(formData);
        setFormData({
            name: "",
            email: "",
            message: "",
        });
    };

    return (
        <section
            id="contact"
            className="min-h-screen scroll-mt-24 bg-slate-900 text-white py-20"
        >
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle title={contact.title} />
                <div className="grid md:grid-cols-2 gap-12 mt-12">

                    <ContactInfo />

                    <ContactForm
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />

                </div>

            </div>
        </section>
    );
}

export default Contact;