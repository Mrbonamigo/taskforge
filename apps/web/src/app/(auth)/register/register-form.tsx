"use client";

import { useActionState } from "react";
import { registerAction } from "../actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function RegisterForm() {
    const [state, formAction, isPending] = useActionState(registerAction, {
        error: undefined,
    });

    return (
        <form action={formAction} className="space-y-4">
            {state.error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                    {state.error}
                </div>
            )}

            <Input name="name" label="Name" placeholder="Your name" required />
            <Input name="email" type="email" label="Email" placeholder="you@example.com" required />
            <Input name="password" type="password" label="Password" placeholder="At least 8 characters" required />

            <Button type="submit" disabled={isPending} className="w-full py-3">
                {isPending ? "Creating account..." : "Create account"}
            </Button>
        </form>
    );
}