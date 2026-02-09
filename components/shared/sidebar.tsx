"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Send,
    Calendar,
    BarChart3,
    UserCircle,
    Settings,
    Circle
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Send, label: "Create Post", href: "/create" },
    { icon: Calendar, label: "Planner", href: "/planner" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
    { icon: UserCircle, label: "Accounts", href: "/accounts" },
    { icon: Settings, label: "Settings", href: "/settings" },
];

export function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="w-20 border-r border-border/40 flex flex-col items-center py-8 gap-10 bg-background/50 backdrop-blur-xl z-50 overflow-hidden animate-in">
            <Link href="/" className="group relative">
                <Circle className="w-8 h-8 fill-primary group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-500" />
            </Link>

            <div className="flex-1 flex flex-col gap-4">
                {items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group relative w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary-rgb),0.2)]"
                                    : "hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5 transition-all duration-300",
                                isActive ? "scale-110" : "group-hover:scale-110"
                            )} />

                            {/* Tooltip */}
                            <div className="absolute left-full ml-4 px-3 py-1.5 bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest opacity-0 pointer-events-none group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap z-50 rounded-lg shadow-2xl shadow-primary/20">
                                {item.label}
                            </div>

                            {/* Active Indicator */}
                            {isActive && (
                                <div className="absolute -left-4 w-1 h-6 bg-primary rounded-r-full shadow-[4px_0_12px_rgba(var(--primary-rgb),0.6)]" />
                            )}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4">
                <div className="w-2 h-2 rounded-full bg-border" />
            </div>
        </nav>
    );
}

