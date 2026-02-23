import { FastifyPluginAsync } from "fastify";
import {
    createProjectSchema,
    updateProjectSchema,
    projectParamsSchema,
} from "./project.schema";
import * as projectService from "./project.service";

const projectRoutes: FastifyPluginAsync = async (app) => {
    app.addHook("onRequest", app.authenticate);

    // GET /api/v1/projects/:id
    app.get("/:id", async (request) => {
        const { id } = projectParamsSchema.parse(request.params);
        const project = await projectService.getProject(id);
        return { success: true, data: project };
    });

    // POST /api/v1/projects
    app.post("/", async (request, reply) => {
        const body = createProjectSchema.parse(request.body);
        const project = await projectService.createProject(body, request.user.userId);
        return reply.code(201).send({ success: true, data: project });
    });

    // PATCH /api/v1/projects/:id
    app.patch("/:id", async (request) => {
        const { id } = projectParamsSchema.parse(request.params);
        const body = updateProjectSchema.parse(request.body);
        const project = await projectService.updateProject(id, body, request.user.userId);
        return { success: true, data: project };
    });

    // DELETE /api/v1/projects/:id
    app.delete("/:id", async (request) => {
        const { id } = projectParamsSchema.parse(request.params);
        await projectService.deleteProject(id, request.user.userId);
        return { success: true, data: null };
    });
};

export default projectRoutes;