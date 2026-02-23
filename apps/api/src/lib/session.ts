import { redis } from "./redis";

const REFRESH_PREFIX = "refresh:";
const REFRESH_TTL = 60 * 60 * 24 * 30; // 30 days

interface RefreshTokenData {
    userId: string;
    family: string;
    createdAt: string;
}

export async function storeRefreshToken(
    userId: string,
    token: string,
    family?: string
): Promise<void> {
    const key = REFRESH_PREFIX + token;
    await redis.set(
        key,
        JSON.stringify({
            userId,
            family: family || token,
            createdAt: new Date().toISOString(),
        }),
        "EX",
        REFRESH_TTL
    );
}

export async function getRefreshToken(
    token: string
): Promise<RefreshTokenData | null> {
    const data = await redis.get(REFRESH_PREFIX + token);
    if (!data) return null;
    return JSON.parse(data);
}

export async function revokeRefreshToken(token: string): Promise<void> {
    await redis.del(REFRESH_PREFIX + token);
}