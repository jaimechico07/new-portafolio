import { IoEllipse, IoLogoUsd } from "react-icons/io5";
import { IoChevronForwardOutline } from "react-icons/io5";

export const Terminal = () => {

    return (
        <div className="overflow-hidden rounded-xl border border-white/20 bg-black/60 shadow-2xl backdrop-blur-sm">

            {/* Terminal Header */}
            <div className="flex h-12 items-center justify-between border-b border-white/15 px-5">

                <div className="flex gap-2">
                    <IoEllipse className="text-red-500" />
                    <IoEllipse className="text-yellow-500" />
                    <IoEllipse className="text-green-500" />
                </div>

                <span className="font-jetbrains text-xs text-gray-500">
                    ~/portfolio
                </span>

            </div>

            <div className="flex flex-col gap-3 first:mt-0 p-5">
                <div>
                    <div className="flex items-center gap-2 ">
                        <IoLogoUsd className="text-green-neon" />
                        <span className="text-green-neon font-jetbrains">Whoami</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <IoChevronForwardOutline className="text-green-neon text-sm" />
                        <span className="text-gray-text font-jetbrains text-sm">
                            jaime C. L.
                        </span>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <IoLogoUsd className="text-green-neon " />
                        <span className="text-green-neon font-jetbrains">cat status.txt</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <IoChevronForwardOutline className="text-green-neon text-sm" />
                            <span className="text-gray-text font-jetbrains text-sm">
                                Pasionado por la tecnología y el desarrollo de software
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <IoChevronForwardOutline className="text-green-neon text-sm" />
                            <span className="text-gray-text font-jetbrains text-sm">
                                Enfocado en rendimiento y escalabilidad
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <IoChevronForwardOutline className="text-green-neon text-sm" />
                            <span className="text-gray-text font-jetbrains text-sm">
                                Siempre aprendiendo algo nuevo
                            </span>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <IoLogoUsd className="text-green-neon " />
                        <span className="text-green-neon font-jetbrains">teach_stack --list</span>
                    </div>
                    <div className="flex gap-12">
                        <div>
                            <span className="text-green-neon font-jetbrains">FRONTEND</span>
                            <div className="flex items-center gap-2">
                                <IoChevronForwardOutline className="text-green-neon text-sm" />
                                <span className="text-gray-text font-jetbrains text-sm">
                                    React
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IoChevronForwardOutline className="text-green-neon text-sm" />
                                <span className="text-gray-text font-jetbrains text-sm">
                                    Angular
                                </span>
                            </div>
                        </div>
                        <div>
                            <span className="text-green-neon font-jetbrains">BACKEND</span>
                            <div className="flex items-center gap-2">
                                <IoChevronForwardOutline className="text-green-neon text-sm" />
                                <span className="text-gray-text font-jetbrains text-sm">
                                    Node.js
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IoChevronForwardOutline className="text-green-neon text-sm" />
                                <span className="text-gray-text font-jetbrains text-sm">
                                    Express.js
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IoChevronForwardOutline className="text-green-neon text-sm" />
                                <span className="text-gray-text font-jetbrains text-sm">
                                    MySQL
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <IoLogoUsd className="text-green-neon " />
                        <span className="text-green-neon font-jetbrains">system_status</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <IoChevronForwardOutline className="text-green-neon text-sm" />
                        <span className="text-gray-text font-jetbrains text-sm">
                            Status: <span className="text-green-neon">DISPONIBLE </span> para nuevas oportunidades
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <IoChevronForwardOutline className="text-green-neon text-sm" />
                        <span className="text-gray-text font-jetbrains text-sm">
                            Location: <span className="text-green-neon">Lima, Peru </span>
                        </span>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <IoLogoUsd className="text-green-neon " />
                        <span className="h-5 w-2.5 animate-pulse bg-green-neon"></span>
                    </div>
                </div>

            </div>
        </div>
    );
};
