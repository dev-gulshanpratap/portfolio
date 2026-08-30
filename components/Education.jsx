// Importing Packages //
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import TiltCard from "./TiltCard";

// Exporting Default Function for Education //
export default function Education() {
    const education = [
        {
            degree: "Master of Computer Applications (MCA)",
            institution: "Lovely Professional University",
            location: "Phagwara, Punjab",
            period: "2025 - Present",
            cgpa: "7.54",
            description: "Pursuing advanced computer application studies emphasizing Data Structures & Algorithms, Object-Oriented Architecture, Machine Learning, and Cloud Systems.",
        },
        {
            degree: "Bachelor of Science (Mathematics, Physics)",
            institution: "Mahatma Gandhi Kashi Vidyapith",
            location: "Varanasi, Uttar Pradesh",
            period: "2021 - 2024",
            percentage: "51%",
            description: "Graduated with core emphasis in Mathematics and Physics, building deep analytical thinking, statistical reasoning, and rigorous problem-solving foundation.",
        },
        {
            degree: "Senior Secondary Education (Class XII)",
            institution: "Ideal New Star English School",
            location: "Varanasi, Uttar Pradesh",
            period: "2019 - 2020",
            percentage: "57.6%",
            description: "Completed higher secondary curriculum within the Science and Mathematics stream.",
        },
        {
            degree: "Secondary Education (Class X)",
            institution: "B.N.S English School",
            location: "Varanasi, Uttar Pradesh",
            period: "2017 - 2018",
            percentage: "56.6%",
            description: "Completed foundational secondary schooling with strong academic grounding.",
        },
    ];

    // Returning JSX //
    return (
        <section id="education" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                    <FontAwesomeIcon icon={faGraduationCap} className="text-emerald-600 dark:text-emerald-400" />
                    Academic Pathway
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Education & Credentials
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                    Academic foundation in computer applications, software engineering, and mathematical sciences.
                </p>
            </div>

            <div className="flex w-full flex-col gap-5 max-w-4xl mx-auto mt-12">
                {education.map((item, key) => {
                    return (
                        <TiltCard
                            key={key}
                            className="flex flex-col w-full bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 rounded-3xl shadow-xl backdrop-blur-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition duration-300 gap-3"
                        >
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{item.degree}</h3>
                                <span className="text-xs font-semibold bg-slate-900 dark:bg-emerald-600 text-white px-3 py-1 rounded-full w-fit">{item.period}</span>
                            </div>

                            <div className="flex flex-wrap justify-between items-center gap-2 text-sm">
                                <h4 className="text-emerald-700 dark:text-emerald-400 font-semibold">{item.institution}</h4>
                                <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1 rounded-md border border-slate-200/60 dark:border-slate-700">
                                    {item.cgpa ? `CGPA: ${item.cgpa}` : `Score: ${item.percentage}`}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-slate-400 dark:text-slate-500" />
                                <span>{item.location}</span>
                            </div>

                            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">{item.description}</p>
                        </TiltCard>
                    );
                })}
            </div>
        </section>
    );
}