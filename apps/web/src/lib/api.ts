import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.API_URL || "http://localhost:4000";

type FetchOptions = {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    tags?: string[];
    revalidate?: number;
};

export async function api<T>(path: string, opts?: FetchOptions): Promise<T> {
    const cookieStore = await cookies();
    let token = cookieStore.get("accessToken")?.value;

    let res = await doFetch(path, token, opts);

    if (res.status === 401) {
        const refreshed = await tryRefresh(cookieStore);
        if (refreshed) {
            res = await doFetch(path, refreshed, opts);
        } else {
            redirect("/login");
        }
    }

    if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error?.message || "API error: " + res.status);
    }

    const json = await res.json();
    return json.data as T;
}

async function doFetch(path: string, token: string | undefined, opts?: FetchOptions) {
    return fetch(API_URL + path, {
        method: opts?.method || "GET",
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: opts?.body ? JSON.stringify(opts.body) : undefined,
        next: { tags: opts?.tags, revalidate: opts?.revalidate },
    });
}

async function tryRefresh(cookieStore: Awaited<ReturnType<typeof cookies>>): Promise<string | null> {
    try {
        const res = await fetch((process.env.API_URL || "http://localhost:4000") + "/api/v1/auth/refresh", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        });
        if (!res.ok) return null;
        const { data } = await res.json();
        cookieStore.set("accessToken", data.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 15,
        });
        return data.accessToken;
    } catch {
        return null;
    }
}