// Importing Packages //
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faJsSquare, faPython, faJava, faReact, faGitAlt, faPhp, faHtml5, faCss3Alt, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCode, faServer, faDatabase, faProjectDiagram, faHeart, faPuzzlePiece, faBrain, faClock, faLaptopCode, faChartLine, faChartBar, faMicrochip } from "@fortawesome/free-solid-svg-icons";
import TiltCard from "./TiltCard";

// Exporting Default Function for Skills //
export default function Skills() {
    // Exact skill categories from CV //
    const skillCategories = [
        {
            title: "Programming Languages",
            icon: faCode,
            skills: [
                { name: "C", level: 85, icon: faCode, color: "#a8b9cc" },
                { name: "C++", level: 85, icon: faCode, color: "#00599c" },
                { name: "Java", level: 88, icon: faJava, color: "#ed8b00" },
                { name: "Python", level: 92, icon: faPython, color: "#3776ab" },
            ],
        },
        {
            title: "Web Technologies",
            icon: faServer,
            skills: [
                { name: "HTML", level: 95, icon: faHtml5, color: "#e34f26" },
                { name: "CSS", level: 90, icon: faCss3Alt, color: "#1572b6" },
                { name: "JavaScript", level: 88, icon: faJsSquare, color: "#f7df1e" },
                { name: "PHP", level: 82, icon: faPhp, color: "#777bb4" },
                { name: "React.js", level: 90, icon: faReact, color: "#61dafb" },
                { name: "Spring Boot", level: 85, icon: faServer, color: "#6db33f" },
            ],
        },
        {
            title: "Data Science & ML",
            icon: faChartLine,
            skills: [
                { name: "Pandas", level: 90, icon: faPython, color: "#150458" },
                { name: "NumPy", level: 90, icon: faPython, color: "#013243" },
                { name: "Scikit-learn", level: 85, icon: faBrain, color: "#f7931e" },
                { name: "Matplotlib", level: 88, icon: faChartBar, color: "#11557c" },
                { name: "Seaborn", level: 85, icon: faChartBar, color: "#4c72b0" },
                { name: "Plotly", level: 88, icon: faChartLine, color: "#3f4f75" },
                { name: "Streamlit", level: 90, icon: faChartLine, color: "#ff4b4b" },
            ],
        },
        {
            title: "Database & Tools",
            icon: faDatabase,
            skills: [
                { name: "MySQL", level: 90, icon: faDatabase, color: "#4479a1" },
                { name: "Git", level: 88, icon: faGitAlt, color: "#f05032" },
                { name: "GitHub", level: 90, icon: faGithub, color: "#333333" },
                { name: "VS Code", level: 95, icon: faLaptopCode, color: "#007acc" },
                { name: "XAMPP", level: 85, icon: faServer, color: "#fb7a24" },
            ],
        },
        {
            title: "Core Concepts",
            icon: faBrain,
            skills: [
                { name: "DSA (Data Structures)", level: 88, icon: faCode, color: "#0284c7" },
                { name: "OOP (Object-Oriented)", level: 90, icon: faCode, color: "#7c3aed" },
                { name: "DBMS (Database Mgmt)", level: 88, icon: faDatabase, color: "#059669" },
                { name: "Machine Learning", level: 85, icon: faBrain, color: "#d97706" },
            ],
        },
        {
            title: "IoT & Hardware",
            icon: faMicrochip,
            skills: [
                { name: "ESP32", level: 90, icon: faMicrochip, color: "#e34f26" },
                { name: "Embedded C", level: 85, icon: faCode, color: "#00599c" },
                { name: "Sensors & Relays", level: 88, icon: faMicrochip, color: "#10b981" },
                { name: "GSM & GPS Modules", level: 85, icon: faMicrochip, color: "#8b5cf6" },
            ],
        },
    ];

    // Soft Skills strictly from CV //
    const softSkills = [
        { name: "Problem Solving", icon: faPuzzlePiece, color: "#ef4444", description: "Analytical approach to diagnosing and solving complex algorithmic and architectural problems" },
        { name: "Analytical Thinking", icon: faBrain, color: "#8b5cf6", description: "Evaluating dataset patterns, statistical logic, and structured backend systems" },
        { name: "Time Management", icon: faClock, color: "#10b981", description: "Managing sprint milestones, academic commitments, and production project deliverables" },
    ];

    // Returning JSX //
    return (
        <section id="skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                    <FontAwesomeIcon icon={faLaptopCode} className="text-emerald-600 dark:text-emerald-400" />
                    Skills & Technical Expertise
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    What I Bring to the Table
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                    A comprehensive technical toolkit spanning Full-Stack Engineering, Data Science, Machine Learning, and Embedded IoT Systems.
                </p>
            </div>

            {/* Technical Skills 3D Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
                {skillCategories.map((element, key) => {
                    return (
                        <TiltCard
                            key={key}
                            className="flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-xl backdrop-blur-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition duration-300"
                        >
                            <div>
                                <h3 className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 text-sm shadow-sm">
                                        <FontAwesomeIcon icon={element.icon} />
                                    </span>
                                    <span className="text-lg font-bold text-slate-900 dark:text-white">{element.title}</span>
                                </h3>
                                <ul className="flex flex-col gap-3.5 mt-4">
                                    {element.skills.map((skill, sKey) => {
                                        return (
                                            <li key={sKey} className="flex flex-col gap-1.5">
                                                <div className="flex justify-between items-center text-sm font-medium">
                                                    <div className="flex items-center gap-2.5">
                                                        <FontAwesomeIcon icon={skill.icon} style={{ color: skill.color, fontSize: "16px" }} />
                                                        <span className="text-slate-700 dark:text-slate-200 font-semibold">{skill.name}</span>
                                                    </div>
                                                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                                        {skill.level}%
                                                    </span>
                                                </div>
                                                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-slate-900 dark:bg-emerald-500 rounded-full transition-all duration-500"
                                                        style={{ width: `${skill.level}%` }}
                                                    ></div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </TiltCard>
                    );
                })}
            </div>

            {/* Soft Skills Section */}
            <div className="flex flex-col items-center text-center w-full my-8">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Core Strengths & Soft Skills
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-1 max-w-xl">
                    Methodological and problem-solving attributes directly aligned with production delivery.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-8">
                    {softSkills.map((skill, key) => {
                        return (
                            <TiltCard
                                key={key}
                                className="flex flex-col items-center text-center p-6 bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-lg backdrop-blur-md hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 mb-3">
                                    <FontAwesomeIcon icon={skill.icon} style={{ color: skill.color, fontSize: "22px" }} />
                                </div>
                                <h4 className="text-base font-bold text-slate-900 dark:text-white">{skill.name}</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2">{skill.description}</p>
                            </TiltCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}