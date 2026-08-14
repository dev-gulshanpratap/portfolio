// Declaring Client Component //
"use client"

// Importing Packages //
import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

// Exporting Default Function for Header //
export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme, mounted } = useTheme();

    // Returning JSX //
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
                <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 font-mono text-sm font-extrabold shadow-sm">
                        GP
                    </span>
                    <span>Gulshan <span className="text-emerald-600 dark:text-emerald-400">Pratap</span></span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Home</a>
                    <a href="#skills" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Skills</a>
                    <a href="#projects" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Projects</a>
                    <a href="#experience" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Certifications</a>
                    <a href="#education" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Education</a>
                    <a href="#contacts" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-200">Contact</a>
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    {/* Theme Toggle Button */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition duration-200 cursor-pointer"
                        title={mounted ? `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode` : "Toggle theme"}
                    >
                        {mounted ? (
                            <FontAwesomeIcon
                                icon={theme === "dark" ? faSun : faMoon}
                                className={theme === "dark" ? "text-amber-400 text-sm" : "text-slate-700 text-sm"}
                            />
                        ) : (
                            <span className="w-4 h-4 block"></span>
                        )}
                    </button>

                    <a
                        href="/GulshanPratap-CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600 dark:hover:bg-emerald-500 transition duration-200"
                    >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Resume
                    </a>
                </div>

                {/* Mobile Header Controls */}
                <div className="flex md:hidden items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                    >
                        {mounted && (
                            <FontAwesomeIcon
                                icon={theme === "dark" ? faSun : faMoon}
                                className={theme === "dark" ? "text-amber-400 text-sm" : "text-slate-700 text-sm"}
                            />
                        )}
                    </button>

                    <button
                        className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition"
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className={`hamburger ${isMenuOpen ? "active" : ""}`}><span></span><span></span><span></span></div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <nav className="flex flex-col md:hidden border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-6 py-4 space-y-3 text-sm font-medium text-slate-700 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                    <a href="#" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Home</a>
                    <a href="#skills" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Skills</a>
                    <a href="#projects" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Projects</a>
                    <a href="#experience" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Certifications</a>
                    <a href="#education" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Education</a>
                    <a href="#contacts" onClick={() => setIsMenuOpen(false)} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">Contact</a>
                    <a
                        href="/GulshanPratap-CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600 dark:hover:bg-emerald-500 transition"
                    >
                        Download Resume
                    </a>
                </nav>
            )}
        </header>
    )
}