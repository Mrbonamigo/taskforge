import type { ReactNode } from "react";
import "./globals.css";
import { QueryProvider } from "@/providers/QueyProvider";
import { SocketProvider } from "@/providers/SocketProvider";

export const metadata = {
  title: "TaskForge",
  description: "Project management for modern teams",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <SocketProvider>{children}</SocketProvider>
        </QueryProvider>
      </body>
    </html>
  );
}