import bcrypt from "bcrypt";
import { prisma } from "@taskforge/database";
import { generateAccessToken, generateRefreshToken } from "../../lib/jwt";
import { storeRefreshToken, getRefreshToken, revokeRefreshToken } from "../../lib/session";
import { ConflictError, UnauthorizedError } from "../../shared/errors";
import type { RegisterInput, LoginInput } from "./auth.schema";

const SALT_ROUNDS = 12;

export async function registerUser(input: RegisterInput) {
    const existing = await prisma.user.findUnique({
        where: { email: input.email },
    });
    if (existing) {
        throw new ConflictError("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

    const user = await prisma.user.create({
        data: {
            email: input.email,
            name: input.name,
            password: hashedPassword,
        },
    });

    const accessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const refreshToken = generateRefreshToken();

    await storeRefreshToken(user.id, refreshToken);

    return { user, accessToken, refreshToken };
}

export async function loginUser(input: LoginInput) {
    const user = await prisma.user.findUnique({
        where: { email: input.email },
    });
    if (!user) {
        throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) {
        throw new UnauthorizedError("Invalid email or password");
    }

    const accessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const refreshToken = generateRefreshToken();

    await storeRefreshToken(user.id, refreshToken);

    return { user, accessToken, refreshToken };
}

export async function refreshTokens(oldRefreshToken: string) {
    const stored = await getRefreshToken(oldRefreshToken);
    if (!stored) {
        throw new UnauthorizedError("Invalid refresh token");
    }

    await revokeRefreshToken(oldRefreshToken);

    const user = await prisma.user.findUnique({
        where: { id: stored.userId },
    });
    if (!user) {
        throw new UnauthorizedError("User not found");
    }

    const accessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const newRefreshToken = generateRefreshToken();

    await storeRefreshToken(user.id, newRefreshToken, stored.family);

    return { accessToken, refreshToken: newRefreshToken };
}