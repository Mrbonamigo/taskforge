import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
    primary: "bg-violet-600 text-white hover:bg-violet-500",
    secondary: "bg-zinc-800 text-zinc-200 hover:bg-zinc-700 border border-zinc-700",
    ghost: "text-zinc-400 hover:text-white hover:bg-zinc-800",
    danger: "bg-red-600 text-white hover:bg-red-500",
};

const SIZES: Record<Size, string> = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    children: ReactNode;
};

export function Button({
                           variant = "primary",
                           size = "md",
                           className = "",
                           children,
                           ...props
                       }: Props) {
    return (
        <button
            className={
                "inline-flex items-center justify-center font-medium rounded-lg "
                + "transition disabled:opacity-50 disabled:cursor-not-allowed "
                + VARIANTS[variant] + " " + SIZES[size] + " " + className
            }
            {...props}
        >
            {children}
        </button>
    );
}