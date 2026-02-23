type Props = { params: Promise<{ id: string }> };

export default async function BoardPage({ params }: Props) {
    const { id } = await params;

    return (
        <div>
            <h1 className="text-xl font-bold mb-6">Project Board</h1>
            <p className="text-zinc-400 mb-4">Project ID: {id}</p>

            <div className="flex gap-4 overflow-x-auto pb-4">
                {["Backlog", "To Do", "In Progress", "Done"].map((col) => (
                    <div
                        key={col}
                        className="flex-shrink-0 w-72 bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50"
                    >
                        <div className="flex items-center justify-between mb-3 px-1">
                            <h3 className="text-sm font-semibold text-zinc-300">{col}</h3>
                            <span className="text-xs text-zinc-600 bg-zinc-800 px-2 py-0.5 rounded">
                0
              </span>
                        </div>
                        <div className="min-h-[200px] flex items-center justify-center">
                            <p className="text-xs text-zinc-600">No tasks</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}