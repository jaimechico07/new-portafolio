import { IoEllipse } from "react-icons/io5";

const Footer = () => {
    return (
        <div className="flex justify-between gap-5 p-5 border-t border-gray-dark text-sm">
            <div className="flex items-center gap-2 ">
                <IoEllipse className="text-green-neon text-xs" />
                <span className="font-jetbrains text-gray-text ">STATUS:</span>
                <span className="font-jetbrains text-green-neon">DISPONIBLE PARA TRABAJO</span>
            </div>
            <div className="flex items-center gap-2 ">
                <span className="font-jetbrains text-gray-text">HORA LOCAL</span>
                <span className="font-jetbrains text-green-neon">{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-2 ">
                <span className="font-jetbrains text-gray-text">© 2026 JCL. Todos los derechos reservados.</span>
                <IoEllipse className="text-green-neon text-xs" />
            </div>
        </div >
    )
}

export default Footer