'use client'

import { useSocketContext } from '@/hooks/useSocketContext'

/**
 * Dev-only component to show socket connection status.
 * Add to your dashboard layout during development.
 */
export function SocketStatus() {
    const { isConnected, transport } = useSocketContext()

    if (process.env.NODE_ENV === 'production') return null

    return (
        <div className="fixed bottom-4 right-4 flex items-center gap-2
      rounded-lg bg-zinc-900 px-3 py-2 text-xs font-mono
      border border-zinc-800 shadow-lg z-50">
      <span
          className={`h-2 w-2 rounded-full ${
              isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
          }`}
      />
            <span className="text-zinc-400">
        {isConnected ? `Socket: ${transport}` : 'Socket: disconnected'}
      </span>
        </div>
    )
}