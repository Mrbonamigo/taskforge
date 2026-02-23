import { create } from "zustand"

interface UIState {
    // Sidebar
    sidebarOpen: boolean
    toggleSidebar: () => void
    setSidebarOpen: (open: boolean) => void

    // Active project
    activeProjectId: string | null
    setActiveProject: (id: string | null) => void

    // Board filters
    statusFilter: string | null
    assigneeFilter: string | null
    setFilter: (key: "status" | "assignee", value: string | null) => void
    clearFilters: () => void
}

    export const useUIStore = create<UIState>((set) => ({
    // Sidebar
    sidebarOpen: true,
    toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),

    // Active project
    activeProjectId: null,
    setActiveProject: (id) => set({ activeProjectId: id }),

    // Board filters
    statusFilter: null,
    assigneeFilter: null,
    setFilter: (key, value) =>
    set(key === "status"
        ? { statusFilter: value }
        : { assigneeFilter: value }),
    clearFilters: () =>
    set({ statusFilter: null, assigneeFilter: null }),
}))