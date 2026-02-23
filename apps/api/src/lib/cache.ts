import { redis } from "./redis";

type CacheOptions = {
    ttl?: number;
    prefix?: string;
};

export async function cached<T>(
    key: string,
    fetcher: () => Promise<T>,
    opts?: CacheOptions
): Promise<T> {
    const prefix = opts?.prefix || "cache";
    const ttl = opts?.ttl || 300;
    const fullKey = `${prefix}:${key}`;

    const hit = await redis.get(fullKey);
    if (hit) {
        return JSON.parse(hit) as T;
    }

    const data = await fetcher();

    await redis.set(fullKey, JSON.stringify(data), "EX", ttl);

    return data;
}