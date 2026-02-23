import { LoginForm } from "./login-form";

export default function LoginPage() {
    return (
        <>
            <h1 className="text-2xl font-bold text-center mb-2">Welcome back</h1>
            <p className="text-zinc-400 text-center mb-8">
                Sign in to your TaskForge account
            </p>
            <LoginForm />
            <p className="text-center text-sm text-zinc-500 mt-6">
                Don&apos;t have an account?{" "}
                <a href="/register" className="text-violet-400 hover:underline">
                    Sign up
                </a>
            </p>
        </>
    );
}