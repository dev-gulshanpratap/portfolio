"use client"

import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTerminal,
    faPlay,
    faTrash,
    faArrowRotateRight
} from "@fortawesome/free-solid-svg-icons";

export default function InteractiveTerminal() {
    const [history, setHistory] = useState([
        { type: "system", text: "GulshanOS v2.6.0 [Interactive Developer Shell]" },
        { type: "system", text: "Type 'help' or click quick commands below to explore." },
    ]);
    const [command, setCommand] = useState("");
    const terminalEndRef = useRef(null);

    const executeCommand = (cmd) => {
        const rawCmd = (cmd || command).trim();
        if (!rawCmd) return;

        const lowCmd = rawCmd.toLowerCase();
        const newEntries = [{ type: "user", text: `guest@gulshan-portfolio:~$ ${rawCmd}` }];

        if (lowCmd === "help" || lowCmd === "commands") {
            newEntries.push({
                type: "output",
                text: "Available commands:\n  • about     - Who is Gulshan Pratap?\n  • skills    - Technical toolkit & proficiencies\n  • projects  - Top engineering & data projects\n  • certs     - Verified Oracle & IBM credentials\n  • contact   - Direct phone, email, LinkedIn\n  • cv        - Download resume PDF\n  • clear     - Clear terminal screen"
            });
        } else if (lowCmd === "about" || lowCmd === "whoami") {
            newEntries.push({
                type: "output",
                text: "👨‍💻 Gulshan Pratap\n   Master of Computer Applications (MCA) @ LPU (CGPA: 7.54)\n   Aspiring Data Analyst • Python & ML Practitioner • SQL\n   Status: Available for Data & Software Roles (Immediate Joiner)"
            });
        } else if (lowCmd === "skills" || lowCmd === "stack") {
            newEntries.push({
                type: "output",
                text: "⚡ Core Tech Stack:\n   [Languages]    Python, Java, C++, C, JavaScript\n   [Frontend]     React.js, Tailwind CSS, HTML5, CSS3\n   [Backend]      Spring Boot, PHP, REST APIs\n   [Data & ML]    Pandas, NumPy, Scikit-learn, Streamlit, Plotly\n   [Databases]    MySQL\n   [Embedded/IoT] ESP32, Embedded C, Sensors/GSM/GPS"
            });
        } else if (lowCmd === "projects" || lowCmd === "work") {
            newEntries.push({
                type: "output",
                text: "🚀 Flagship Projects:\n   1. SmartMed Box (ESP32, Embedded C, GPS/GSM, RTC)\n   2. Earthquake ML Analysis Dashboard (Python, Streamlit, Plotly)\n   3. KhataBook Ledger (Java, Spring Boot, React.js)\n   4. Industrial Machinery Rental (PHP, MySQL)"
            });
        } else if (lowCmd === "certs" || lowCmd === "certifications") {
            newEntries.push({
                type: "output",
                text: "📜 Verified Credentials:\n   • OCI 2025 Certified Generative AI Professional (Oracle)\n   • OCI 2025 Certified Data Science Professional (Oracle)\n   • OCI 2025 Certified AI Foundations Associate (Oracle)\n   • Data Analytics Job Simulation (Deloitte)\n   • Python 101 for Data Science (IBM / Cognitive Class)\n   • SQL Intermediate (HackerRank)"
            });
        } else if (lowCmd === "contact" || lowCmd === "hire") {
            newEntries.push({
                type: "output",
                text: "📞 Contact Channels:\n   • Phone/WhatsApp: +91 7355278994\n   • Email:          gulshanpratap42@gmail.com\n   • Location:       Varanasi, UP (100% open to relocate)\n   • LinkedIn:       linkedin.com/in/dev-gulshanpratap"
            });
        } else if (lowCmd === "cv" || lowCmd === "resume") {
            newEntries.push({
                type: "output",
                text: "📄 Resume link: /GulshanPratap-CV.pdf (Opening download...)"
            });
            window.open("/GulshanPratap-CV.pdf", "_blank");
        } else if (lowCmd === "clear") {
            setHistory([]);
            setCommand("");
            return;
        } else {
            newEntries.push({
                type: "error",
                text: `zsh: command not found: ${rawCmd}. Type 'help' for valid commands.`
            });
        }

        setHistory((prev) => [...prev, ...newEntries]);
        setCommand("");
    };

    useEffect(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history]);

    const quickCommands = ["about", "skills", "projects", "certs", "contact", "cv"];

    return (
        <div className="w-full rounded-2xl bg-slate-950/90 dark:bg-slate-950/95 border border-slate-800 text-slate-200 font-mono text-xs shadow-2xl overflow-hidden backdrop-blur-md">
            {/* Terminal Top Window Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/80 select-none">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                    <span className="text-[11px] text-slate-400 font-semibold ml-2 flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faTerminal} className="text-emerald-400" />
                        bash - 80x24
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setHistory([])}
                        title="Clear terminal"
                        className="text-[10px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800/60 hover:bg-slate-800 transition cursor-pointer"
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </button>
                </div>
            </div>

            {/* Terminal Body */}
            <div className="p-4 h-56 overflow-y-auto space-y-2 select-text scrollbar-thin scrollbar-thumb-slate-700">
                {history.map((item, idx) => (
                    <div key={idx} className="leading-relaxed">
                        {item.type === "system" && (
                            <div className="text-slate-400">{item.text}</div>
                        )}
                        {item.type === "user" && (
                            <div className="text-emerald-400 font-bold">{item.text}</div>
                        )}
                        {item.type === "output" && (
                            <pre className="text-slate-200 whitespace-pre-wrap font-mono text-[11px] bg-slate-900/40 p-2 rounded-lg border border-slate-800/60 my-1">
                                {item.text}
                            </pre>
                        )}
                        {item.type === "error" && (
                            <div className="text-red-400">{item.text}</div>
                        )}
                    </div>
                ))}
                <div ref={terminalEndRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-900/50 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 mr-1">Quick:</span>
                {quickCommands.map((cmd) => (
                    <button
                        key={cmd}
                        onClick={() => executeCommand(cmd)}
                        className="text-[11px] text-emerald-400 hover:text-white bg-slate-800/70 hover:bg-emerald-600 px-2 py-0.5 rounded border border-slate-700/60 transition duration-150 cursor-pointer"
                    >
                        ${cmd}
                    </button>
                ))}
            </div>

            {/* Input Line */}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    executeCommand();
                }}
                className="flex items-center px-4 py-2.5 bg-slate-950 border-t border-slate-800/60 gap-2"
            >
                <span className="text-emerald-400 font-bold">$</span>
                <input
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder="Type 'help' or any command..."
                    className="flex-1 bg-transparent text-xs text-slate-100 outline-none font-mono placeholder:text-slate-600"
                />
                <button
                    type="submit"
                    className="text-[10px] text-slate-400 hover:text-emerald-400 p-1"
                    aria-label="Run command"
                >
                    <FontAwesomeIcon icon={faPlay} style={{ fontSize: "10px" }} />
                </button>
            </form>
        </div>
    );
}
