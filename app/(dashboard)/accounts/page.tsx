"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Globe,
    Twitter,
    Linkedin,
    Link as LinkIcon,
    Shield,
    Zap,
    MoreHorizontal,
    Plus
} from "lucide-react";

const platforms = [
    {
        name: "Twitter",
        handle: "@user_profile",
        status: "Active",
        health: 100,
        sync: "Just now",
        lastActivity: "2m ago",
        icon: Twitter
    },
    {
        name: "LinkedIn",
        handle: "user-name",
        status: "Active",
        health: 100,
        sync: "1m ago",
        lastActivity: "14m ago",
        icon: Linkedin
    },
    {
        name: "Instagram",
        handle: "brand_visuals",
        status: "Disconnected",
        health: 0,
        sync: "N/A",
        lastActivity: "N/A",
        icon: Globe
    },
];

export default function AccountsPage() {
    return (
        <div className="space-y-12 animate-in">
            <div className="flex items-center justify-between border-b border-border/40 pb-8">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-display text-foreground">Social Accounts</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Connect and manage your platforms</p>
                </div>
                <Button className="btn-primary">
                    <Plus className="w-4 h-4 mr-2" /> Connect Account
                </Button>
            </div>

            <div className="space-y-6">
                <div className="grid grid-cols-6 px-6 text-[10px] font-black uppercase tracking-widest opacity-30 pb-2">
                    <div className="col-span-2">Account</div>
                    <div>Status</div>
                    <div>Health</div>
                    <div>Last Sync</div>
                    <div className="text-right">Action</div>
                </div>

                <div className="space-y-3">
                    {platforms.map(platform => (
                        <div key={platform.name} className="group relative grid grid-cols-6 items-center p-6 bg-muted/20 hover:bg-muted/40 transition-all border border-border/10 rounded-2xl cursor-default overflow-hidden">
                            <div className="col-span-2 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-background border border-border/40 flex items-center justify-center group-hover:border-primary/40 transition-colors shadow-sm">
                                    <platform.icon className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold tracking-tight">{platform.name}</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{platform.handle}</p>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${platform.status === 'Active' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-muted-foreground/30'}`} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">{platform.status}</span>
                                </div>
                            </div>
                            <div>
                                <div className="w-24 h-1.5 bg-border/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${platform.health}%` }} />
                                </div>
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">
                                {platform.sync}
                            </div>
                            <div className="text-right">
                                <button className="p-2.5 hover:bg-muted rounded-xl transition-all text-muted-foreground hover:text-foreground active:scale-90">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                <Card className="surface-elevated p-8 space-y-4 border-none bg-linear-to-br from-primary/10 to-transparent group hover:scale-[1.02] cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest">Secure Backup</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
                        Your accounts are protected with bank-level encryption. We never share your data with third parties.
                    </p>
                </Card>

                <Card className="surface-elevated p-8 space-y-4 border-none bg-linear-to-br from-primary/10 to-transparent group hover:scale-[1.02] cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest">Real-time Updates</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
                        Everything is synced instantly. Your growth never stops even when you're busy building.
                    </p>
                </Card>

                <div className="flex flex-col justify-center items-center text-center p-8 border-2 border-dashed border-border/40 rounded-[32px] opacity-40 hover:opacity-100 transition-all hover:bg-muted/10 cursor-pointer group hover:border-primary/40">
                    <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-primary-foreground shadow-2xl shadow-primary/20">
                        <Plus className="w-7 h-7" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest">Add Platform</p>
                </div>
            </div>
        </div>
    );
}

