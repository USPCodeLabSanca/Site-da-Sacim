import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        "rounded-none bg-sacim-yellow text-sacim-blue-dark hover:-translate-y-0.5 hover:bg-sacim-yellow/90 hover:shadow-lg active:translate-y-0 active:scale-[0.98]",
    secondary:
        "rounded-2xl border-4 border-sacim-blue-dark bg-sacim-blue-dark text-white hover:scale-105 hover:border-sacim-yellow hover:shadow-lg active:scale-100",
};

function Button({
    children,
    className = "",
    type = "button",
    variant = "primary",
    ...props
}: ButtonProps) {
    return (
        <button
            className={`inline-flex items-center justify-center px-6 py-3 font-sans font-extrabold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${variantClasses[variant]} ${className}`}
            type={type}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;