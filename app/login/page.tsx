"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Eye, EyeOff, LogIn, GalleryVerticalEnd, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            toast.success("Login successful!");
            router.push("/"); // Redirect to landing page/dashboard
        } catch (err: any) {
            setError(err.message);
            toast.error(err.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-blue-50 to-white flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}

            {/* Brand Logo - Top Left */}
            <div className="absolute top-8 left-8 flex items-center gap-2">
                <div className="bg-black text-white p-1.5 rounded-lg">
                    <GalleryVerticalEnd size={20} />
                </div>
                <span className="font-bold text-xl tracking-tight">Gallery</span>
            </div>

            {/* Back Button - Top Right */}
            <div className="absolute top-8 right-8">
                <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-2">
                    ← Back to Gallery
                </Link>
            </div>

            {/* Main Card */}
            <Card className="w-full max-w-[420px] bg-white/80 backdrop-blur-xl border-white/20 shadow-2xl rounded-[2rem]">
                <CardHeader className="flex flex-col items-center space-y-2 pt-10 pb-6">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-2 border border-slate-100">
                        <LogIn className="w-6 h-6 text-slate-700" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sign in with email</h1>
                    <p className="text-slate-500 text-center text-sm px-4">
                        Make a new doc to bring your words, data, and teams together. For free
                    </p>
                </CardHeader>
                <CardContent className="space-y-6 px-8 pb-10">
                    <form onSubmit={onSubmit} className="space-y-4">
                        {error && (
                            <div className="p-3 text-sm text-red-500 bg-red-50 rounded-lg border border-red-100">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="sr-only">Email</Label>
                            <div className="relative">
                                <Input
                                    id="email"
                                    name="email"
                                    placeholder="Email"
                                    type="email"
                                    required
                                    disabled={isLoading}
                                    defaultValue="user@example.com" // For demo purposes
                                    className="bg-slate-50 border-transparent focus:bg-white focus:border-slate-200 h-12 rounded-xl transition-all"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="sr-only">Password</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    name="password"
                                    placeholder="Password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    disabled={isLoading}
                                    defaultValue="password123" // For demo purposes
                                    className="bg-slate-50 border-transparent focus:bg-white focus:border-slate-200 h-12 rounded-xl pr-10 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                                    disabled={isLoading}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link href="#" className="text-xs font-medium text-slate-600 hover:text-slate-900">
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium text-base shadow-lg shadow-slate-900/20 transition-all active:scale-[0.98]"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Get Started"
                            )}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-100" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white/0 px-2 text-slate-400 backdrop-blur-xl bg-opacity-50">Or sign in with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <Button variant="outline" className="h-12 rounded-xl bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all">
                            {/* Google Icon */}
                            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                        </Button>
                        <Button variant="outline" className="h-12 rounded-xl bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all">
                            {/* Facebook Icon */}
                            <svg fill="#1877F2" viewBox="0 0 24 24" className="w-5 h-5">
                                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 2.848-6.304 6.162-6.304 1.122 0 2.175.57 3.167.915v3.453l-2.116-.003c-2.053 0-2.62 1.082-2.62 2.58v1.085h4.414l-1.128 3.667h-3.286v7.926C16.666 24 20 20.218 20 15.4c0-4.81-4.03-8-9-8s-9 3.19-9 8c0 4.7 3.121 8.647 7.101 9.291z" />
                            </svg>
                        </Button>
                        <Button variant="outline" className="h-12 rounded-xl bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all">
                            {/* Apple Icon */}
                            <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-black">
                                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.64 4.07-.54.91.56 1.6 1.54 1.93 2.29-4.11 1.96-3.28 7.42.23 8.78.36.14.73.22 1.1.25-.79 1.83-1.6 3.09-2.41 3.45zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Footer / Copyright / Links if needed, usually on bottom */}
            <div className="absolute bottom-4 text-center w-full text-slate-400 text-xs">
                &copy; 2024 Gallery Inc.
            </div>
        </div>
    );
}
