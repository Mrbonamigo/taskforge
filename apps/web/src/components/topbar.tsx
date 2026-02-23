"use client";

import { useAuth } from "@/hooks/use-auth";
import { logoutAction } from "@/app/(auth)/actions";

export function Topbar() {
    const { user } = useAuth();

    return (
        <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-6">
            <div />
            <div className="flex items-center gap-4">
                <span className="text-sm text-zinc-300">{user?.name}</span>
                <form action={logoutAction}>
                    <button
                        type="submit"
                        className="text-sm text-zinc-500 hover:text-zinc-300 transition"
                    >
                        Sign out
                    </button>
                </form>
            </div>
        </header>
    );
}