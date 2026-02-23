import { z } from "zod";

export const createProjectSchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    description: z.string().max(500).nullable().optional(),
    visibility: z.enum(["PUBLIC", "PRIVATE"]).default("PRIVATE"),
    teamId: z.string(),
});

export const updateProjectSchema = z.object({
    name: z.string().min(1).max(100).optional(),
    description: z.string().max(500).nullable().optional(),
    visibility: z.enum(["PUBLIC", "PRIVATE"]).optional(),
});

export const projectParamsSchema = z.object({
    id: z.string(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;