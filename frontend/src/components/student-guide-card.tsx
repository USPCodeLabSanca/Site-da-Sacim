import type React from "react";

interface CardProps {
    title: string, 
    description: string,
    linkTo: string, 

    icon: React.ReactNode
}

const StudentGuideCard = ({title, description, linkTo, icon}: CardProps) => {

    return (
        <a href={linkTo} className="block group" target="_blank">
            <div className="flex flex-col items-center w-[380px] h-[120px] px-3 py-2 gap-2 bg-sacim-blue-dark rounded-[8px] border-4 border-transparent transition-all duration-300 ease-out hover:border-sacim-yellow hover:-translate-y-1 hover:shadow-xl">
           
                {/* icon and texts */}
                <div className="flex flex-row gap-8 w-full items-center justify-center h-full">
                    <div className="shrink-0 h-full text-sacim-yellow font-semibold flex flex-col items-center justify-center">
                        {icon}
                    </div>

                    <div className="flex flex-col gap-2 text-sacim-white font-display items-start w-[250px]">
                        <span className="text-[1.25rem]">
                            {title.toUpperCase()}
                        </span>

                        <span className="text-[0.8rem] ">
                            {description}
                        </span>
                    </div>
                </div>

                {/* Trocado de <a> para <span> para evitar link dentro de link */}
                <span className="self-end pr-2 text-sacim-yellow font-sans font-bold">
                    Acessar
                </span>
            </div>
        </a>
    )
}   

export default StudentGuideCard;