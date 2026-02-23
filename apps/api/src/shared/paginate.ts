import { z } from "zod";

export const paginationSchema = z.object({
    page: z.coerce.number().min(1).default(1),
    perPage: z.coerce.number().min(1).max(100).default(20),
    sort: z.string().default("createdAt"),
    order: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationQuery = z.infer<typeof paginationSchema>;

interface PaginatedResult<T> {
    data: T[];
    meta: {
        page: number;
        perPage: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

export async function paginate<T>(
    model: any,
    pagination: PaginationQuery,
    where?: object,
    include?: object
): Promise<PaginatedResult<T>> {
    const { page, perPage, sort, order } = pagination;
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
        model.findMany({
            where,
            include,
            orderBy: { [sort]: order },
            take: perPage,
            skip,
        }),
        model.count({ where }),
    ]);

    const totalPages = Math.ceil(total / perPage);

    return {
        data,
        meta: {
            page,
            perPage,
            total,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        },
    };
}