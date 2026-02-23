'use client'

import { useContext } from 'react'
import { SocketContext } from '@/providers/SocketProvider'
import type { SocketContextValue } from '@/providers/SocketProvider'

export function useSocketContext(): SocketContextValue {
    const context = useContext(SocketContext)

    if (!context) {
        throw new Error('useSocketContext must be used within a SocketProvider')
    }

    return context
}