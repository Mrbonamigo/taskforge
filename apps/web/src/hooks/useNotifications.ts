"use client"

import { useEffect, useState, useCallback } from "react"
import { useSocketContext } from "@/hooks/useSocketContext"

interface Notification {
    id: string
    type: string
    message: string
    createdAt: string
}

export function useNotifications() {
    const { socket, isConnected } = useSocketContext()
    const [toasts, setToasts] = useState<Notification[]>([])
    const [unreadCount, setUnreadCount] = useState(0)


    useEffect(() => {
        if (!socket || !isConnected) return

        const handleNotification = (data: Notification) => {
            setToasts(prev => [data, ...prev].slice(0, 5))
            setUnreadCount(prev => prev + 1)
        }

        socket.on("notification:new", handleNotification)
        return () => { socket.off("notification:new", handleNotification) }
    }, [socket, isConnected])

    const dismissToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const resetUnread = useCallback(() => setUnreadCount(0), [])

    return { toasts, unreadCount, dismissToast, resetUnread }
}