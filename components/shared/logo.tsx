import { Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
    return (
        <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-brand/30 blur-lg rounded-full group-hover:bg-brand/50 transition-colors" />
                <div className="relative bg-linear-to-tr from-brand to-blue-500 text-white p-2 rounded-xl shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Zap className="w-6 h-6 fill-current" />
                </div>
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70">
                GrowSaaS
            </span>
        </Link>
    );
}
