import {
    IoLogoGithub,
    IoLogoLinkedin,
    IoMailOutline,
    IoLocationOutline,
    IoArrowForwardOutline,
    IoEllipse,
    IoLogoWhatsapp
} from "react-icons/io5";


const handleWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name") as string;
    const email = form.get("email") as string;
    const message = form.get("message") as string;

    const text = `Hola Jaime 

Nombre: ${name}
Email: ${email}

Mensaje:
${message}`;

    const phone = "519XXXXXXXX";

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
};

const Contact = () => {

    return (
        <section className="flex h-full w-full flex-col px-10 py-7">

            {/* HEADER */}

            <div className="mb-6">

                <div className="mb-2 flex items-center gap-3">

                    <span className="font-jetbrains text-xs text-green-neon">
                        05 /
                    </span>

                    <span className="h-px w-8 bg-green-neon" />

                    <span className="font-jetbrains text-xs tracking-[0.2em] text-gray-text">
                        CONTACTO
                    </span>

                </div>

                <h2 className="font-jetbrains text-3xl font-bold leading-tight text-white">
                    CONSTRUYAMOS
                    <br />
                    <span className="text-green-neon">
                        ALGO JUNTOS.
                    </span>
                </h2>

                <p className="mt-3 max-w-xl font-jetbrains text-xs leading-5 text-gray-text">
                    ¿Tienes algún proyecto, alguna oportunidad o simplemente quieres saludarme?
                    Mi bandeja de entrada siempre está abierta.
                </p>

            </div>


            {/* CONTENT */}

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-3">

                {/* CONTACT FORM */}

                <div
                    className="
                        flex
                        min-h-0
                        flex-col
                        rounded-xl
                        border
                        border-white/10
                        bg-white/[0.02]
                        p-5
                        lg:col-span-2
                    "
                >

                    {/* TERMINAL HEADER */}

                    <div className="mb-5 flex items-center justify-between">

                        <div className="flex items-center gap-2">

                            <IoEllipse className="text-red-500" />
                            <IoEllipse className="text-yellow-500" />
                            <IoEllipse className="text-green-500" />

                        </div>

                        <span className="font-jetbrains text-[10px] text-gray-text">
                            contact.sh
                        </span>

                    </div>


                    {/* COMMAND */}

                    <div className="mb-5 flex items-center gap-2">

                        <span className="font-jetbrains text-sm text-green-neon">
                            $
                        </span>

                        <span className="font-jetbrains text-sm text-white">
                            contact --send
                        </span>

                        <span className="h-4 w-2 animate-pulse bg-green-neon" />

                    </div>


                    {/* FORM */}

                    <form onSubmit={handleWhatsApp} className="flex min-h-0 flex-1 flex-col">

                        <div className="grid gap-4 sm:grid-cols-2">

                            {/* NAME */}

                            <div className="flex flex-col gap-2">

                                <label
                                    htmlFor="name"
                                    className="font-jetbrains text-[10px] text-gray-text"
                                >
                                    NAME
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Your name..."
                                    className="
                                        rounded-lg
                                        border
                                        border-white/10
                                        bg-black/40
                                        px-3
                                        py-2.5
                                        font-jetbrains
                                        text-xs
                                        text-white
                                        outline-none
                                        placeholder:text-white/20
                                        transition
                                        focus:border-green-neon/60
                                    "
                                />

                            </div>


                            {/* EMAIL */}

                            <div className="flex flex-col gap-2">

                                <label
                                    htmlFor="email"
                                    className="font-jetbrains text-[10px] text-gray-text"
                                >
                                    EMAIL
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    className="
                                        rounded-lg
                                        border
                                        border-white/10
                                        bg-black/40
                                        px-3
                                        py-2.5
                                        font-jetbrains
                                        text-xs
                                        text-white
                                        outline-none
                                        placeholder:text-white/20
                                        transition
                                        focus:border-green-neon/60
                                    "
                                />

                            </div>

                        </div>


                        {/* MESSAGE */}

                        <div className="mt-4 flex min-h-0 flex-1 flex-col gap-2">

                            <label
                                htmlFor="message"
                                className="font-jetbrains text-[10px] text-gray-text"
                            >
                                MESSAGE
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                placeholder="Tell me about your project..."
                                className="
                                    min-h-[100px]
                                    flex-1
                                    resize-none
                                    rounded-lg
                                    border
                                    border-white/10
                                    bg-black/40
                                    px-3
                                    py-3
                                    font-jetbrains
                                    text-xs
                                    leading-5
                                    text-white
                                    outline-none
                                    placeholder:text-white/20
                                    transition
                                    focus:border-green-neon/60
                                "
                            />

                        </div>


                        {/* BUTTON */}

                        <button
                            type="submit"
                            className="
                                mt-4
                                flex
                                w-fit
                                items-center
                                gap-3
                                rounded-lg
                                bg-green-neon
                                px-5
                                py-2.5
                                font-jetbrains
                                text-xs
                                font-bold
                                text-black
                                transition-all
                                hover:gap-5
                                hover:brightness-110
                            "
                        >
                            SEND MESSAGE

                            <IoArrowForwardOutline />

                        </button>

                    </form>

                </div>


                {/* RIGHT PANEL */}

                <div className="flex flex-col gap-4">

                    {/* STATUS */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-green-neon/20
                            bg-green-neon/[0.03]
                            p-5
                        "
                    >

                        <div className="mb-5 flex items-center justify-between">

                            <span className="font-jetbrains text-xs text-gray-text">
                                SYSTEM STATUS
                            </span>

                            <span className="flex items-center gap-2 font-jetbrains text-[10px] text-green-neon">

                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-neon" />

                                ONLINE

                            </span>

                        </div>

                        <h3 className="font-jetbrains text-lg font-bold text-white">
                            DISPONIBLE
                            <br />
                            <span className="text-green-neon">
                                PARA NUEVAS OPORTUNIDADES.
                            </span>
                        </h3>

                        <p className="mt-3 font-jetbrains text-[10px] leading-5 text-gray-text">
                            Actualmente estamos abiertos a proyectos interesantes,
                            colaboraciones y oportunidades de desarrollo
                        </p>

                    </div>


                    {/* CONTACT INFO */}

                    <div
                        className="
                            flex-1
                            rounded-xl
                            border
                            border-white/10
                            bg-white/[0.02]
                            p-5
                        "
                    >

                        <span className="font-jetbrains text-[10px] tracking-widest text-gray-text">
                            CONNECT
                        </span>


                        <div className="mt-5 flex flex-col gap-4">

                            {/* EMAIL */}

                            <a
                                href="mailto:jaimechico14@gmail.com"
                                className="
                                    group
                                    flex
                                    items-center
                                    gap-3
                                    font-jetbrains
                                    text-xs
                                    text-gray-text
                                    transition-colors
                                    hover:text-green-neon
                                "
                            >

                                <IoMailOutline className="text-base" />

                                <span>
                                    jaimechico14@gmail.com
                                </span>

                            </a>


                            {/* GITHUB */}

                            <a
                                href="https://github.com/jaimechico07"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    group
                                    flex
                                    items-center
                                    gap-3
                                    font-jetbrains
                                    text-xs
                                    text-gray-text
                                    transition-colors
                                    hover:text-green-neon
                                "
                            >

                                <IoLogoGithub className="text-base" />

                                <span>
                                    https://github.com/jaimechico07
                                </span>

                            </a>


                            {/* LINKEDIN */}

                            <a
                                href="https://www.linkedin.com/in/jaimedevs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    group
                                    flex
                                    items-center
                                    gap-3
                                    font-jetbrains
                                    text-xs
                                    text-gray-text
                                    transition-colors
                                    hover:text-green-neon
                                "
                            >

                                <IoLogoLinkedin className="text-base" />

                                <span>
                                    linkedin.com/in/jaimedevs
                                </span>

                            </a>

                            {/* WHATSAPP */}
                            <div
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    font-jetbrains
                                    text-xs
                                    text-gray-text
                                "
                            >
                                <a href="https://wa.me/51970730986" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                                    <IoLogoWhatsapp className="text-base text-green-neon" />
                                    <span >
                                        +51970730986
                                    </span>
                                </a>

                            </div>

                            {/* LOCATION */}

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    font-jetbrains
                                    text-xs
                                    text-gray-text
                                "
                            >

                                <IoLocationOutline className="text-base text-green-neon" />

                                <span>
                                    Lima, Peru
                                </span>

                            </div>


                        </div>


                        {/* TERMINAL */}

                        <div
                            className="
                                mt-8
                                border-t
                                border-white/10
                                pt-5
                            "
                        >

                            <div className="flex items-center gap-2 font-jetbrains text-[10px]">

                                <span className="text-green-neon">
                                    $
                                </span>

                                <span className="text-gray-text">
                                    ping developer
                                </span>

                            </div>

                            <div className="mt-2 font-jetbrains text-[10px] text-green-neon">

                                → connection established

                            </div>

                            <div className="mt-1 font-jetbrains text-[10px] text-gray-text">

                                → response: 200 OK

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Contact;