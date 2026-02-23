"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import type {
    ServerToClientEvents,
    ClientToServerEvents,
} from "@/types/socket-events";

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

interface UseSocketOptions {
    enabled?: boolean;
}

interface UseSocketReturn {
    socket: TypedSocket | null;
    isConnected: boolean;
    transport: string | null;
}

const SOCKET_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function useSocket({
                              enabled = true,
                          }: UseSocketOptions = {}): UseSocketReturn {
    const socketRef = useRef<TypedSocket | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [transport, setTransport] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const socket: TypedSocket = io(SOCKET_URL, {
            // Send cookies automatically (includes httpOnly accessToken)
            withCredentials: true,
            transports: ["websocket", "polling"],
            reconnection: true,
            reconnectionAttempts: 10,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 10000,
        });

        socket.on("connect", () => {
            setIsConnected(true);
            setTransport(socket.io.engine.transport.name);
            console.log(`[Socket] Connected: ${socket.id}`);
        });

        socket.on("disconnect", (reason) => {
            setIsConnected(false);
            setTransport(null);
            console.log(`[Socket] Disconnected: ${reason}`);
        });

        socket.on("connect_error", (err) => {
            console.error(`[Socket] Connection error: ${err.message}`);
        });

        socketRef.current = socket;

        // Cleanup on unmount
        return () => {
            socket.disconnect();
            socketRef.current = null;
            setIsConnected(false);
        };
    }, [enabled]);

    return {
        socket: socketRef.current,
        isConnected,
        transport,
    };
}
