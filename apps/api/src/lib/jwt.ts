import jwt from "jsonwebtoken";


const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || "dev-access-secret";
    const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "dev-refresh-secret";
const ACCESS_EXPIRES = "15m";

    interface TokenPayload {
    userId: string;
    email: string;
    role: string;
}

// Generate access token (short-lived)
export function generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES });

}

// Verify access token
export function verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(token, ACCESS_SECRET) as TokenPayload;

}

// Generate refresh token (just a UUID, stored in Redis)
export function generateRefreshToken(): string {
    return crypto.randomUUID();

}