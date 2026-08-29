import { IoCodeSlashOutline } from "react-icons/io5";
import type { Section } from "../types/section";
import { navSections } from "./Sections";

type NavbarProps = {
    activeSection: Section;
    onSectionChange: (section: Section) => void;
};

const Navbar = ({ activeSection, onSectionChange }: NavbarProps) => {
    return (
        <nav className="flex justify-between items-center gap-4 border-b border-gray-dark p-4">
            <div className="text-white flex font-jetbrains">
                <h2 className="text-2xl">JCL</h2>
                <span className="text-green-neon text-2xl">.</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-end">
                {navSections.map((section) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                        <button
                            key={section.id}
                            onClick={() => onSectionChange(section.id)}
                            aria-pressed={isActive}
                            className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-xs font-jetbrains transition-all duration-300 ${isActive
                                    ? "border-green-neon bg-green-neon/10 text-white"
                                    : "border-gray-dark text-gray-text hover:border-green-neon hover:text-white"
                                }`}
                        >
                            <Icon className="text-base" />
                            <span>{section.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="rounded-sm border border-gray-dark ">
                <IoCodeSlashOutline className="text-green-neon text-2xl my-1 mx-3  " />
            </div>
        </nav>
    );
};

export default Navbar;