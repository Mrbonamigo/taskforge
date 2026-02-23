"use client"

import { useEffect, useState } from "react"

interface ActivityEvent {
    type: string
    actor: { email: string }
    payload: Record<string, unknown>
    timestamp: string
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

export function useActivityFeed(projectId: string | null) {
    const [events, setEvents] = useState<ActivityEvent[]>([])
    const [isConnected, setIsConnected] = useState(false)

    useEffect(() => {
        if (!projectId) return
        const es = new EventSource(
            `${API}/api/v1/projects/${projectId}/activity/stream`,
            { withCredentials: true }
        )
        withCredentials: true

            es.onopen = () => setIsConnected(true)
        es.onerror = () => setIsConnected(false)

            const types = ["task_created","task_updated","task_deleted","member_joined","member_left"]
        types.forEach(t => {
            es.addEventListener(t, (e) => {
                setEvents(prev => [JSON.parse(e.data), ...prev].slice(0, 50))
            })
        })
        return () => { es.close(); setIsConnected(false) }
    }, [projectId])

    return { events, isConnected }
}