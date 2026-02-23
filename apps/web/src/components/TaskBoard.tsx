"use client"

import { useTasks, useCreateTask } from "@/hooks/useTasks"

export function TaskBoard({ projectId }: { projectId: string }) {
    const { data: tasks, isLoading, error } = useTasks(projectId)
    const createTask = useCreateTask(projectId)

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>

    return (
        <div>
            <button
                onClick={() => createTask.mutate({ title: "New task" })}
                disabled={createTask.isPending}
            >
                {createTask.isPending ? "Creating..." : "Add Task"}
            </button>

            {tasks?.map((task) => (
                <div key={task.id}>{task.title} — {task.status}</div>
            ))}
        </div>
    )
}