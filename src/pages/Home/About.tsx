
import { Terminal } from "../../components/Terminal";
import type { Section } from "../../types/section";

type AboutProps = {
    onSectionChange: (section: Section) => void;
};

const About = ({ onSectionChange }: AboutProps) => {
    return (
        <section className="px-10 py-8 w-full ">
            <div className="flex justify-center mx-auto h-full max-w-7xl items-center gap-16">

                {/* LEFT */}
                <div className="flex flex-col">
                    <div className="mb-2 flex items-center gap-3">
                        <span className="font-jetbrains text-xs text-green-neon">
                            01 /
                        </span>

                        <span className="h-px w-8 bg-green-neon" />

                        <span className="font-jetbrains text-xs tracking-widest text-gray-text">
                            ACERCA DE MÍ
                        </span>
                    </div>
                    <div className="font-jetbrains text-sm tracking-[0.2em] text-green-neon">
                        <span className="h-px w-7 bg-priSmary" />
                        <span>FULL-STACK JUNIOR · LIMA, PERU</span>
                    </div>

                    <div className="font-display text-[clamp(5rem,9vw,9rem)] font-black leading-[0.8] tracking-[-0.04em]">
                        <h1 className=" text-white">
                            JAIME
                        </h1>

                        <span className=" text-green-neon">
                            CHICO L.
                        </span>
                    </div>

                    <p className="mt-8 max-w-lg border-l-2 border-white/10 pl-4 font-jetbrains text-sm leading-6 text-gray-400">
                        Desarrollo sistemas rápidos, interfaces intuitivas,
                        <br />
                        y software capaz de soportar grandes volúmenes de trabajo.
                    </p>

                    <div className="mt-8 flex gap-5">

                        <button
                            onClick={() => onSectionChange("projects")}
                            className="group flex items-center gap-3 rounded-md bg-primary px-7 py-3 font-jetbrains text-sm font-bold text-green-neon transition-all duration-300 hover:shadow-[0_0_25px_rgba(157,220,14,0.35)]"
                        >
                            VER TRABAJO
                            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </button>

                        <button
                            onClick={() => onSectionChange("contact")}
                            className="rounded-md border border-white/20 px-7 py-3 font-jetbrains text-sm text-gray-300 transition-all duration-300 hover:border-green-neon hover:text-green-neon"
                        >
                            CONTACTARME
                        </button>

                    </div>
                </div>

                {/* RIGHT */}
                <div className="w-1/2">
                    <Terminal />
                </div>

            </div>
        </section>
    )
}

export default About
