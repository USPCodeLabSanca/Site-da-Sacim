import logo from "../../public/favicon_white.png";

interface Props {
    children: string;
}

const TitleCard = ({ children }: Props) => {
    return (
        <div className="inline-flex min-w-[200px] items-center justify-between gap-6 bg-sacim-blue-dark px-4 py-2 text-white shadow-[-8px_8px_0px_0px_#FFD700]">
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                {children}
            </h2>
            <img
                src={logo}
                alt="Logo"
                className="h-8 w-8 object-contain"
            />
        </div>
    );
};

export default TitleCard;