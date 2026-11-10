import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
    primary:
          "rounded-sm",
    secondary:
          "rounded-md",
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
            className={`inline-flex items-center justify-center rounded-sm bg-sacim-blue-dark px-6 py-3 font-display text-sacim-yellow transition-colors duration-200 hover:bg-sacim-yellow hover:text-sacim-blue-dark active:bg-sacim-yellow active:text-sacim-blue-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
            type={type}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;