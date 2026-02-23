"use client"

import { usePresence } from "@/hooks/usePresence"

const COLORS = ["bg-blue-600","bg-emerald-600","bg-purple-600","bg-amber-600","bg-rose-600"]

export function PresenceAvatars({ projectId }: { projectId: string }) {
    const { members } = usePresence(projectId)
    return (
        <div className="flex items-center -space-x-2">
            {members.map((m, i) => (
                <div key={m.userId} title={m.email}
                     className={`w-8 h-8 rounded-full flex items-center justify-center
            text-xs font-bold text-white border-2 border-zinc-950 ${COLORS[i%COLORS.length]}`}>
                    {m.email[0].toUpperCase()}
                </div>
            ))}
            {members.length > 0 && <span className="text-xs text-zinc-500 ml-3">{members.length} online</span>}
        </div>
    )
}