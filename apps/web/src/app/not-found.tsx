import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-6xl font-bold text-zinc-600">404</h1>
            <p className="text-zinc-400 mt-4">Page not found</p>
            <Link
                href="/dashboard"
                className="mt-6 text-violet-400 hover:underline text-sm"
            >
                Back to Dashboard
            </Link>
        </div>
    );
}