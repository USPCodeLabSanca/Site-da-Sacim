import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        "bg-sacim-blue-dark text-white hover:bg-sacim-blue-dark/90 hover:text-sacim-yellow active:scale-[0.98]",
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
            className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-sans font-extrabold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${variantClasses[variant]} ${className}`}
            type={type}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;