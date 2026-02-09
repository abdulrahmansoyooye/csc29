"use client"

import Link from "next/link";
import { Circle, ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -z-10" />

            <Link href="/" className="mb-12 flex items-center gap-4 group">
                <Circle className="w-10 h-10 fill-primary group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]" />
                <span className="text-2xl font-bold tracking-tighter">GrowSaaS</span>
            </Link>

            <div className="w-full max-w-[450px] animate-in">
                <div className="surface-elevated p-10 rounded-[2.5rem] border-none bg-linear-to-br from-card to-muted/20 space-y-8">
                    <div className="space-y-2 text-center">
                        <h1 className="text-3xl font-bold tracking-tight text-display">Create an account</h1>
                        <p className="text-sm text-muted-foreground">Start your 14-day free trial today.</p>
                    </div>

                    <div className="space-y-6">
                        <Button variant="outline" className="w-full h-12 rounded-xl border-border/40 hover:bg-muted/50 font-bold uppercase text-[10px] tracking-widest gap-3">
                            <Github className="w-4 h-4" /> Sign up with GitHub
                        </Button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border/40" />
                            </div>
                            <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest">
                                <span className="bg-card px-4 text-muted-foreground/60">Or continue with email</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">First Name</Label>
                                <Input placeholder="John" className="input-field border-border/40" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Last Name</Label>
                                <Input placeholder="Doe" className="input-field border-border/40" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Email address</Label>
                            <Input placeholder="name@company.com" className="input-field border-border/40" />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Password</Label>
                            <Input type="password" placeholder="••••••••" className="input-field border-border/40" />
                        </div>

                        <Button className="btn-primary w-full h-14 text-xs tracking-widest uppercase font-black shadow-primary/20">
                            Create Account <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>

                    <p className="text-center text-xs text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary font-bold hover:underline underline-offset-4">
                            Sign in
                        </Link>
                    </p>
                </div>

                <p className="mt-8 text-center text-[10px] text-muted-foreground uppercase font-black tracking-widest opacity-40">
                    By clicking continue, you agree to our Terms and Privacy Policy.
                </p>
            </div>
        </div>
    );
}
