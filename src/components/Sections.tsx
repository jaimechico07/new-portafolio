
import type { Section } from "../types/section";
import type { IconType } from "react-icons";
import { IoPersonOutline, IoBarChartOutline, IoBriefcaseOutline, IoFolderOutline, IoMailOutline, IoChevronForwardOutline } from "react-icons/io5";



type NavbarProps = {
    onSectionChange: (section: Section) => void;
    activeSection: Section;
};

type NavSection = {
    id: Section;
    label: string;
    icon: IconType;
};

export const navSections: NavSection[] = [
    { id: "about", label: "About", icon: IoPersonOutline },
    { id: "skills", label: "Skills", icon: IoBarChartOutline },
    { id: "experience", label: "Experience", icon: IoBriefcaseOutline },
    { id: "projects", label: "Projects", icon: IoFolderOutline },
    { id: "contact", label: "Contact", icon: IoMailOutline },
];

const Sections = ({ onSectionChange, activeSection }: NavbarProps) => {
    return (
        <div className="p-5 ">
            <div className="text-green-neon flex items-center gap-2 mb-2">
                <IoChevronForwardOutline />
                <p className="font-space-grotesk text-sm">SELECT SECTION</p>
            </div>
            <div className="flex items-center gap-3 flex-wrap" >
                {navSections.map((section, index) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                        <button
                            key={section.id}
                            onClick={() => onSectionChange(section.id)}
                            aria-pressed={isActive}
                            className={`flex items-center gap-4 p-2 rounded-lg border duration-300 ${isActive
                                ? "border-green-neon bg-green-neon/10 text-white shadow-[0_0_18px_rgba(96,255,180,0.18)]"
                                : "border-gray-dark text-gray-text hover:border-green-neon hover:text-white"
                                }`}
                        >
                            <div className="flex flex-col items-start">
                                <span className={`font-jetbrains ${isActive ? "text-green-neon" : "text-gray-text"}`}>
                                    0{index + 1}
                                </span>
                                <span className="font-jetbrains ">{section.label}</span>
                            </div>
                            <Icon className="text-2xl" />
                        </button>
                    );
                })}
            </div>
        </div>
    )
}

export default Sections