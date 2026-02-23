"use client"

import { useActivityFeed } from "@/hooks/useActivityFeed"

const LABELS: Record<string, { icon: string; verb: string }> = {
    task_created: { icon: "✨", verb: "created" },
    task_updated: { icon: "✍️", verb: "updated" },
    task_deleted: { icon: "🗑️", verb: "deleted" },
    member_joined: { icon: "👋", verb: "joined" },
    member_left: { icon: "👤", verb: "left" },
}

export function ActivityFeed({ projectId }: { projectId: string }) {
    const { events, isConnected } = useActivityFeed(projectId)
    return (
        <div className="rounded-lg border border-zinc-800 bg-zinc-950">
            <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
                <span className={`h-2 w-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
                <h3 className="text-sm font-semibold text-zinc-300">Activity Feed</h3>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {events.map((ev, i) => {
                    const l = LABELS[ev.type]
                    return (
                        <div key={i} className="flex gap-3 rounded-md px-3 py-2 text-sm text-zinc-400">
                            <span>{l?.icon}</span>
                            <span><strong>{ev.actor.email}</strong> {l?.verb} {String(ev.payload.title || "")}</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}