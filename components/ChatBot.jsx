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
    faExternalLinkAlt,
    faBriefcase,
    faCalendarCheck,
    faLocationDot,
    faGraduationCap,
    faCode,
    faPhone,
    faEnvelope
} from "@fortawesome/free-solid-svg-icons";

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: "bot",
            text: "Hello! 👋 I am **Gulshan's AI Career & HR Assistant**.\n\nI can answer questions about Gulshan's **technical stack**, **projects**, **certifications**, and common **HR / Recruiter inquiries** (e.g. availability, strengths, relocation, interview scheduling).",
            time: "Just now",
            quickReplies: [
                "💼 Why hire Gulshan?",
                "📍 Location & Notice Period",
                "🚀 Top Technical Projects",
                "🧠 Strengths & Work Style",
                "📞 Schedule an Interview"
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

    // Comprehensive HR & Technical Knowledge Base //
    const generateBotResponse = (query) => {
        const q = query.toLowerCase().trim();

        // 1. HR: Why Hire Gulshan / Value Proposition //
        if (q.includes("why hire") || q.includes("why should") || q.includes("hire you") || q.includes("hire him") || q.includes("value") || q.includes("unique") || q.includes("why choose")) {
            return {
                text: `### 🌟 Why Hire Gulshan Pratap?\n\n` +
                    `1. **Dual Versatility (Full-Stack + ML + IoT)**:\n` +
                    `   * Gulshan bridges the gap between scalable web backends (Java Spring Boot, React.js, PHP) and modern AI/Data Science pipelines (Python, Pandas, Scikit-learn, Streamlit).\n\n` +
                    `2. **Verified Oracle AI & Data Credentials**:\n` +
                    `   * Holds official **Oracle Cloud Infrastructure 2025 Certified Generative AI Professional** and **Data Science Professional** certifications.\n\n` +
                    `3. **Hands-On Problem Solver**:\n` +
                    `   * Proven engineering execution through end-to-end projects like **SmartMed Box** (IoT patient adherence), **Earthquake ML Dashboard**, and **KhataBook**.\n\n` +
                    `4. **Strong Academic Track Record**:\n` +
                    `   * Consistently maintaining a **7.54 CGPA** in MCA at Lovely Professional University with strong DSA & CS fundamentals.\n\n` +
                    `5. **Immediate Value & Fast Learning Curve**:\n` +
                    `   * Adaptable to agile teams, disciplined with clean coding standards, and ready to contribute to production deliverables immediately.`,
                quickReplies: ["📍 Location & Notice Period", "🚀 Top Technical Projects", "📞 Schedule an Interview"]
            };
        }

        // 2. HR: Notice Period / Joining Availability //
        if (q.includes("notice") || q.includes("joining") || q.includes("available") || q.includes("start date") || q.includes("when can") || q.includes("immediate")) {
            return {
                text: `### 🗓️ Availability & Notice Period\n\n` +
                    `* **Notice Period**: **Immediate Joiner** (0 days).\n` +
                    `* **Role Types**: Open for **Full-Time SDE**, **Full-Stack Developer**, **Data Analyst**, **ML Engineer**, and **Summer/Graduate Internships**.\n` +
                    `* **Engagement**: Ready to begin onboarding immediately upon offer confirmation.\n\n` +
                    `Would you like to schedule an introductory call with him?`,
                quickReplies: ["📞 Schedule an Interview", "📍 Location & Relocation", "💼 Why hire Gulshan?"]
            };
        }

        // 3. HR: Location & Relocation //
        if (q.includes("location") || q.includes("relocate") || q.includes("relocation") || q.includes("remote") || q.includes("hybrid") || q.includes("city") || q.includes("bangalore") || q.includes("pune") || q.includes("hyderabad") || q.includes("noida")) {
            return {
                text: `### 📍 Location & Relocation Preferences\n\n` +
                    `* **Current Base**: Varanasi, Uttar Pradesh, India.\n` +
                    `* **University**: Lovely Professional University (LPU), Phagwara, Punjab.\n` +
                    `* **Relocation**: **100% willing and open to relocate** to top technology hubs including:\n` +
                    `  * Bangalore (Bengaluru)\n` +
                    `  * Hyderabad\n` +
                    `  * Pune\n` +
                    `  * Delhi-NCR / Noida / Gurgaon\n` +
                    `  * Mumbai / Chennai / Kolkata\n` +
                    `* **Work Modes**: Fully comfortable with **On-site**, **Hybrid**, and **Remote** models.`,
                quickReplies: ["💼 Why hire Gulshan?", "📞 Schedule an Interview", "Download CV"]
            };
        }

        // 4. HR: Salary Expectations / Compensation //
        if (q.includes("salary") || q.includes("ctc") || q.includes("compensation") || q.includes("package") || q.includes("stipend") || q.includes("expectation")) {
            return {
                text: `### 💰 Compensation Expectations\n\n` +
                    `Gulshan is open to discussing competitive compensation packages that align with **industry standards for SDE / Data roles** based on the organization's grade, role responsibilities, and location.\n\n` +
                    `He prioritizes **high-impact learning opportunities, engineering scale, and growth trajectory**.\n\n` +
                    `You can reach him directly to discuss role details!`,
                quickReplies: ["📞 Schedule an Interview", "💼 Why hire Gulshan?", "Download CV"]
            };
        }

        // 5. HR: Strengths & Weaknesses / Work Style //
        if (q.includes("strength") || q.includes("weakness") || q.includes("work style") || q.includes("under pressure") || q.includes("teamwork") || q.includes("conflict") || q.includes("deadline")) {
            return {
                text: `### 🧠 Strengths & Engineering Attributes\n\n` +
                    `* **Core Strengths**:\n` +
                    `  1. **Analytical Rigor**: Strong foundation in Mathematics & Physics (BSc degree) which enhances his algorithmic reasoning and data model evaluation.\n` +
                    `  2. **End-to-End Ownership**: Capable of building database schemas, backend APIs, interactive UI, and ML deployment.\n` +
                    `  3. **Disciplined Execution**: Effective time management across sprint deliverables and technical challenges.\n\n` +
                    `* **Areas of Growth / Continuous Learning**:\n` +
                    `  * Continuously deepening expertise in high-throughput distributed architectures, microservices container orchestration (Kubernetes), and LLM agentic workflows.\n\n` +
                    `* **Collaboration & Deadlines**:\n` +
                    `  * Follows structured sprint planning, Git branching conventions, and clear documentation.`,
                quickReplies: ["💼 Why hire Gulshan?", "🚀 Top Technical Projects", "📞 Schedule an Interview"]
            };
        }

        // 6. HR: Future Goals / 3-5 Year Vision //
        if (q.includes("3 year") || q.includes("5 year") || q.includes("future") || q.includes("goal") || q.includes("career aspiration") || q.includes("vision")) {
            return {
                text: `### 🎯 3 to 5 Year Career Vision\n\n` +
                    `* **Short Term (1-2 Years)**:\n` +
                    `  * Deliver robust production code, master system resilience, and contribute directly to high-traffic services and intelligent data platforms.\n\n` +
                    `* **Long Term (3-5 Years)**:\n` +
                    `  * Grow into a **Senior Software Engineer / AI Architect**, designing scalable distributed systems, mentoring junior developers, and leading end-to-end product architecture.`,
                quickReplies: ["💼 Why hire Gulshan?", "🚀 Top Technical Projects", "Download CV"]
            };
        }

        // 7. HR / Recruiter: Schedule Interview / Contact //
        if (q.includes("interview") || q.includes("schedule") || q.includes("contact") || q.includes("call") || q.includes("email") || q.includes("phone") || q.includes("reach") || q.includes("connect")) {
            return {
                text: `### 📞 Connect Directly with Gulshan Pratap\n\n` +
                    `Recruiters and hiring managers can reach him immediately through:\n\n` +
                    `* 📱 **Direct Mobile / WhatsApp**: [+91 7355278994](tel:+917355278994)\n` +
                    `* 📧 **Primary Email**: [gulshanpratap42@gmail.com](mailto:gulshanpratap42@gmail.com)\n` +
                    `* 💼 **LinkedIn**: [linkedin.com/in/dev-gulshanpratap](https://www.linkedin.com/in/dev-gulshanpratap/)\n` +
                    `* 🐙 **GitHub**: [github.com/dev-gulshanpratap](https://github.com/dev-gulshanpratap)\n` +
                    `* 📄 **Direct Resume**: [Download CV (PDF)](/GulshanPratap-CV.pdf)\n\n` +
                    `Gulshan is responsive and typically replies within 2-4 hours.`,
                quickReplies: ["Download CV", "💼 Why hire Gulshan?", "🚀 Top Technical Projects"]
            };
        }

        // 8. Technical Projects //
        if (q.includes("project") || q.includes("smartmed") || q.includes("khatabook") || q.includes("earthquake") || q.includes("machinery") || q.includes("work") || q.includes("portfolio")) {
            return {
                text: `### 🚀 Featured Engineering Projects\n\n` +
                    `1. 💊 **SmartMed Box – IoT Medication Adherence System** (Mar'26 - Present)\n` +
                    `   * *Stack*: ESP32, Embedded C, IoT, GSM, GPS, DS3231 RTC.\n` +
                    `   * Features: Voice reminders, magnetic reed switch intake verification, live GPS caregiver emergency alerts, and failsafe offline battery support.\n\n` +
                    `2. 📊 **Earthquake Data Analysis & Prediction Dashboard** (Jun'26 - Jul'26)\n` +
                    `   * *Stack*: Python, Streamlit, Pandas, NumPy, Scikit-learn, Plotly.\n` +
                    `   * Features: Preprocessed global earthquake seismic datasets, built Scikit-learn ML models for magnitude classification and dynamic geospatial heatmaps.\n\n` +
                    `3. 📖 **KhataBook – Digital Ledger Management System** (Mar'26 - Jun'26)\n` +
                    `   * *Stack*: Java, Spring Boot, React.js, Vite, RESTful APIs.\n` +
                    `   * Features: Customer balance tracking, debit/credit ledger records, and transactional account summary generation.\n` +
                    `   * [KhataBook GitHub Repo](https://github.com/dev-gulshanpratap/KhataBook)\n\n` +
                    `4. 🚜 **Industrial Machinery Rental System** (Feb'26 - Apr'26)\n` +
                    `   * *Stack*: PHP, HTML, CSS, MySQL.\n` +
                    `   * Features: Secure authentication, fleet reservation CRUD workflows, and transactional database management.\n` +
                    `   * [Machinery Project Repo](https://github.com/dev-gulshanpratap/machinery-rental-project)`,
                quickReplies: ["What are his skills?", "Show his certifications", "Download CV"]
            };
        }

        // 9. Technical Skills //
        if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language") || q.includes("python") || q.includes("java") || q.includes("react") || q.includes("spring") || q.includes("sql")) {
            return {
                text: `### 💻 Technical Skills & Proficiencies\n\n` +
                    `* **Languages**: Python (92%), Java (88%), C++ (85%), C (85%), JavaScript (88%)\n` +
                    `* **Web & Frameworks**: React.js, Spring Boot, PHP, HTML5, CSS3, REST APIs\n` +
                    `* **Data Science & ML**: Pandas, NumPy, Scikit-learn, Streamlit, Plotly, Matplotlib, Seaborn\n` +
                    `* **Databases & DevOps Tools**: MySQL, Git, GitHub, VS Code, XAMPP, ESP32\n` +
                    `* **Core CS Foundations**: Data Structures & Algorithms (DSA), OOP, DBMS, Machine Learning\n` +
                    `* **Soft Skills**: Problem Solving, Analytical Reasoning, Agile Time Management`,
                quickReplies: ["💼 Why hire Gulshan?", "🚀 Top Technical Projects", "Show his certifications"]
            };
        }

        // 10. Certifications //
        if (q.includes("cert") || q.includes("oracle") || q.includes("deloitte") || q.includes("hackerrank") || q.includes("ibm") || q.includes("credential")) {
            return {
                text: `### 📜 Verified Professional Certifications\n\n` +
                    `1. 🧠 **Oracle Cloud Infrastructure 2025 Certified Generative AI Professional**\n` +
                    `   * *Issuer*: Oracle University | *ID*: \`103051945OCI25GAIOCP\` | *Validity*: 2025-2027\n\n` +
                    `2. 📊 **Oracle Cloud Infrastructure 2025 Certified Data Science Professional**\n` +
                    `   * *Issuer*: Oracle University | *ID*: \`103051945OCI25DSOCP\` | *Validity*: 2025-2027\n\n` +
                    `3. ☁️ **Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate**\n` +
                    `   * *Issuer*: Oracle University | *Validity*: 2025-2027\n\n` +
                    `4. 🏆 **Deloitte Data Analytics Job Simulation**\n` +
                    `   * *Issuer*: Deloitte / Forage | *ID*: \`59c61abc48ed0424a2c2eef\`\n\n` +
                    `5. 🐍 **Python 101 for Data Science**\n` +
                    `   * *Issuer*: Cognitive Class (IBM Developer Skills Network) | *ID*: \`6d16e7dfd35240be9839e57870240168\`\n\n` +
                    `6. 🗄️ **SQL Intermediate Certification**\n` +
                    `   * *Issuer*: HackerRank\n\n` +
                    `*All certificates have interactive image previews & PDF downloads in the Certifications section.*`,
                quickReplies: ["💼 Why hire Gulshan?", "🚀 Top Technical Projects", "Download CV"]
            };
        }

        // 11. Education //
        if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("lpu") || q.includes("degree") || q.includes("mca") || q.includes("cgpa") || q.includes("academic")) {
            return {
                text: `### 🎓 Academic Qualifications\n\n` +
                    `* 🎓 **Master of Computer Applications (MCA)** (2025 – Present)\n` +
                    `  * **University**: Lovely Professional University (LPU), Punjab\n` +
                    `  * **Current CGPA**: **7.54 / 10**\n` +
                    `  * Focus: DSA, Object-Oriented Design, Cloud & Machine Learning Systems.\n\n` +
                    `* 🎓 **Bachelor of Science (Mathematics, Physics)** (2021 – 2024)\n` +
                    `  * **University**: Mahatma Gandhi Kashi Vidyapith (MGKVP), Varanasi\n` +
                    `  * **Score**: 51%\n\n` +
                    `* 🏫 **Senior Secondary (Class XII)** (2019 – 2020)\n` +
                    `  * **School**: Ideal New Star English School, Varanasi (57.6%)\n\n` +
                    `* 🏫 **Secondary (Class X)** (2017 – 2018)\n` +
                    `  * **School**: B.N.S English School, Varanasi (56.6%)`,
                quickReplies: ["What are his skills?", "💼 Why hire Gulshan?", "Download CV"]
            };
        }

        // 12. CV / Resume //
        if (q.includes("cv") || q.includes("resume") || q.includes("download") || q.includes("pdf")) {
            return {
                text: `### 📄 Download Official Resume\n\n` +
                    `You can view and download Gulshan's complete updated resume here:\n\n` +
                    `📥 [**Download Gulshan Pratap's CV (PDF)**](/GulshanPratap-CV.pdf)\n\n` +
                    `Includes full coursework, project repositories, verified credential IDs, and contact info.`,
                quickReplies: ["💼 Why hire Gulshan?", "📞 Schedule an Interview", "What are his skills?"]
            };
        }

        // 13. General Summary //
        return {
            text: `### 🤖 Gulshan's AI Career Assistant\n\n` +
                `I can answer any technical or HR inquiry regarding **Gulshan Pratap**:\n\n` +
                `* 💼 **For Recruiters / HR**: Why hire Gulshan, Notice period, Relocation preferences, Strengths, Interview scheduling.\n` +
                `* 💻 **For Tech Leads**: Deep-dive into SmartMed Box, Earthquake Analysis, Java/Spring Boot & Python stacks, MySQL, and ML.\n` +
                `* 📜 **Credentials**: 6 verified certificates with verification IDs.\n\n` +
                `What would you like to explore?`,
            quickReplies: [
                "💼 Why hire Gulshan?",
                "📍 Location & Notice Period",
                "🚀 Top Technical Projects",
                "🧠 Strengths & Work Style",
                "📞 Schedule an Interview"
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
        }, 500);
    };

    const resetChat = () => {
        setMessages([
            {
                id: 1,
                sender: "bot",
                text: "Chat reset! How can I assist you with Gulshan's profile, interview questions, or technical background today?",
                time: "Just now",
                quickReplies: [
                    "💼 Why hire Gulshan?",
                    "📍 Location & Notice Period",
                    "🚀 Top Technical Projects",
                    "🧠 Strengths & Work Style",
                    "📞 Schedule an Interview"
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
                        className="group relative flex items-center gap-3 rounded-full bg-slate-900 dark:bg-emerald-600 px-5 py-3.5 text-white shadow-2xl hover:bg-emerald-600 dark:hover:bg-emerald-500 transition-all duration-300 hover:scale-105 cursor-pointer border border-slate-700/50 dark:border-emerald-400/40"
                        aria-label="Open AI Assistant"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 dark:bg-white"></span>
                        </span>
                        <FontAwesomeIcon icon={faRobot} className="text-lg text-emerald-400 dark:text-white group-hover:text-white transition" />
                        <div className="flex flex-col text-left">
                            <span className="text-xs font-extrabold tracking-wide leading-tight">Ask AI Assistant</span>
                            <span className="text-[10px] text-emerald-300 dark:text-emerald-100 font-medium">HR & Technical Q&A</span>
                        </div>
                    </button>
                )}
            </div>

            {/* Chatbot Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[440px] h-[600px] max-h-[85vh] flex flex-col bg-white dark:bg-slate-950 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
                    {/* Header */}
                    <div className="bg-slate-900 dark:bg-slate-900 px-5 py-4 flex items-center justify-between text-white border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                                <FontAwesomeIcon icon={faRobot} style={{ fontSize: "16px" }} />
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900"></span>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold leading-tight">Gulshan&apos;s Career AI</h3>
                                <p className="text-[11px] text-emerald-400 font-medium">Recruiter & HR Interview Ready</p>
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
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950">
                        {messages.map((msg) => (
                            <div key={msg.id} className="space-y-2">
                                <div className={`flex items-start gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
                                    {msg.sender === "bot" ? (
                                        <div className="w-7 h-7 rounded-full bg-slate-900 dark:bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs shadow-xs border border-slate-800 dark:border-slate-700">
                                            <FontAwesomeIcon icon={faRobot} />
                                        </div>
                                    ) : (
                                        <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs shadow-xs">
                                            <FontAwesomeIcon icon={faUser} />
                                        </div>
                                    )}

                                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                                        msg.sender === "user"
                                            ? "bg-slate-900 dark:bg-emerald-600 text-white rounded-tr-none"
                                            : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 rounded-tl-none"
                                    }`}>
                                        <div className="whitespace-pre-wrap space-y-1">
                                            {msg.text.split("\n").map((line, lIdx) => (
                                                <span key={lIdx} className="block">
                                                    {line.startsWith("### ") ? (
                                                        <span className="font-bold text-sm text-slate-900 dark:text-white block mt-1 mb-1">{line.replace("### ", "")}</span>
                                                    ) : (
                                                        <span dangerouslySetInnerHTML={{
                                                            __html: line
                                                                .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>')
                                                                .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
                                                                .replace(/`(.*?)`/g, '<code class="bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 px-1 rounded font-mono text-[11px]">$1</code>')
                                                                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 underline font-semibold hover:opacity-80">$1 &rarr;</a>')
                                                        }} />
                                                    )}
                                                </span>
                                            ))}
                                        </div>
                                        <div className={`text-[10px] mt-1.5 font-medium ${msg.sender === "user" ? "text-slate-300 dark:text-emerald-100 text-right" : "text-slate-400 dark:text-slate-500"}`}>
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
                                                className="text-[11px] font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500 dark:hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-slate-800 px-2.5 py-1 rounded-full shadow-2xs transition duration-200 cursor-pointer"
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
                                <div className="w-7 h-7 rounded-full bg-slate-900 dark:bg-slate-800 text-emerald-400 flex items-center justify-center text-xs">
                                    <FontAwesomeIcon icon={faRobot} />
                                </div>
                                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-2xl rounded-tl-none shadow-2xs flex items-center gap-1.5 text-slate-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Bar */}
                    <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage();
                            }}
                            className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 rounded-2xl px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white dark:focus-within:bg-slate-800 focus-within:ring-2 focus-within:ring-emerald-100 dark:focus-within:ring-emerald-950 transition duration-200"
                        >
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask HR questions, skills, projects..."
                                className="flex-1 bg-transparent text-xs text-slate-800 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 py-1.5"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim()}
                                className={`w-8 h-8 rounded-xl flex items-center justify-center transition duration-200 cursor-pointer ${
                                    inputValue.trim()
                                        ? "bg-slate-900 dark:bg-emerald-600 text-white hover:bg-emerald-600 dark:hover:bg-emerald-500 shadow-sm"
                                        : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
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
