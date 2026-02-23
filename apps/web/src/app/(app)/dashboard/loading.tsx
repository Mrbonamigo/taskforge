export default function DashboardLoading() {
    return (
        <div className="space-y-8">
            <div>
                <div className="h-8 w-48 bg-zinc-800 rounded animate-pulse" />
                <div className="h-4 w-32 bg-zinc-800 rounded animate-pulse mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-24 bg-zinc-800 rounded-xl animate-pulse" />
                ))}
            </div>
            <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-zinc-800 rounded-xl animate-pulse" />
                ))}
            </div>
        </div>
    );
}