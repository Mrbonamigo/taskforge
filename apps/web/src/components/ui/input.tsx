import { InputHTMLAttributes, forwardRef } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
};

export const Input = forwardRef<HTMLInputElement, Props>(
    ({ label, error, className = "", ...props }, ref) => (
        <div>
            {label && (
                <label className="block text-sm text-zinc-400 mb-1.5">{label}</label>
            )}
            <input
                ref={ref}
                className={
                    "w-full px-3 py-2.5 bg-zinc-900 rounded-lg text-sm text-white "
                    + "placeholder-zinc-600 transition focus:outline-none "
                    + (error
                        ? "border border-red-500/50 focus:border-red-500"
                        : "border border-zinc-800 focus:border-violet-500")
                    + " " + className
                }
                {...props}
            />
            {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
        </div>
    )
);
Input.displayName = "Input";