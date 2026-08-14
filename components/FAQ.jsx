// Exporting Default Function for FAQ //
export default function FAQ() {
    const FAQS = [
        {
            title: "What are your primary technical competencies?",
            description: "My core expertise covers Full-Stack Web Development (React.js, Java Spring Boot, PHP, REST APIs), Data Analytics & ML (Python, Pandas, NumPy, Scikit-learn, Streamlit), and Embedded IoT Engineering (ESP32, C/C++)."
        },
        {
            title: "Are you open to Software Engineering and Data Analyst roles?",
            description: "Yes! I am actively open for full-time Software Development Engineer (SDE), Full-Stack Developer, Data Analyst, and Machine Learning engineering opportunities."
        },
        {
            title: "Where can I review your code and project repositories?",
            description: "All source code, commits, and project documentation are openly available on my GitHub profile at github.com/dev-gulshanpratap."
        },
        {
            title: "What is the best way to get in touch?",
            description: "You can reach me directly via email at gulshanpratap42@gmail.com, on LinkedIn (in/dev-gulshanpratap), or by phone at +91 7355278994."
        }
    ];

    // Returning FAQS //
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex flex-col items-center text-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                    FAQ
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl">
                    Quick answers regarding my availability, background, and technical workflow.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                {FAQS.map((faq, key) => (
                    <div
                        key={key}
                        className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition duration-200 gap-2.5"
                    >
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-start gap-2.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                                ?
                            </span>
                            <span>{faq.title}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8.5">
                            {faq.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}