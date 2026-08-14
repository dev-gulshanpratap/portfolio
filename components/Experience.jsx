// Declaring Client Component //
"use client"

// Importing Packages //
import { useState } from "react";
import Image from "next/image";
import {
    faCertificate,
    faAward,
    faBrain,
    faDatabase,
    faCloud,
    faEye,
    faTimes,
    faCheckCircle,
    faFilePdf,
    faDownload
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Exporting Default Function for Experience //
export default function Experience() {
    const [selectedCert, setSelectedCert] = useState(null);
    const [filterCategory, setFilterCategory] = useState("all");

    // All authentic certificates replaced as requested //
    const certifications = [
        {
            id: "oci-genai",
            category: "oracle",
            title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
            issuer: "Oracle University",
            role: "Oracle Certified Professional",
            date: "October 31, 2025",
            validity: "Valid until October 31, 2027",
            verificationId: "103051945OCI25GAIOCP",
            signatory: "Damien Carey, Senior Vice President",
            badge: "Professional Level",
            badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
            icon: faBrain,
            imageUrl: "/oracle-generative-ai-cert.png",
            pdfUrl: "/certificates/Certified Generative AI Professional.pdf",
            description: "Advanced certification validating capability to build and deploy Generative AI solutions, LLM architectures, fine-tuning, prompt engineering, RAG pipelines, and OCI Generative AI service integration."
        },
        {
            id: "oci-datascience",
            category: "oracle",
            title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
            issuer: "Oracle University",
            role: "Oracle Certified Professional",
            date: "October 31, 2025",
            validity: "Valid until October 31, 2027",
            verificationId: "103051945OCI25DSOCP",
            signatory: "Damien Carey, Senior Vice President",
            badge: "Professional Level",
            badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
            icon: faBrain,
            imageUrl: "/oracle-data-science-cert.png",
            pdfUrl: "/certificates/Certified Data Science Professional.pdf",
            description: "Certified proficiency in full machine learning lifecycles, training, evaluating, and deploying models using OCI Data Science, automated machine learning (AutoML), and MLOps practices."
        },
        {
            id: "oci-aifoundations",
            category: "oracle",
            title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
            issuer: "Oracle University",
            role: "Oracle Certified Foundations Associate",
            date: "October 31, 2025",
            validity: "Valid until October 31, 2027",
            signatory: "Damien Carey, Senior Vice President",
            badge: "Associate Level",
            badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
            icon: faCloud,
            imageUrl: "/oracle-ai-foundations-cert.png",
            pdfUrl: "/certificates/Certified AI Foundations Associate.pdf",
            description: "Fundamental certification in artificial intelligence, machine learning algorithms, deep learning concepts, and cloud-based AI service ecosystems."
        },
        {
            id: "deloitte-analytics",
            category: "analytics",
            title: "Data Analytics Job Simulation",
            issuer: "Deloitte",
            role: "Job Simulation Certificate",
            date: "March 27, 2026",
            verificationId: "59c61abc48ed0424a2c2eef",
            signatory: "Tina McCreery, Chief Human Resources Officer",
            badge: "Deloitte Verified",
            badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
            icon: faAward,
            imageUrl: "/deloitte-analytics-cert.png",
            pdfUrl: "/certificates/Data Analytics Job Simulation.pdf",
            description: "Completed practical simulation tasks including exploratory data analysis, telemetry analysis, forensic technology investigations, and data-driven executive presentation."
        },
        {
            id: "python-ibm",
            category: "analytics",
            title: "Python 101 for Data Science",
            issuer: "Cognitive Class (IBM Developer Skills Network)",
            role: "Course Certificate (PY0101EN)",
            date: "February 7, 2026",
            verificationId: "6d16e7dfd35240be9839e57870240168",
            badge: "IBM Powered",
            badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
            icon: faBrain,
            imageUrl: "/python-datascience-cert.png",
            pdfUrl: "/certificates/python.pdf",
            description: "Certified competence in Python fundamentals, data structures, working with NumPy arrays, Pandas dataframes, and end-to-end data manipulation."
        },
        {
            id: "hackerrank-sql",
            category: "db",
            title: "SQL Intermediate Certification",
            issuer: "HackerRank",
            role: "HackerRank Skill Certification",
            date: "September 2025",
            badge: "HackerRank Verified",
            badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
            icon: faDatabase,
            imageUrl: "/hackerrank-sql-cert.png",
            pdfUrl: "/certificates/sql_intermediate certificate.pdf",
            description: "Certified problem-solving capability in complex SQL queries, multi-table joins, nested queries, aggregate reporting, and relational database logic."
        },
    ];

    const filterButtons = [
        { key: "all", label: "All Certificates" },
        { key: "oracle", label: "Oracle AI & Cloud" },
        { key: "analytics", label: "Data Analytics & ML" },
        { key: "db", label: "Databases & SQL" },
    ];

    const filteredCerts = certifications.filter(
        (c) => filterCategory === "all" || c.category === filterCategory
    );

    return (
        <section id="experience" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/80">
            {/* Header */}
            <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    <FontAwesomeIcon icon={faCertificate} className="text-emerald-600" />
                    Verified Credentials
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                    Certificates & Recognition
                </h2>
                <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
                    Official certifications from Oracle University, Deloitte, Cognitive Class (IBM), and HackerRank with verified IDs and credentials.
                </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 my-10 select-none">
                {filterButtons.map((filter, key) => {
                    const isActive = filterCategory === filter.key;
                    return (
                        <button
                            key={key}
                            className={`flex items-center text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition duration-200 cursor-pointer ${
                                isActive
                                    ? "bg-slate-900 text-white shadow-sm"
                                    : "bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-50"
                            }`}
                            onClick={() => setFilterCategory(filter.key)}
                        >
                            {filter.label}
                        </button>
                    );
                })}
            </div>

            {/* Certificate Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCerts.map((cert) => {
                    return (
                        <div
                            key={cert.id}
                            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md hover:border-slate-300 transition duration-300 p-6 gap-5 group"
                        >
                            {/* Card Header & Content */}
                            <div className="flex flex-col gap-3.5">
                                <div className="flex justify-between items-start gap-2">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 border border-slate-200/60 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition duration-200">
                                        <FontAwesomeIcon icon={cert.icon} style={{ fontSize: "18px" }} />
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${cert.badgeColor}`}>
                                            {cert.badge}
                                        </span>
                                        <span className="text-[11px] text-slate-400 font-medium">{cert.date}</span>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                                        {cert.title}
                                    </h3>
                                    <p className="text-xs font-semibold text-emerald-700 mt-1">
                                        {cert.issuer}
                                    </p>
                                </div>

                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {cert.description}
                                </p>

                                {cert.verificationId && (
                                    <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1 font-mono break-all">
                                        <span className="font-semibold text-slate-700">Verification ID:</span> {cert.verificationId}
                                    </div>
                                )}
                            </div>

                            {/* Actions Footer */}
                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                                <button
                                    onClick={() => setSelectedCert(cert)}
                                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600 transition duration-200 cursor-pointer"
                                >
                                    <FontAwesomeIcon icon={faEye} style={{ fontSize: "12px" }} />
                                    View Certificate
                                </button>

                                {cert.pdfUrl && (
                                    <a
                                        href={cert.pdfUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 border border-slate-200/60 px-3 py-2 rounded-xl transition duration-200"
                                    >
                                        <FontAwesomeIcon icon={faFilePdf} style={{ fontSize: "11px" }} />
                                        PDF
                                    </a>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Fullscreen Lightbox Modal */}
            {selectedCert && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
                    onClick={() => setSelectedCert(null)}
                >
                    <div
                        className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6 flex flex-col max-h-[92vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex justify-between items-start pb-4 border-b border-slate-100">
                            <div>
                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md mb-1">
                                    <FontAwesomeIcon icon={faCheckCircle} /> Verified Certificate
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900">{selectedCert.title}</h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    {selectedCert.issuer} &bull; {selectedCert.date}
                                    {selectedCert.validity && ` &bull; ${selectedCert.validity}`}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedCert(null)}
                                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                                aria-label="Close"
                            >
                                <FontAwesomeIcon icon={faTimes} style={{ fontSize: "18px" }} />
                            </button>
                        </div>

                        {/* Certificate Image View */}
                        <div className="my-4 rounded-xl overflow-auto border border-slate-200 flex justify-center bg-slate-50 p-2">
                            <Image
                                src={selectedCert.imageUrl}
                                alt={selectedCert.title}
                                width={1200}
                                height={850}
                                className="w-full h-auto max-h-[65vh] object-contain rounded-lg shadow-xs"
                            />
                        </div>

                        {/* Modal Footer */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                            <div className="text-xs text-slate-500 font-mono">
                                {selectedCert.verificationId && (
                                    <span>Verification ID: <strong className="text-slate-700">{selectedCert.verificationId}</strong></span>
                                )}
                            </div>
                            <div className="flex items-center gap-2.5">
                                {selectedCert.pdfUrl && (
                                    <a
                                        href={selectedCert.pdfUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600 transition"
                                    >
                                        <FontAwesomeIcon icon={faFilePdf} />
                                        Open Official PDF
                                    </a>
                                )}
                                <button
                                    onClick={() => setSelectedCert(null)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}