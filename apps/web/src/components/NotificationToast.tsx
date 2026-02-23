"use client"

import { useEffect } from "react"
import { useNotifications } from "@/hooks/useNotifications"

const ICON_MAP: Record<string, string> = {
    TASK_ASSIGNED: "👤",
    TASK_UPDATED: "✏️",
    TASK_COMMENT: "💬",
    DEADLINE_WARNING: "⏰",
}

export function NotificationToast() {
    const { toasts, dismissToast } = useNotifications()

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast}
                           onDismiss={() => dismissToast(toast.id)} />
            ))}
        </div>
    )
}

function ToastItem({ toast, onDismiss }: {
    toast: { id: string; type: string; message: string }
    onDismiss: () => void
}) {
    // Auto-dismiss after 5 seconds
    useEffect(() => {
        const timer = setTimeout(onDismiss, 5000)
        return () => clearTimeout(timer)
    }, [onDismiss])

    return (
        <div className="flex items-start gap-3 rounded-lg border
      border-zinc-800 bg-zinc-900 p-3 shadow-xl min-w-[300px]
      animate-in slide-in-from-right-5">
            <span className="text-lg">{ICON_MAP[toast.type] || "🔔"}</span>
            <p className="text-sm text-zinc-300 flex-1">{toast.message}</p>
            <button onClick={onDismiss}
                    className="text-zinc-500 hover:text-zinc-300 text-xs">✕</button>
        </div>
    )
}