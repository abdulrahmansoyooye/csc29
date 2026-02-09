"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    ArrowUpRight,
    Activity,
    Globe,
    Calendar,
    CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
    { label: "Engagement", value: "84.2%", delta: "+2.1%", trend: "up" },
    { label: "Total Reach", value: "128,402", delta: "-0.4%", trend: "down" },
    { label: "Account Status", value: "Great", delta: "Steady", trend: "neutral" },
];

const accounts = [
    { name: "Twitter", status: "Connected", handle: "@user_profile", lastSync: "2m ago" },
    { name: "LinkedIn", status: "Connected", handle: "user-name", lastSync: "14m ago" },
];

export default function DashboardPage() {
    return (
        <div className="space-y-12 animate-in">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-display">Overview</h1>
                <p className="font-medium uppercase text-[10px] tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Grow your social presence automatically</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.label} className="surface-elevated overflow-hidden group hover:scale-[1.02] cursor-default border-none bg-linear-to-br from-card to-muted/20">
                        <CardHeader className="p-6 pb-2 flex flex-row items-center justify-between space-y-0 text-card-foreground">
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                            {stat.trend === 'up' && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <ArrowUpRight className="w-4 h-4 text-primary" />
                                </div>
                            )}
                        </CardHeader>
                        <CardContent className="p-6 pt-0">
                            <div className="text-4xl font-bold tracking-tighter mb-1 text-card-foreground">{stat.value}</div>
                            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                <span className={cn(stat.trend === 'up' ? "text-green-500" : "text-red-500")}>{stat.delta}</span>
                                <span className="opacity-40 font-medium lowercase">from last week</span>
                            </div>
                        </CardContent>
                        <div className="absolute bottom-0 left-0 h-1 bg-primary/40 w-0 group-hover:w-full transition-all duration-500" />
                    </Card>
                ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-8">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Calendar className="w-4 h-4 text-primary" />
                                </div>
                                Upcoming Posts
                            </h2>
                            <div className="h-px flex-1 mx-6 bg-border/40" />
                            <div className="px-3 py-1 bg-muted/50 rounded-full border border-border/40 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                                Next 72 Hours
                            </div>
                        </div>

                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="group relative flex items-center justify-between p-6 bg-muted/20 hover:bg-muted/40 transition-all border border-border/10 rounded-2xl cursor-pointer overflow-hidden">
                                    <div className="flex items-center gap-6">
                                        <div className="text-3xl font-black italic opacity-10 group-hover:opacity-20 transition-opacity">0{i}</div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-semibold group-hover:text-primary transition-colors">Sharing some new insights about remote work culture.</p>
                                            <div className="flex gap-4">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Twitter</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">LinkedIn</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-1">
                                        <p className="text-xs font-bold opacity-60">Today, 6:00 PM</p>
                                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                                            <CheckCircle2 className="w-3 h-3" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Scheduled</span>
                                        </div>
                                    </div>
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Activity className="w-4 h-4 text-primary" />
                            </div>
                            Connected Accounts
                        </h2>
                        <div className="space-y-4">
                            {accounts.map(account => (
                                <Card key={account.name} className="surface-elevated p-6 space-y-5 rounded-2xl border-none bg-linear-to-br from-card to-muted/10 group hover:shadow-primary/5">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-background border border-border/40 flex items-center justify-center group-hover:border-primary/40 transition-colors">
                                                <Globe className="w-6 h-6 text-primary/60 group-hover:text-primary transition-colors" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold tracking-tight">{account.name}</p>
                                                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{account.handle}</p>
                                            </div>
                                        </div>
                                        <div className="relative">
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
                                            <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
                                        </div>
                                    </div>
                                    <div className="h-px bg-border/40" />
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                                        <span>Last synced</span>
                                        <span className="text-foreground/60 font-mono font-bold">{account.lastSync}</span>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


