"use client";

import { createContext, useMemo } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useAuth } from "@/hooks/use-auth";
import type { Socket } from "socket.io-client";
import type {
    ServerToClientEvents,
    ClientToServerEvents,
} from "@/types/socket-events";

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export interface SocketContextValue {
    socket: TypedSocket | null;
    isConnected: boolean;
    transport: string | null;
}

export const SocketContext = createContext<SocketContextValue>({
    socket: null,
    isConnected: false,
    transport: null,
});

export function SocketProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();

    // Only connect when user is logged in
    const { socket, isConnected, transport } = useSocket({
        enabled: !!user,
    });

    const value = useMemo(
        () => ({ socket, isConnected, transport }),
        [socket, isConnected, transport]
    );

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
}
