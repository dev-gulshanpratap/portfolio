// Declaring Client Component //
"use client"

// Importing Packages //
import { useState } from 'react';
import SendMessage from '../app/Server';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';

// Exporting Default Function for Contact //
export default function Contact() {
    const [error, setError] = useState({ status: false, value: "" });

    // Contact Information //
    const contactInfo = [
        {
            icon: faEnvelope,
            title: "Email",
            value: "gulshanpratap42@gmail.com",
            link: "mailto:gulshanpratap42@gmail.com",
            color: "#ea4335",
            description: "Direct email inquiry",
        },
        {
            icon: faPhone,
            title: "Phone",
            value: "+91 7355278994",
            link: "tel:+917355278994",
            color: "#34a853",
            description: "Call or WhatsApp",
        },
        {
            icon: faLinkedin,
            title: "LinkedIn",
            value: "in/dev-gulshanpratap",
            link: "https://www.linkedin.com/in/dev-gulshanpratap/",
            color: "#0077b5",
            description: "Professional network",
        },
        {
            icon: faGithub,
            title: "GitHub",
            value: "dev-gulshanpratap",
            link: "https://github.com/dev-gulshanpratap",
            color: "#333333",
            description: "Code repositories",
        },
    ];

    // Function to handle form submission //
    const handleFormSubmission = async (event) => {
        // Preventing Error and getting formData //
        event.preventDefault();
        const formData = { name: event.target.name.value, email: event.target.email.value, subject: event.target.subject.value, message: event.target.message.value };

        // Checking For Errors in Data //
        if (!(/^[A-Za-z\s]+$/).test(formData.name) || formData.name.length > 20 || formData.length < 5) {
            setError({ status: true, value: "Name must be 5-20 characters with only alphabets." });
        } else if (formData.email.length > 50 || formData.email.length < 5 || !formData.email.includes("@") || !formData.email.includes(".")) {
            setError({ status: true, value: "Email address is malformed." });
        } else if (!(/^[A-Za-z\s]+$/).test(formData.subject) || formData.subject.length > 50 || formData.subject < 5) {
            setError({ status: true, value: "Subject must be 5-50 characters with only alphabets." });
        } else if (formData.message.length > 200 || formData.message.length < 10) {
            setError({ status: true, value: "Message must be 10-200 characters." });
        } else {
            // If no errors found in data //
            event.target.name.value = "";
            event.target.email.value = "";
            event.target.subject.value = "";
            event.target.message.value = "";
            setError(await SendMessage(formData));
        }
    }

    // Returning JSX //
    return (
        <section id="contacts" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                    <FontAwesomeIcon icon={faEnvelope} className="text-emerald-600 dark:text-emerald-400" />
                    Get In Touch
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Let&apos;s Build Together
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                    I am actively seeking software engineering opportunities and data roles. Reach out directly or send a message below.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 items-start">
                {/* Contact Form */}
                <div className="lg:col-span-7 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center">
                            <FontAwesomeIcon icon={faEnvelope} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Send a Direct Message</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">I respond to inquiries promptly within 24 hours.</p>
                        </div>
                    </div>

                    <form className="flex flex-col gap-4" onSubmit={handleFormSubmission}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Gulshan Pratap"
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950 transition duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                                <input
                                    type="text"
                                    name="email"
                                    placeholder="name@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950 transition duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                placeholder="Software Engineering Opportunity"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950 transition duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Message</label>
                            <textarea
                                name="message"
                                rows={4}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm resize-none outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950 transition duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                placeholder="Hi Gulshan, I saw your portfolio and would like to discuss..."
                            ></textarea>
                        </div>
                        {error.status && (
                            <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 font-semibold px-3 py-2 rounded-xl">
                                {error.value}
                            </p>
                        )}
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 dark:hover:bg-emerald-500 transition duration-200 cursor-pointer"
                        >
                            Send Message &rarr;
                        </button>
                    </form>
                </div>

                {/* Direct Contact Cards */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                    {contactInfo.map((element, key) => {
                        return (
                            <a
                                key={key}
                                href={element.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition duration-200 group"
                            >
                                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 group-hover:bg-slate-900 dark:group-hover:bg-emerald-600 group-hover:text-white transition duration-200 text-slate-700 dark:text-slate-300">
                                    <FontAwesomeIcon icon={element.icon} style={{ fontSize: "18px" }} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{element.title}</h4>
                                        <span className="text-xs text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">&rarr;</span>
                                    </div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{element.value}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{element.description}</p>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}