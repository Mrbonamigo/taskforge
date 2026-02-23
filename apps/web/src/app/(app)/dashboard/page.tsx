import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <p className="text-zinc-400 mt-1">Welcome back</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { label: "Projects", value: "—", color: "violet" },
                    { label: "Tasks", value: "—", color: "blue" },
                    { label: "Completed", value: "—", color: "emerald" },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl"
                    >
                        <p className="text-sm text-zinc-400">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Your Projects</h2>
                    <Link
                        href="/projects/new"
                        className="px-4 py-2 bg-violet-600 rounded-lg text-sm hover:bg-violet-500 transition"
                    >
                        New Project
                    </Link>
                </div>

                <div className="text-center py-16 text-zinc-500">
                    <p className="text-lg">No projects yet</p>
                    <p className="text-sm mt-1">Create your first project to get started</p>
                </div>
            </div>
        </div>
    );
}