import { useState } from "react";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact"


type Section = "about" | "skills" | "experience" | "projects" | "contact";

const Home = () => {
    const [section, setSection] = useState<Section>("about");
    return (
        <div>
            <nav>
                <button onClick={() => setSection("about")}>
                    About
                </button>

                <button onClick={() => setSection("skills")}>
                    Skills
                </button>

                <button onClick={() => setSection("experience")}>
                    Experience
                </button>

                <button onClick={() => setSection("projects")}>
                    Projects
                </button>

                <button onClick={() => setSection("contact")}>
                    Contact
                </button>
            </nav>

            {section === "about" && <About />}
            {section === "skills" && <Skills />}
            {section === "experience" && <Experience />}
            {section === "projects" && <Projects />}
            {section === "contact" && <Contact />}
        </div>
    )
}

export default Home
