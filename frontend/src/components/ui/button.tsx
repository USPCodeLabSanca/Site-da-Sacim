import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {

    //yellow; hover blue
    primary:
        "rounded-sm bg-sacim-yellow text-sacim-blue-dark hover:bg-sacim-blue-dark hover:text-sacim-yellow active:bg-sacim-blue-dark active:text-sacim-yellow",

    //blue, hover yellow 
    secondary:
        "rounded-md bg-sacim-blue-dark text-sacim-yellow hover:bg-sacim-yellow hover:text-sacim-blue-dark active:bg-sacim-yellow active:text-sacim-blue-dark",
};

function Button({
    children,
    className = "",
    type = "button",
    variant = "secondary",
    ...props
}: ButtonProps) {
    return (
        <button
            className={`inline-flex items-center justify-center px-6 py-3 font-display transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
            type={type}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
