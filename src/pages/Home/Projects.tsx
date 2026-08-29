import {
    SiAngular,
    SiAuth0,
    SiFirebase,
    SiReact,
    SiSass,
    SiTailwindcss,
    SiTypescript,
    SiVite,
} from "react-icons/si";

import { IoLogoGithub } from "react-icons/io5";

type Project = {
    id: number;
    mainImage: string;
    title: string;
    skills: string[];
    description: string;
    links: {
        website: string;
        github: string;
    };
};

const projects: Project[] = [
    {
        id: 1,
        mainImage: "/assets/myProjects/webStore/webStore.png",
        title: "WebStore",
        skills: ["Tailwind CSS", "React", "Vite"],
        description:
            "Interfaz de comercio electrónico para navegar y comprar componentes y capas de UI.",
        links: {
            website: "https://storefigma.netlify.app/",
            github: "https://github.com/jaimechico07/WebStore",
        },
    },
    {
        id: 2,
        mainImage: "/assets/myProjects/coffeStore/cafeStore.png",
        title: "Cafe Klang",
        skills: ["Tailwind CSS", "React", "Vite"],
        description:
            "Página web de una cafetería con el menú, opiniones de clientes y datos de contacto.",
        links: {
            website: "https://coffeewebstore.netlify.app/",
            github: "https://github.com/jaimechico07/webCoffee",
        },
    },
    {
        id: 5,
        mainImage: "/assets/myProjects/pokedex/pokedex.png",
        title: "Pokédex",
        skills: ["Tailwind CSS", "React", "Vite"],
        description:
            "Una Pokédex interactiva que ofrece información detallada sobre los Pokémon.",
        links: {
            website: "https://jr-pokedex.netlify.app/",
            github: "https://github.com/jaimechico07/pokedex",
        },
    },
    {
        id: 6,
        mainImage: "/assets/myProjects/myKitchen/mykitchen.png",
        title: "MyKitchen",
        skills: ["Tailwind CSS", "TypeScript", "Angular"],
        description:
            "Platform de aprendizaje culinario que integra APIs externas y Firebase.",
        links: {
            website: "https://cookinglearn.netlify.app/",
            github: "https://github.com/jaimechico07/project-w2",
        },
    },
    {
        id: 7,
        mainImage: "/assets/myProjects/yokaifilm/yokaifilm.png",
        title: "Yokaifilm",
        skills: ["Tailwind CSS", "TypeScript", "Angular", "Auth0"],
        description:
            "Platform de películas que utiliza la API de TMDB y autenticación de Auth0.",
        links: {
            website: "https://yokaifilm.netlify.app",
            github: "https://github.com/jaimechico07/moviesWeb",
        },
    },
    {
        id: 8,
        mainImage: "/assets/myProjects/rosaVergara/rosavergara.png",
        title: "Rosa Vergara",
        skills: [
            "SCSS",
            "JavaScript",
            "PHP"
        ],
        description: "Página web de una maquilladora en la que se presentan sus servicios e información sobre su academia de maquillaje.",
        links: {
            website: "https://rosavergaradev.netlify.app/",
            github: "https://github.com/jaimechico07/RosaVergaraAngular"
        }
    },
];

const skillIcons: Record<string, React.ReactNode> = {
    "React": <SiReact />,
    "Tailwind CSS": <SiTailwindcss />,
    "Vite": <SiVite />,
    "Angular": <SiAngular />,
    "TypeScript": <SiTypescript />,
    "Auth0": <SiAuth0 />,
    "Firebase": <SiFirebase />,
    "SCSS": <SiSass />,
};

type ProjectCardProps = {
    project: Project;
    className?: string;
};

const ProjectCard = ({
    project,
    className = "",
}: ProjectCardProps) => {
    return (
        <article
            className={`
                group relative
                overflow-hidden
                rounded-xl
                border border-white/10
                bg-black
                ${className}
            `}
        >
            {/* IMAGE */}

            <img
                src={project.mainImage}
                alt={project.title}
                className="
                    absolute inset-0
                    h-full w-full
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                "
            />

            {/* Dark gradient */}

            <div
                className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/30
                    to-transparent
                    opacity-70
                    transition-opacity
                    duration-300
                    group-hover:opacity-90
                "
            />

            {/* Project number */}

            <span
                className="
                    absolute left-4 top-4
                    z-10
                    font-jetbrains
                    text-xs
                    text-green-neon
                "
            >
                0{project.id}
            </span>

            {/* Content */}

            <div
                className="
                    absolute inset-x-0 bottom-0
                    z-10
                    translate-y-4
                    p-5
                    transition-transform
                    duration-300
                    group-hover:translate-y-0
                "
            >

                <div className="flex items-end justify-between gap-4">

                    <div>

                        <h3
                            className="
                                font-jetbrains
                                text-xl
                                font-bold
                                text-white
                            "
                        >
                            {project.title}
                        </h3>

                        {/* <p
                            className="
                                mt-1
                                max-w-md
                                font-jetbrains
                                text-xs
                                leading-5
                                text-white/70
                                opacity-0
                                transition-opacity
                                duration-300
                                group-hover:opacity-100
                            "
                        >
                            {project.description}
                        </p> */}

                    </div>

                    {/* Links */}

                    <div className="flex gap-2">

                        <a
                            href={project.links.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex h-9 w-9
                                items-center justify-center
                                rounded-lg
                                border border-white/20
                                bg-black/50
                                text-white
                                backdrop-blur-sm
                                transition-colors
                                hover:border-green-neon
                                hover:text-green-neon
                            "
                        >
                            ↗
                        </a>

                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex h-9 w-9
                                items-center justify-center
                                rounded-lg
                                border border-white/20
                                bg-black/50
                                text-white
                                backdrop-blur-sm
                                transition-colors
                                hover:border-green-neon
                                hover:text-green-neon
                            "
                        >
                            <IoLogoGithub />
                        </a>

                    </div>

                </div>

                {/* Skills */}

                <div
                    className="
                        mt-3
                        flex flex-wrap
                        gap-1.5
                        opacity-0
                        transition-opacity
                        duration-300
                        group-hover:opacity-100
                    "
                >
                    {project.skills.map((skill) => (
                        <span
                            key={skill}
                            className="
                                flex items-center gap-1.5
                                rounded-md
                                border border-white/10
                                bg-black/60
                                px-2 py-1
                                font-jetbrains
                                text-[10px]
                                text-gray-text
                                backdrop-blur-sm
                            "
                        >
                            {skillIcons[skill]}

                            {skill}
                        </span>
                    ))}
                </div>

            </div>
        </article>
    );
};

const Projects = () => {
    const featuredProjects = projects.slice(0, 6);

    return (
        <section className="flex w-full h-full flex-col px-10 py-7">

            {/* HEADER */}

            <div className="mb-5 flex items-end justify-between">

                <div>

                    <div className="mb-2 flex items-center gap-3">

                        <span className="font-jetbrains text-xs text-green-neon">
                            04 /
                        </span>

                        <span className="h-px w-8 bg-green-neon" />

                        <span className="font-jetbrains text-xs tracking-[0.2em] text-gray-text">
                            PROJECTOS
                        </span>

                    </div>

                    <h2 className="font-jetbrains text-3xl font-bold text-white">
                        SELECTED WORK
                    </h2>

                    <p className="mt-1 font-jetbrains text-xs text-gray-text">
                        Una recopilación de cosas que he creado.
                    </p>

                </div>

                <span className="font-jetbrains text-xs text-white/20">
                    {projects.length} PROJECTS
                </span>

            </div>


            {/* BENTO */}

            <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">

                {/* MAIN PROJECT */}

                <ProjectCard
                    project={featuredProjects[4]}
                    className="
                        min-h-[280px]
                        md:col-span-2
                        lg:col-span-2
                        lg:row-span-2
                    "
                />

                {/* SECOND */}

                <ProjectCard
                    project={featuredProjects[5]}
                    className="
                        min-h-[200px]
                        lg:col-span-2
                    "
                />

                {/* THIRD */}

                <ProjectCard
                    project={featuredProjects[1]}
                    className="
                        min-h-[200px]
                    "
                />

                {/* FOURTH */}

                <ProjectCard
                    project={featuredProjects[3]}
                    className="
                        min-h-[200px]
                    "
                />

                {/* FIFTH */}

                <ProjectCard
                    project={featuredProjects[2]}
                    className="
                        min-h-[200px]
                    "
                />

                {/* SIXTH */}

                <ProjectCard
                    project={featuredProjects[0]}
                    className="
                        min-h-[200px]
                    "
                />

            </div>

        </section>
    );
};

export default Projects