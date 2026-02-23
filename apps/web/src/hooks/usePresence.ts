"use client"

import { useEffect, useState } from "react"
import { useSocketContext } from "@/hooks/useSocketContext"

export function usePresence(projectId: string | null) {
    const { socket, isConnected } = useSocketContext()
    const [members, setMembers] = useState<{ userId: string; email: string }[]>([])

    useEffect(() => {
        if (!socket || !isConnected || !projectId) return

        const handlePresenceUpdate = (data: { userId: string; email: string }[]) => {
            setMembers(data)
        }

        socket.emit("project:join", projectId)
        socket.on("presence:update", handlePresenceUpdate)

        return () => {
            socket.emit("project:leave", projectId)
            socket.off("presence:update", handlePresenceUpdate)
            setMembers([])
        }
    }, [socket, isConnected, projectId])

    return { members }
}