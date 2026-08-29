import { useState } from "react";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";
import Navbar from "../../components/Navbar";
import Sections from "../../components/Sections";
import type { Section } from "../../types/section";
import Footer from "../../components/Footer";

const Home = () => {
    const [section, setSection] = useState<Section>("about");

    return (
        <div className="border border-gray-dark m-5 rounded-lg min-h-[calc(100vh-2.5rem)] flex justify-between flex-col">
            <Navbar activeSection={section} onSectionChange={setSection} />
            <main className="flex-1 flex justify-center items-center py-6">
                {section === "about" && <About onSectionChange={setSection} />}
                {section === "skills" && <Skills />}
                {section === "experience" && <Experience />}
                {section === "projects" && <Projects />}
                {section === "contact" && <Contact />}
            </main>
            <Sections activeSection={section} onSectionChange={setSection} />
            <Footer />
        </div>
    );
};

export default Home;