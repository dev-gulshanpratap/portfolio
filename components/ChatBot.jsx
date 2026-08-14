// Declaring Client Component //
"use client"

import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faComments,
    faTimes,
    faPaperPlane,
    faRobot,
    faUser,
    faSparkles,
    faRotateRight,
    faDownload,
    faExternalLinkAlt
} from "@fortawesome/free-solid-svg-icons";

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: "bot",
            text: "Hi there! 👋 I am **Gulshan's AI Assistant**. Ask me anything about Gulshan's skills, projects, certifications, education, or how to get in touch!",
            time: "Just now",
            quickReplies: [
                "Tell me about his top projects",
                "What are his technical skills?",
                "Show his certifications",
                "How to contact Gulshan?"
            ]
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen, isTyping]);

    // Knowledge Base Engine //
    const generateBotResponse = (query) => {
        const q = query.toLowerCase().trim();

        // Projects //
        if (q.includes("project") || q.includes("smartmed") || q.includes("khatabook") || q.includes("earthquake") || q.includes("machinery") || q.includes("work")) {
            return {
                text: `Here are **Gulshan's 4 major projects**:\n\n` +
                    `1. 💊 **SmartMed Box** (Mar 2026 - Present)\n` +
                    `   * *Tech*: ESP32, Embedded C, IoT, GSM, GPS, DS3231 RTC.\n` +
                    `   * Intelligent medication verification system with real-time alerts and location tracking.\n\n` +
                    `2. 📊 **Earthquake Data Analysis Dashboard** (Jun 2026 - Jul 2026)\n` +
                    `   * *Tech*: Python, Streamlit, Pandas, NumPy, Scikit-learn, Plotly.\n` +
                    `   * Interactive ML platform for geospatial seismic pattern visualization & risk assessment.\n\n` +
                    `3. 📖 **KhataBook – Digital Ledger** (Mar 2026 - Jun 2026)\n` +
                    `   * *Tech*: Java, Spring Boot, React.js, Vite, REST APIs.\n` +
                    `   * Secure credit/debit transaction tracking system with receipt generation.\n` +
                    `   * [View GitHub Repo](https://github.com/dev-gulshanpratap/KhataBook)\n\n` +
                    `4. 🚜 **Industrial Machinery Rental System** (Feb 2026 - Apr 2026)\n` +
                    `   * *Tech*: PHP, HTML, CSS, MySQL.\n` +
                    `   * Dynamic equipment catalog, booking portal & inventory dashboard.\n` +
                    `   * [View GitHub Repo](https://github.com/dev-gulshanpratap/machinery-rental-project)`,
                quickReplies: ["What are his skills?", "Show his certifications", "Download CV"]
            };
        }

        // Skills //
        if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language") || q.includes("python") || q.includes("java") || q.includes("react")) {
            return {
                text: `**Gulshan's Technical Toolkit**:\n\n` +
                    `* 💻 **Programming Languages**: Python, Java, C++, C, JavaScript\n` +
                    `* 🌐 **Web Technologies**: React.js, Spring Boot, PHP, HTML5, CSS3, REST APIs\n` +
                    `* 📈 **Data Science & ML**: Pandas, NumPy, Scikit-learn, Streamlit, Plotly, Matplotlib, Seaborn\n` +
                    `* 🗄️ **Databases & Tools**: MySQL, Git, GitHub, VS Code, XAMPP, ESP32\n` +
                    `* 🧠 **Core CS**: Data Structures & Algorithms (DSA), OOP, DBMS, Machine Learning\n` +
                    `* 🤝 **Soft Skills**: Problem Solving, Analytical Thinking, Time Management`,
                quickReplies: ["Tell me about his top projects", "Show his certifications", "Contact info"]
            };
        }

        // Certifications //
        if (q.includes("cert") || q.includes("oracle") || q.includes("deloitte") || q.includes("hackerrank") || q.includes("ibm") || q.includes("credential")) {
            return {
                text: `Gulshan holds **6 verified industry credentials**:\n\n` +
                    `1. 🧠 **OCI 2025 Certified Generative AI Professional** — Oracle University (ID: \`103051945OCI25GAIOCP\`)\n` +
                    `2. 📊 **OCI 2025 Certified Data Science Professional** — Oracle University (ID: \`103051945OCI25DSOCP\`)\n` +
                    `3. ☁️ **OCI 2025 Certified AI Foundations Associate** — Oracle University\n` +
                    `4. 🏆 **Data Analytics Job Simulation** — Deloitte (ID: \`59c61abc48ed0424a2c2eef\`)\n` +
                    `5. 🐍 **Python 101 for Data Science** — Cognitive Class / IBM (ID: \`6d16e7dfd35240be9839e57870240168\`)\n` +
                    `6. 🗄️ **SQL Intermediate** — HackerRank\n\n` +
                    `You can preview any certificate image or download official PDFs in the **Certifications** section on this page!`,
                quickReplies: ["Tell me about his top projects", "What are his skills?", "Download CV"]
            };
        }

        // Education //
        if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("lpu") || q.includes("degree") || q.includes("mca") || q.includes("cgpa")) {
            return {
                text: `**Academic Background**:\n\n` +
                    `🎓 **Master of Computer Applications (MCA)** (2025 - Present)\n` +
                    `* **Institution**: Lovely Professional University (LPU), Phagwara, Punjab\n` +
                    `* **Current CGPA**: **7.54**\n\n` +
                    `🎓 **Bachelor of Science (Mathematics, Physics)** (2021 - 2024)\n` +
                    `* **Institution**: Mahatma Gandhi Kashi Vidyapith (MGKVP), Varanasi, UP\n` +
                    `* **Score**: 51%\n\n` +
                    `🏫 **Senior Secondary (Class XII)** (2019 - 2020) — Ideal New Star English School, Varanasi (57.6%)\n` +
                    `🏫 **Secondary (Class X)** (2017 - 2018) — B.N.S English School, Varanasi (56.6%)`,
                quickReplies: ["What are his skills?", "Tell me about his top projects", "Contact info"]
            };
        }

        // Contact & Socials //
        if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("reach") || q.includes("location") || q.includes("linkedin") || q.includes("github")) {
            return {
                text: `You can reach **Gulshan Pratap** directly:\n\n` +
                    `* 📧 **Email**: [gulshanpratap42@gmail.com](mailto:gulshanpratap42@gmail.com)\n` +
                    `* 📱 **Phone**: [+91 7355278994](tel:+917355278994)\n` +
                    `* 💼 **LinkedIn**: [linkedin.com/in/dev-gulshanpratap](https://www.linkedin.com/in/dev-gulshanpratap/)\n` +
                    `* 🐙 **GitHub**: [github.com/dev-gulshanpratap](https://github.com/dev-gulshanpratap)\n` +
                    `* 📍 **Location**: Varanasi, Uttar Pradesh, India`,
                quickReplies: ["Download CV", "Tell me about his top projects", "What are his skills?"]
            };
        }

        // CV / Resume //
        if (q.includes("cv") || q.includes("resume") || q.includes("download") || q.includes("pdf")) {
            return {
                text: `You can download Gulshan's complete updated CV here:\n\n` +
                    `📄 [**Click Here to Download Gulshan Pratap's CV (PDF)**](/GulshanPratap-CV.pdf)\n\n` +
                    `It contains full details on his MCA coursework, 4 featured engineering projects, verified certifications, and technical proficiencies.`,
                quickReplies: ["What are his technical skills?", "Tell me about his top projects", "Contact info"]
            };
        }

        // About / Who is Gulshan //
        if (q.includes("who") || q.includes("about") || q.includes("gulshan") || q.includes("intro") || q.includes("summary")) {
            return {
                text: `**Gulshan Pratap** is a Full-Stack Software Developer, Data Analyst, and IoT Engineer pursuing his MCA at **Lovely Professional University**.\n\n` +
                    `He builds data-driven web applications, scalable Java Spring Boot backends, machine learning dashboards in Streamlit/Python, and IoT embedded safety solutions with ESP32.\n\n` +
                    `He is actively open to **Software Engineering (SDE)** and **Data Analyst** roles!`,
                quickReplies: ["Tell me about his top projects", "What are his technical skills?", "How to contact Gulshan?"]
            };
        }

        // Fallback default response //
        return {
            text: `I can help you with anything related to **Gulshan Pratap**:\n\n` +
                `* **Projects**: SmartMed Box, Earthquake Analysis, KhataBook, Industrial Machinery System\n` +
                `* **Skills**: Python, Java, React.js, Spring Boot, Machine Learning, MySQL, ESP32\n` +
                `* **Certificates**: Oracle GenAI, Oracle Data Science, Deloitte Simulation, IBM Python\n` +
                `* **Education**: MCA at Lovely Professional University (7.54 CGPA)\n` +
                `* **Contact**: Direct email, phone, LinkedIn & CV download.\n\n` +
                `What would you like to know?`,
            quickReplies: [
                "Tell me about his top projects",
                "What are his technical skills?",
                "Show his certifications",
                "Download CV"
            ]
        };
    };

    const handleSendMessage = (textToSend) => {
        const text = textToSend || inputValue;
        if (!text.trim()) return;

        const userMsg = {
            id: Date.now(),
            sender: "user",
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = generateBotResponse(text);
            const botMsg = {
                id: Date.now() + 1,
                sender: "bot",
                text: botResponse.text,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                quickReplies: botResponse.quickReplies
            };
            setMessages((prev) => [...prev, botMsg]);
            setIsTyping(false);
        }, 600);
    };

    const resetChat = () => {
        setMessages([
            {
                id: 1,
                sender: "bot",
                text: "Chat reset! How can I assist you regarding Gulshan's profile and background today?",
                time: "Just now",
                quickReplies: [
                    "Tell me about his top projects",
                    "What are his technical skills?",
                    "Show his certifications",
                    "How to contact Gulshan?"
                ]
            }
        ]);
    };

    return (
        <>
            {/* Floating Action Button */}
            <div className="fixed bottom-6 right-6 z-50">
                {!isOpen && (
                    <button
                        onClick={() => setIsOpen(true)}
                        className="group relative flex items-center gap-3 rounded-full bg-slate-900 px-5 py-3.5 text-white shadow-2xl hover:bg-emerald-600 transition-all duration-300 hover:scale-105 cursor-pointer border border-slate-700/50"
                        aria-label="Open AI Assistant"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <FontAwesomeIcon icon={faRobot} className="text-lg text-emerald-400 group-hover:text-white transition" />
                        <span className="text-xs font-bold tracking-wide">Ask AI Assistant</span>
                    </button>
                )}
            </div>

            {/* Chatbot Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] flex flex-col bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
                    {/* Header */}
                    <div className="bg-slate-900 px-5 py-4 flex items-center justify-between text-white border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                                <FontAwesomeIcon icon={faRobot} style={{ fontSize: "16px" }} />
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900"></span>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold leading-tight">Gulshan&apos;s Assistant</h3>
                                <p className="text-[11px] text-emerald-400 font-medium">Online &bull; Instant Answers</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <button
                                onClick={resetChat}
                                title="Reset conversation"
                                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            >
                                <FontAwesomeIcon icon={faRotateRight} style={{ fontSize: "13px" }} />
                            </button>
                            <button
                                onClick={() => setIsOpen(false)}
                                title="Close chat"
                                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            >
                                <FontAwesomeIcon icon={faTimes} style={{ fontSize: "15px" }} />
                            </button>
                        </div>
                    </div>

                    {/* Messages Scroll Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                        {messages.map((msg) => (
                            <div key={msg.id} className="space-y-2">
                                <div className={`flex items-start gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
                                    {msg.sender === "bot" ? (
                                        <div className="w-7 h-7 rounded-full bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs shadow-xs">
                                            <FontAwesomeIcon icon={faRobot} />
                                        </div>
                                    ) : (
                                        <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs shadow-xs">
                                            <FontAwesomeIcon icon={faUser} />
                                        </div>
                                    )}

                                    <div className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                                        msg.sender === "user"
                                            ? "bg-slate-900 text-white rounded-tr-none"
                                            : "bg-white text-slate-800 border border-slate-200/80 rounded-tl-none"
                                    }`}>
                                        <div className="whitespace-pre-wrap">
                                            {/* Formatter for simple markdown links & bolding */}
                                            {msg.text.split("\n").map((line, lIdx) => (
                                                <span key={lIdx}>
                                                    {line.includes("[") && line.includes("](") ? (
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: line
                                                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                                                                .replace(/`(.*?)`/g, '<code class="bg-slate-100 text-emerald-700 px-1 rounded font-mono text-[11px]">$1</code>')
                                                                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-600 underline font-semibold hover:text-emerald-700">$1 &rarr;</a>')
                                                        }} />
                                                    ) : (
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: line
                                                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                                                                .replace(/`(.*?)`/g, '<code class="bg-slate-100 text-emerald-700 px-1 rounded font-mono text-[11px]">$1</code>')
                                                        }} />
                                                    )}
                                                    {lIdx !== msg.text.split("\n").length - 1 && <br />}
                                                </span>
                                            ))}
                                        </div>
                                        <div className={`text-[10px] mt-1.5 font-medium ${msg.sender === "user" ? "text-slate-400 text-right" : "text-slate-400"}`}>
                                            {msg.time}
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Reply Chips */}
                                {msg.quickReplies && msg.quickReplies.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pl-9 pt-1">
                                        {msg.quickReplies.map((reply, rIdx) => (
                                            <button
                                                key={rIdx}
                                                onClick={() => handleSendMessage(reply)}
                                                className="text-[11px] font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50 px-2.5 py-1 rounded-full shadow-2xs transition duration-200 cursor-pointer"
                                            >
                                                {reply}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                            <div className="flex items-center gap-2.5 pl-1">
                                <div className="w-7 h-7 rounded-full bg-slate-900 text-emerald-400 flex items-center justify-center text-xs">
                                    <FontAwesomeIcon icon={faRobot} />
                                </div>
                                <div className="bg-white border border-slate-200 px-3.5 py-2 rounded-2xl rounded-tl-none shadow-2xs flex items-center gap-1.5 text-slate-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Bar */}
                    <div className="p-3 bg-white border-t border-slate-100">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage();
                            }}
                            className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-2xl px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-100 transition duration-200"
                        >
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask about Gulshan's skills, projects..."
                                className="flex-1 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 py-1.5"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim()}
                                className={`w-8 h-8 rounded-xl flex items-center justify-center transition duration-200 cursor-pointer ${
                                    inputValue.trim()
                                        ? "bg-slate-900 text-white hover:bg-emerald-600 shadow-sm"
                                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                }`}
                                aria-label="Send message"
                            >
                                <FontAwesomeIcon icon={faPaperPlane} style={{ fontSize: "12px" }} />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
