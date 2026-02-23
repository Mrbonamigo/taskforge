"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.API_URL || "http://localhost:4000";

export type AuthState = {
    error?: string;
};

export async function loginAction(
    prevState: AuthState,
    formData: FormData
): Promise<AuthState> {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const res = await fetch(API_URL + "/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => null);
        return { error: data?.error?.message || "Invalid credentials" };
    }

    const { data } = await res.json();
    const cookieStore = await cookies();

    cookieStore.set("accessToken", data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 15,
    });

    cookieStore.set(
        "user",
        JSON.stringify({
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
        }),
        { httpOnly: false, path: "/", maxAge: 60 * 15 }
    );

    redirect("/dashboard");
}

export async function registerAction(
    prevState: AuthState,
    formData: FormData
): Promise<AuthState> {
    const email = formData.get("email") as string;
    const name = formData.get("name") as string;
    const password = formData.get("password") as string;

    if (password.length < 8) {
        return { error: "Password must be at least 8 characters" };
    }

    const res = await fetch(API_URL + "/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => null);
        return { error: data?.error?.message || "Registration failed" };
    }

    const { data } = await res.json();
    const cookieStore = await cookies();

    cookieStore.set("accessToken", data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 15,
    });

    cookieStore.set(
        "user",
        JSON.stringify({
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
        }),
        { httpOnly: false, path: "/", maxAge: 60 * 15 }
    );

    redirect("/dashboard");
}

export async function logoutAction() {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (token) {
        await fetch(API_URL + "/api/v1/auth/logout", {
            method: "POST",
            headers: { Authorization: "Bearer " + token },
        }).catch(() => {});
    }

    cookieStore.delete("accessToken");
    cookieStore.delete("user");
    redirect("/login");
}