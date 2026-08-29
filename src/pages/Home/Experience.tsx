import { IoCalendarOutline } from "react-icons/io5";
import { TbFileCvFilled } from "react-icons/tb";

type ExperienceItem = {
    year: string;
    company: string;
    role: string;
    type: string;
    location: string;
    description: string;
    skills: string[];
    current?: boolean;
};

const experiences: ExperienceItem[] = [
    {
        year: "2026 — NOW",
        company: "OPERINOVA",
        role: "Frontend Developer",
        type: "Individual Project",
        location: "Lima, Peru",
        description:
            "Desarrollé una aplicación web moderna centrada en las interfaces adaptativas, el rendimiento y la experiencia del usuario",
        skills: [
            "React",
            "Next.js",
            "Redux",
            "Angular",
            "Tailwind CSS",
            "GitHub",
        ],
        current: true,
    },
    {
        year: "2024 — 2025",
        company: "BCP CONSULTING",
        role: "Junior Frontend Developer",
        type: "Frontend Development",
        location: "Lima, Peru",
        description:
            "Contribuí a aplicaciones web y móviles, implementando formularios interactivos y interfaces responsivas mientras mejoraba la usabilidad y el rendimiento.",
        skills: [
            "React",
            "Angular",
            "React Native",
            "Tailwind CSS",
            "GitHub",
            "Trello",
        ],
    },
    {
        year: "2022 — 2023",
        company: "LIMA DIGITAL",
        role: "Frontend Developer Intern",
        type: "Internship",
        location: "Lima, Peru",
        description:
            "Presté apoyo al equipo de desarrollo front-end mediante la implementación de funcionalidades, la resolución de problemas y la mejora del rendimiento de la plataforma y de la calidad del código.",
        skills: [
            "React",
            "Angular",
            "Tailwind CSS",
            "Postman",
            "GitHub",
            "Trello",
        ],
    }
];

const ExperienceCard = ({
    experience,
    number,
}: {
    experience: ExperienceItem;
    number: string;
}) => {
    return (
        <article
            className="
                group relative overflow-hidden
                rounded-xl
                border border-white/10
                bg-white/[0.02]
                p-5
                transition-all duration-300
                hover:-translate-y-1
                hover:border-green-neon/40
                hover:bg-white/[0.04]
            "
        >
            {/* Top accent */}
            <div
                className="
                    absolute left-0 top-0
                    h-px w-0
                    bg-green-neon
                    transition-all duration-500
                    group-hover:w-full
                "
            />

            {/* Number */}
            <span
                className="
                    absolute right-5 top-4
                    font-jetbrains text-xs
                    text-white/20
                    transition-colors
                    group-hover:text-green-neon/50
                "
            >
                {number}
            </span>

            {/* Company */}
            <div className="flex items-start justify-between gap-4 pr-8">

                <div>
                    <h3 className="font-jetbrains text-lg font-bold text-white">
                        {experience.company}
                    </h3>

                    <p className="mt-1 font-jetbrains text-sm text-green-neon">
                        {experience.role}
                    </p>

                    <p className="mt-0.5 font-jetbrains text-[11px] text-gray-text">
                        {experience.type}
                    </p>
                </div>

                {experience.current && (
                    <span
                        className="
                            rounded-full
                            border border-green-neon/30
                            bg-green-neon/10
                            px-2 py-1
                            font-jetbrains text-[9px]
                            text-green-neon
                        "
                    >
                        CURRENT
                    </span>
                )}
            </div>

            {/* Date */}
            <div className="mt-4 flex items-center gap-2 font-jetbrains text-xs text-gray-text">
                <IoCalendarOutline />

                <span>{experience.year}</span>

                <span className="text-white/20">•</span>

                <span>{experience.location}</span>
            </div>

            {/* Description */}
            <p className="mt-4 font-jetbrains text-xs leading-5 text-gray-text">
                {experience.description}
            </p>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.skills.map((skill) => (
                    <span
                        key={skill}
                        className="
                            rounded-md
                            border border-white/10
                            bg-black/30
                            px-2 py-1
                            font-jetbrains
                            text-[10px]
                            text-gray-text
                            transition-colors
                            hover:border-green-neon/30
                            hover:text-green-neon
                        "
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </article>
    );
};

const Experience = () => {
    return (
        <section className="flex h-full flex-col px-10 py-7">

            {/* HEADER */}
            <div className="mb-5 flex items-end justify-between">

                <div>
                    <div className="mb-2 flex items-center  gap-3">

                        <span className="font-jetbrains text-xs text-green-neon">
                            03 /
                        </span>

                        <span className="h-px w-8 bg-green-neon" />

                        <span className="font-jetbrains text-xs tracking-[0.2em] text-gray-text">
                            EXPERIENCiA
                        </span>

                    </div>

                    <h2 className="font-jetbrains text-3xl font-bold text-white">
                        TRAYECTORIA PROFESIONAL
                    </h2>

                    <p className="mt-1 font-jetbrains text-xs text-gray-text">
                        Crear, aprender y crecer a través de proyectos del mundo real.
                    </p>

                    <a
                        href="../../assets/cv.pdf"
                        target="_blank"
                        className="flex mt-2 items-center gap-2 border border-transparent  hover:text-green-neon hover:border-green-neon rounded-xl duration-300 w-fit px-2 py-1"
                    >
                        <TbFileCvFilled className="text-green-neon " />
                        <span className="font-jetbrains text-xs text-gray-text">
                            Descargar CV
                        </span>
                    </a>
                </div>

                <span className="font-jetbrains text-xs text-white/20">
                    2022 → 2026
                </span>
            </div>

            {/* GRID */}
            <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-2">

                {/* Primera experiencia */}
                <ExperienceCard
                    experience={experiences[0]}
                    number="01"
                />

                {/* Segunda experiencia */}
                <ExperienceCard
                    experience={experiences[1]}
                    number="02"
                />

                {/* Tercera experiencia */}
                <div className="lg:col-span-2">
                    <ExperienceCard
                        experience={experiences[2]}
                        number="03"
                    />
                </div>

            </div>

        </section>
    );
};

export default Experience;