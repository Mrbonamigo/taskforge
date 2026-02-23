import Link from "next/link";

export default function ProjectsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Projects</h1>
                <Link
                    href="/projects/new"
                    className="px-4 py-2 bg-violet-600 rounded-lg text-sm hover:bg-violet-500 transition"
                >
                    New Project
                </Link>
            </div>

            <div className="text-center py-16 text-zinc-500">
                <p className="text-4xl mb-4">📁</p>
                <p className="text-lg">No projects yet</p>
                <p className="text-sm mt-1">Create your first project to get started</p>
            </div>
        </div>
    );
}