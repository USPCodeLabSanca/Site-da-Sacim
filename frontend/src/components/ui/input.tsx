import type { ComponentPropsWithoutRef, ReactNode } from "react";

type InputVariant = "primary" | "secondary" | "rounded";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  variant?: InputVariant;
  icon?: ReactNode;
};

const variantClasses: Record<InputVariant, string> = {
  primary:
    "border border-transparent bg-white text-sacim-blue-dark placeholder:text-sacim-gray-dark/60 focus:border-sacim-blue",
  secondary:
    "border border-sacim-gray/40 bg-sacim-gray/10 text-sacim-blue-dark placeholder:text-sacim-gray-dark/60 focus:border-sacim-blue",
  rounded:
    "rounded-xl border border-transparent bg-sacim-gray-dark/15 text-sacim-blue-dark placeholder:text-sacim-gray-dark/70 focus:border-sacim-blue",
};

function Input({
  className = "",
  type = "text",
  variant = "primary",
  icon,
  ...props
}: InputProps) {
  const input = (
    <input
      className={`min-h-11 w-full px-4 py-2 font-sans text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sacim-blue/30 disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${icon ? "pl-11" : ""} ${className}`}
      type={type}
      {...props}
    />
  );

  if (icon) {
    return (
      <span className="relative block">
        <span
          className="pointer-events-none absolute left-4 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-sacim-blue-dark/65"
          aria-hidden="true"
        >
          {icon}
        </span>
        {input}
      </span>
    );
  }

  return (
    input
  );
}

export default Input;
