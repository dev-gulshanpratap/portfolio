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

    // Projects list with Data Science & ML featured at the top //
    const projects = [
        {
            title: "Earthquake Data Analysis & Predictive ML Dashboard",
            period: "Jun'26 - Jul'26",
            category: "data-science",
            categoryBadge: "Featured • Data Science & ML",
            badgeColor: "bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
            technologies: ["Python", "Streamlit", "Pandas", "NumPy", "Scikit-Learn", "Plotly", "GeoPandas"],
            description: "Developed an interactive exploratory data analysis (EDA) and predictive modeling dashboard using global seismic data. Extracted geospatial insights, identified risk distribution patterns, and built ML classification models to evaluate earthquake magnitude severity.",
            features: ["Exploratory Data Analysis (EDA)", "ML Predictive Severity Models", "Interactive Geospatial Plotly Maps", "Country-wise Trend Insights"],
            githubUrl: "https://github.com/dev-gulshanpratap/Earthquake_Dashboard",
            status: "Completed"
        },
        {
            title: "SmartMed Box – Intelligent Medication Verification System",
            period: "Mar'26 - Present",
            category: "iot",
            categoryBadge: "IoT & Healthcare Analytics",
            badgeColor: "bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
            technologies: ["ESP32", "Embedded C", "IoT Telemetry", "GSM", "GPS", "DS3231 RTC"],
            description: "Developed an IoT-based smart medication adherence system with hardware sensors and telemetry. Implemented real-time intake logging with magnetic reed switches, automated RTC scheduling, and emergency GPS alert triggers to caregivers.",
            features: ["Sensor Intake Verification", "Automated Voice & RTC Scheduling", "Live GPS Telemetry & SOS Alerts", "Failsafe Battery Management"],
            githubUrl: "https://github.com/dev-gulshanpratap",
            status: "Ongoing"
        },
        {
            title: "KhataBook – Digital Ledger & Transaction Analysis System",
            period: "Mar'26 - Jun'26",
            category: "web-app",
            categoryBadge: "Full-Stack & Financial Ledger",
            badgeColor: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
            technologies: ["Java", "Spring Boot", "React.js", "Vite", "REST API", "File Persistence"],
            description: "Developed a full-stack financial ledger system using React.js and Spring Boot. Built RESTful APIs for managing transaction histories, credit/debit reconciliations, and account summary metrics with input validation.",
            features: ["Spring Boot REST Architecture", "Credit/Debit Ledger Metrics", "Transactional File Persistence", "Responsive Financial Dashboard"],
            githubUrl: "https://github.com/dev-gulshanpratap/KhataBook",
            status: "Completed"
        },
        {
            title: "Industrial Machinery Rental Management System",
            period: "Feb'26 - Apr'26",
            category: "web-app",
            categoryBadge: "Web Application & Database",
            badgeColor: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
            technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
            description: "Developed a database-driven industrial rental platform with user authentication, inventory tracking, booking workflows, and normalized MySQL relational database management.",
            features: ["User Authentication & Roles", "Fleet & Booking CRUD Modules", "Normalized MySQL Database", "Cross-Device Responsive UI"],
            githubUrl: "https://github.com/dev-gulshanpratap/machinery-rental-project",
            status: "Completed"
        },
    ];

    const filterButtons = [
        { key: "all", label: "All Projects", icon: faTh },
        { key: "data-science", label: "Data Science & ML", icon: faChartLine },
        { key: "web-app", label: "Full-Stack Systems", icon: faGlobe },
        { key: "iot", label: "IoT & Telemetry", icon: faMicrochip }
    ];

    // Returning JSX //
    return (
        <section id="projects" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 shadow-md">
                    <FontAwesomeIcon icon={faRocket} className="text-emerald-600 dark:text-emerald-400" />
                    Flagship Engineering & Data Projects
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                    Featured Systems & Dashboards
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                    Production-grade implementations across exploratory data analysis, machine learning pipelines, full-stack backends, and IoT systems.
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
                                className={`flex items-center text-xs sm:text-sm font-bold gap-2 cursor-pointer px-4 py-2 rounded-xl transition duration-200 ${
                                    isActive
                                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20"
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
                                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 shadow-2xl backdrop-blur-xl hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition duration-300 p-6 sm:p-7 gap-5 group"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-start gap-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700">{project.categoryBadge}</span>
                                            <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${
                                                project.status === "Completed"
                                                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800"
                                                    : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800"
                                            }`}>{project.status}</span>
                                        </div>
                                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1 rounded-md whitespace-nowrap">{project.period}</span>
                                    </div>

                                    <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug">{project.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.description}</p>

                                    <div className="flex flex-col gap-2 pt-2">
                                        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">Tech Stack</h4>
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            {project.technologies.map((item, tKey) => (
                                                <span key={tKey} className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 px-2.5 py-1 rounded-md">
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
                                        className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200"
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
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Looking for a High-Impact Data Analyst / Developer?</h3>
                <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                    I am actively open for full-time Data Analyst, Machine Learning, and SDE opportunities with immediate joining availability.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5 mt-3">
                    <a
                        href="#contacts"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition duration-200"
                    >
                        Let&apos;s Connect
                    </a>
                    <a
                        href="https://github.com/dev-gulshanpratap"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition duration-200"
                    >
                        <FontAwesomeIcon icon={faGithub} />
                        GitHub Profile
                    </a>
                </div>
            </TiltCard>
        </section>
    );
}