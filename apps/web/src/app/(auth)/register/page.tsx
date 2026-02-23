import { RegisterForm } from "./register-form";

export default function RegisterPage() {
    return (
        <>
            <h1 className="text-2xl font-bold text-center mb-2">Create account</h1>
            <p className="text-zinc-400 text-center mb-8">
                Start managing your projects with TaskForge
            </p>
            <RegisterForm />
            <p className="text-center text-sm text-zinc-500 mt-6">
                Already have an account?{" "}
                <a href="/login" className="text-violet-400 hover:underline">
                    Sign in
                </a>
            </p>
        </>
    );
}