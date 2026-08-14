// Declaring Client Component //
"use client"

// Importing Packages //
import Image from 'next/image';
import Typewriter from 'typewriter-effect';

// Exporting Default Function for HomeSection //
export default function HomeSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
                    {/* Status Pill Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
                        </span>
                        Available for Software & Data Roles
                    </div>

                    {/* Headline */}
                    <div className="space-y-2">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                            Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-800 to-emerald-600 dark:from-white dark:via-emerald-300 dark:to-emerald-400">Gulshan Pratap</span>
                        </h1>
                        <div className="text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300 min-h-[2.5rem]">
                            <Typewriter
                                options={{
                                    strings: [
                                        "Full-Stack Developer",
                                        "Data Analyst",
                                        "Python & Java Developer",
                                        "IoT & Embedded Systems Engineer",
                                        "Problem Solver"
                                    ],
                                    autoStart: true,
                                    loop: true
                                }}
                            />
                        </div>
                    </div>

                    {/* Bio */}
                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        Master of Computer Applications student at <strong className="font-semibold text-slate-800 dark:text-white">Lovely Professional University</strong>. Building robust, data-driven web applications, machine learning analytics platforms, and intelligent IoT systems with clean architecture and modern engineering practices.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:shadow-lg transition duration-200"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16m-7 6h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                            View Projects
                        </a>
                        <a
                            href="/GulshanPratap-CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition duration-200"
                        >
                            <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            Download CV
                        </a>
                        <a
                            href="#contacts"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-900 transition duration-200"
                        >
                            Get In Touch &rarr;
                        </a>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-5 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 w-full">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Connect</span>
                        <a
                            href="https://www.linkedin.com/in/dev-gulshanpratap/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 dark:text-slate-400 hover:text-[#0077b5] dark:hover:text-[#0077b5] hover:scale-110 transition duration-200"
                            aria-label="LinkedIn Profile"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>
                        </a>
                        <a
                            href="https://github.com/dev-gulshanpratap"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:scale-110 transition duration-200"
                            aria-label="GitHub Profile"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 496 512"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
                        </a>
                        <a
                            href="mailto:gulshanpratap42@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:scale-110 transition duration-200"
                            aria-label="Email Gulshan"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 512 512"><path d="M64 112c-8.8 0-16 7.2-16 16l0 22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1l0-22.1c0-8.8-7.2-16-16-16L64 112zM48 212.2L48 384c0 8.8 7.2 16 16 16l384 0c8.8 0 16-7.2 16-16l0-171.8L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64l384 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128z"/></svg>
                        </a>
                    </div>
                </div>

                {/* Right Image Container (Circular Avatar DP) */}
                <div className="lg:col-span-5 flex justify-center items-center">
                    <div className="relative group">
                        {/* Ambient subtle glow background */}
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/30 via-teal-500/20 to-emerald-600/30 blur-xl opacity-75 group-hover:opacity-100 transition duration-500 -z-10"></div>
                        
                        {/* Circular Ring Container */}
                        <div className="relative rounded-full p-2.5 bg-white/80 dark:bg-slate-900/80 border-2 border-slate-200/80 dark:border-slate-800 shadow-2xl backdrop-blur-sm">
                            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 ring-4 ring-emerald-500/20 dark:ring-emerald-500/30">
                                <Image
                                    width={400}
                                    height={400}
                                    src="/profile.jpg"
                                    alt="Gulshan Pratap"
                                    priority
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}