"use client"

import { useState } from "react"
import { useNotifications } from "@/hooks/useNotifications"

export function NotificationBell() {
    const { unreadCount, resetUnread } = useNotifications()
    const [open, setOpen] = useState(false)

    const handleToggle = () => {
        setOpen(!open)
        if (!open) resetUnread()
    }

    return (
        <div className="relative">
            <button onClick={handleToggle}
                    className="relative p-2 rounded-lg hover:bg-zinc-800
          text-zinc-400 hover:text-zinc-200 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px]
            h-[18px] flex items-center justify-center rounded-full
            bg-orange-500 text-[10px] font-bold text-black px-1">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
                )}
            </button>
        </div>
    )
}