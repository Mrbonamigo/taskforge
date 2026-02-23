import type { ReactNode } from "react";
import { AuthProvider } from "@/hooks/use-auth";
import { SocketProvider } from "@/providers/SocketProvider";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export default function AppLayout({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
            <SocketProvider>
                <div className="flex h-screen bg-zinc-950">
                    <div className="hidden lg:flex">
                        <Sidebar />
                    </div>
                    <div className="flex-1 flex flex-col min-w-0">
                        <Topbar />
                        <main className="flex-1 overflow-auto p-4 md:p-6">
                            {children}
                        </main>
                    </div>
                </div>
            </SocketProvider>
        </AuthProvider>
    );
}