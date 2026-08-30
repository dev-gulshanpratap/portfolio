// Importing Neccessary Packages //
import Header from "../components/Header";
import HomeSection from "../components/HomeSection";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";
import InteractiveCanvas3D from "../components/InteractiveCanvas3D";

// Exporting Default Function for Homepage //
export default function Homepage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-emerald-500 selection:text-white relative transition-colors duration-300 overflow-x-hidden">
      <InteractiveCanvas3D />
      <div className="relative z-10">
        <Header />
        <HomeSection />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <FAQ />
        <Footer />
        <ChatBot />
      </div>
    </main>
  );
}