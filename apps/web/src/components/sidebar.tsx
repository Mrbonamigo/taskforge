"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

const NAV = [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "Projects", href: "/projects", icon: "📁" },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    return (
        <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen">
            <div className="p-5 border-b border-zinc-800">
                <h1 className="text-lg font-bold tracking-tight">
                    <span className="text-violet-400">Task</span>Forge
                </h1>
            </div>

            <nav className="flex-1 p-3 space-y-1">
                {NAV.map((item) => {
                    const active = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition",
                                active && "bg-violet-500/10 text-violet-400",
                                !active && "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                            )}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-sm font-bold">
                        {user?.name?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{user?.name || "User"}</p>
                        <p className="text-xs text-zinc-500 truncate">{user?.email || ""}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}