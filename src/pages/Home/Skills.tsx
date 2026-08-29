import {
    FaCode,
    FaDatabase,
    FaGitAlt,
    FaJava,
    FaPython,
    FaReact,
} from "react-icons/fa";

import {
    SiAngular,
    SiJavascript,
    SiKotlin,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiPhp,
    SiPostman,
    SiRedux,
    SiSpringboot,
    SiTailwindcss,
    SiTypescript,
    SiGithub,
    SiJira,
    SiTrello,
    SiSass,
    SiBootstrap,
} from "react-icons/si";

import { VscVscodeInsiders } from "react-icons/vsc";

type Skill = {
    name: string;
    icon: React.ReactNode;
};

type SkillCardProps = {
    number: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    skills: Skill[];
    className?: string;
};

const SkillCard = ({
    number,
    title,
    description,
    icon,
    skills,
    className = "",
}: SkillCardProps) => {
    return (
        <article
            className={`
                group relative overflow-hidden rounded-2xl
                border border-white/10
                bg-white/[0.02]
                p-6
                transition-all duration-300
                hover:-translate-y-1
                hover:border-green-neon/50
                hover:bg-white/[0.04]
                hover:shadow-[0_0_30px_rgba(157,220,14,0.08)]
                ${className}
            `}
        >
            {/* Number */}
            <span className="absolute right-5 top-4 font-jetbrains text-xs text-white/20 transition-colors group-hover:text-green-neon/50">
                {number}
            </span>

            {/* Decorative line */}
            <div className="absolute left-0 top-0 h-px w-0 bg-green-neon transition-all duration-500 group-hover:w-full" />

            {/* Icon */}
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-green-neon/20 bg-green-neon/5 text-xl text-green-neon">
                {icon}
            </div>

            {/* Title */}
            <h3 className="font-jetbrains text-lg font-bold tracking-wide text-white">
                {title}
            </h3>

            <p className="mt-1 font-jetbrains text-xs text-gray-text">
                {description}
            </p>

            {/* Skills */}
            <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <div
                        key={skill.name}
                        className="
                            flex items-center gap-2
                            rounded-md
                            border border-white/10
                            bg-black/30
                            px-2.5 py-1.5
                            font-jetbrains text-xs
                            text-gray-text
                            transition-all duration-200
                            hover:border-green-neon/30
                            hover:text-green-neon
                        "
                    >
                        <span className="text-sm">
                            {skill.icon}
                        </span>

                        <span>{skill.name}</span>
                    </div>
                ))}
            </div>
        </article>
    );
};

const Skills = () => {
    return (
        <section className="flex h-full flex-col px-10 py-8">

            {/* Header */}
            <div className="mb-6">
                <div className="mb-2 flex items-center gap-3">
                    <span className="font-jetbrains text-xs text-green-neon">
                        02 /
                    </span>

                    <span className="h-px w-8 bg-green-neon" />

                    <span className="font-jetbrains text-xs tracking-widest text-gray-text">
                        SKILLS
                    </span>
                </div>

                <h2 className="font-jetbrains text-3xl font-bold text-white">
                    TECNOLOGIAS QUE DOMINO
                </h2>

                <p className="mt-2 max-w-xl font-jetbrains text-sm text-gray-text">
                    Las tecnologías y herramientas que utilizo para construir aplicaciones modernas,
                    escalables y confiables.
                </p>
            </div>

            {/* BENTO GRID */}
            <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                {/* LANGUAGES */}
                <SkillCard
                    number="01"
                    title="LANGUAGES"
                    description="Programming languages"
                    icon={<FaCode />}
                    className="xl:col-span-2"
                    skills={[
                        {
                            name: "JavaScript",
                            icon: <SiJavascript />,
                        },
                        {
                            name: "TypeScript",
                            icon: <SiTypescript />,
                        },
                        {
                            name: "Java",
                            icon: <FaJava />,
                        },
                        {
                            name: "Python",
                            icon: <FaPython />,
                        },
                        {
                            name: "PHP",
                            icon: <SiPhp />,
                        },
                        {
                            name: "Kotlin",
                            icon: <SiKotlin />,
                        },
                        {
                            name: "SQL",
                            icon: <FaDatabase />,
                        },
                        {
                            name: "HTML",
                            icon: <FaCode />,
                        },
                        {
                            name: "CSS",
                            icon: <FaCode />,
                        },
                    ]}
                />

                {/* FRONTEND */}
                <SkillCard
                    number="02"
                    title="FRONTEND"
                    description="Interfaces & experiences"
                    icon={<FaReact />}
                    className="xl:col-span-2"
                    skills={[
                        {
                            name: "React",
                            icon: <FaReact />,
                        },
                        {
                            name: "Angular",
                            icon: <SiAngular />,
                        },
                        {
                            name: "Next.js",
                            icon: <SiNextdotjs />,
                        },
                        {
                            name: "React Native",
                            icon: <FaReact />,
                        },
                        {
                            name: "Redux",
                            icon: <SiRedux />,
                        },
                        {
                            name: "Tailwind CSS",
                            icon: <SiTailwindcss />,
                        },
                        {
                            name: "Bootstrap",
                            icon: <SiBootstrap />,
                        },
                        {
                            name: "SCSS",
                            icon: <SiSass />,
                        },
                    ]}
                />

                {/* BACKEND */}
                <SkillCard
                    number="03"
                    title="BACKEND"
                    description="Server-side development"
                    icon={<FaCode />}
                    className="xl:col-span-2"
                    skills={[
                        {
                            name: "Node.js",
                            icon: <SiNodedotjs />,
                        },
                        {
                            name: "Spring Boot",
                            icon: <SiSpringboot />,
                        },
                    ]}
                />

                {/* DATABASE */}
                <SkillCard
                    number="04"
                    title="DATABASES"
                    description="Data storage"
                    icon={<FaDatabase />}
                    className="xl:col-span-2"
                    skills={[
                        {
                            name: "MySQL",
                            icon: <SiMysql />,
                        },
                        {
                            name: "MongoDB",
                            icon: <SiMongodb />,
                        },
                    ]}
                />

                {/* TOOLS */}
                <SkillCard
                    number="05"
                    title="TOOLS & WORKFLOW"
                    description="Development environment"
                    icon={<FaGitAlt />}
                    className="xl:col-span-4"
                    skills={[
                        {
                            name: "Git",
                            icon: <FaGitAlt />,
                        },
                        {
                            name: "GitHub",
                            icon: <SiGithub />,
                        },
                        {
                            name: "VS Code",
                            icon: <VscVscodeInsiders />,
                        },
                        {
                            name: "Cursor",
                            icon: <FaCode />,
                        },
                        {
                            name: "Postman",
                            icon: <SiPostman />,
                        },
                        {
                            name: "Jira",
                            icon: <SiJira />,
                        },
                        {
                            name: "Trello",
                            icon: <SiTrello />,
                        },
                    ]}
                />

            </div>
        </section>
    );
};

export default Skills;