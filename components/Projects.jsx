// Declaring Client Component //
"use client"

// Importing Packages //
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faCheck, faRocket, faHandshake, faTh, faGlobe, faCogs, faStar, faMicrochip, faChartLine, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import TiltCard from './TiltCard';

// Exporting Default Function for Projects //
export default function Projects() {
    // State for filter change //
    const [filterState, setFilterState] = useState("all");

    // Projects list matching CV //
    const projects = [
        {
            title: "SmartMed Box – Intelligent Medication Verification",
            period: "Mar'26 - Present",
            category: "iot",
            categoryBadge: "IoT & Embedded",
            badgeColor: "bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
            technologies: ["ESP32", "Embedded C", "IoT", "GSM", "GPS", "DS3231 RTC"],
            description: "Developed an IoT-based smart medication box using ESP32 to improve medicine adherence for elderly patients. Implemented voice reminders, RTC scheduling, physical intake verification using magnetic reed switches, and live GPS SOS alerts to caregivers.",
            features: ["Voice Reminders & Scheduling", "Reed Switch Intake Verification", "Live GPS & SOS Alerting", "Offline Battery & Night Lamp"],
            githubUrl: "https://github.com/dev-gulshanpratap",
            status: "Ongoing"
        },
        {
            title: "Earthquake Data Analysis Dashboard",
            period: "Jun'26 - Jul'26",
            category: "data-science",
            categoryBadge: "Data Science & ML",
            badgeColor: "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
            technologies: ["Python", "Streamlit", "Pandas", "NumPy", "Scikit-Learn", "Plotly"],
            description: "Developed an interactive earthquake data analysis dashboard using Kaggle historical earthquake data. Performed data preprocessing, exploratory data analysis (EDA), and trained Scikit-learn ML models to identify earthquake trends and magnitude distribution.",
            features: ["Exploratory Data Analysis (EDA)", "ML Predictive Models", "Interactive Plotly Visualizations", "Country-wise Trend Insights"],
            githubUrl: "https://github.com/dev-gulshanpratap",
            status: "Completed"
        },
        {
            title: "KhataBook – Digital Ledger Management System",
            period: "Mar'26 - Jun'26",
            category: "web-app",
            categoryBadge: "Full-Stack Web App",
            badgeColor: "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
            technologies: ["Java", "Spring Boot", "React.js", "Vite", "REST API", "File Handling"],
            description: "Developed a full-stack digital ledger management system using React.js and Spring Boot. Built RESTful APIs for managing customers, credit/debit transactions, and account summaries with robust input validation.",
            features: ["Spring Boot REST APIs", "Credit/Debit Ledger Management", "File-based Persistence", "Responsive Financial Dashboard"],
            githubUrl: "https://github.com/dev-gulshanpratap/KhataBook",
            status: "Completed"
        },
        {
            title: "Industrial Machinery Rental System",
            period: "Feb'26 - Apr'26",
            category: "web-app",
            categoryBadge: "Web Application",
            badgeColor: "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
            technologies: ["PHP", "HTML", "CSS", "MySQL"],
            description: "Developed a web-based industrial machinery rental system with user authentication and CRUD operations to manage machinery, bookings, and customer records with form validation and secure MySQL database.",
            features: ["User Authentication", "Fleet & Booking CRUD Modules", "Cross-Device Responsive UI", "Secure MySQL Management"],
            githubUrl: "https://github.com/dev-gulshanpratap/machinery-rental-project",
            status: "Completed"
        },
    ];

    const filterButtons = [
        { key: "all", label: "All Projects", icon: faTh },
        { key: "web-app", label: "Web Apps", icon: faGlobe },
        { key: "data-science", label: "Data Science & ML", icon: faChartLine },
        { key: "iot", label: "IoT & Embedded", icon: faMicrochip }
    ];

    // Returning JSX //
    return (
        <section id="projects" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                    <FontAwesomeIcon icon={faRocket} className="text-emerald-600 dark:text-emerald-400" />
                    Featured Engineering Projects
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Systems & Solutions Built
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                    End-to-end applications demonstrating distributed backend engineering, ML pipelines, and embedded hardware.
                </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-8 mt-10">
                {/* Filter buttons */}
                <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 select-none">
                    {filterButtons.map((filter, key) => {
                        const isActive = filterState === filter.key;
                        return (
                            <button
                                key={key}
                                className={`flex items-center text-xs sm:text-sm font-semibold gap-2 cursor-pointer px-4 py-2 rounded-xl transition duration-200 ${
                                    isActive
                                        ? "bg-slate-900 dark:bg-emerald-600 text-white shadow-sm"
                                        : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                                }`}
                                onClick={() => setFilterState(filter.key)}
                            >
                                <FontAwesomeIcon icon={filter.icon} style={{ fontSize: "14px" }} />
                                {filter.label}
                            </button>
                        );
                    })}
                </div>

                {/* Project 3D Bento Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-2">
                    {projects.filter((project) => filterState === "all" || project.category === filterState).map((project, key) => {
                        return (
                            <TiltCard
                                key={key}
                                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 shadow-xl backdrop-blur-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition duration-300 p-6 sm:p-7 gap-5"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-start gap-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700">{project.categoryBadge}</span>
                                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${
                                                project.status === "Completed"
                                                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800"
                                                    : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800"
                                            }`}>{project.status}</span>
                                        </div>
                                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1 rounded-md whitespace-nowrap">{project.period}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">{project.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.description}</p>

                                    <div className="flex flex-col gap-2 pt-2">
                                        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">Tech Stack</h4>
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            {project.technologies.map((item, tKey) => (
                                                <span key={tKey} className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 px-2.5 py-1 rounded-md">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 pt-2">
                                        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">Key Features</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {project.features.map((item, fKey) => (
                                                <div key={fKey} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                                                    <span className="w-4 h-4 rounded-full bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center shrink-0">
                                                        <FontAwesomeIcon icon={faCheck} style={{ fontSize: "8px" }} />
                                                    </span>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200"
                                    >
                                        <FontAwesomeIcon icon={faGithub} style={{ fontSize: "16px" }} />
                                        <span>View Code Repository &rarr;</span>
                                    </a>
                                </div>
                            </TiltCard>
                        );
                    })}
                </div>
            </div>

            {/* Collaboration Banner */}
            <TiltCard className="mt-16 rounded-3xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 text-white p-8 md:p-12 text-center flex flex-col items-center gap-4 shadow-2xl backdrop-blur-md">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-400">
                    <FontAwesomeIcon icon={faHandshake} style={{ fontSize: "22px" }} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Interested in Building Together?</h3>
                <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                    I am actively seeking software engineering and data analytics roles where I can contribute to high-impact products.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5 mt-3">
                    <a
                        href="#contacts"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-xs sm:text-sm font-semibold text-slate-950 shadow-md hover:bg-emerald-400 transition duration-200"
                    >
                        Let&apos;s Connect
                    </a>
                    <a
                        href="https://github.com/dev-gulshanpratap"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition duration-200"
                    >
                        <FontAwesomeIcon icon={faGithub} />
                        GitHub Profile
                    </a>
                </div>
            </TiltCard>
        </section>
    );
}