"use client"

import {
    User,
    Bell,
    Shield,
    CreditCard,
    LogOut,
    Check,
    Cloud,
    Globe,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
    return (
        <div className="space-y-12 animate-in max-w-4xl">
            <div className="flex items-center justify-between border-b border-border/40 pb-8">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-display text-foreground">Settings</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Manage your account and preferences</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" className="h-11 px-6 font-black uppercase text-[10px] tracking-widest gap-2 rounded-xl text-red-500 hover:bg-red-500/10 hover:text-red-500 transition-all">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </Button>
                    <Button className="btn-primary">
                        <Check className="w-4 h-4 mr-2" /> Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-12">
                {/* Navigation Sidebar */}
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { label: "Profile", icon: User, active: true },
                        { label: "Notifications", icon: Bell },
                        { label: "Security", icon: Shield },
                        { label: "Billing", icon: CreditCard }
                    ].map((item) => (
                        <button
                            key={item.label}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${item.active
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                }`}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3 space-y-12">
                    {/* Profile Section */}
                    <section className="space-y-8">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <User className="w-4 h-4 text-primary" />
                            </div>
                            Public Profile
                        </h2>

                        <div className="surface-elevated p-8 rounded-[2.5rem] border-none bg-linear-to-br from-card to-muted/10 space-y-8">
                            <div className="flex items-center gap-8 pb-4 border-b border-border/10">
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-[2rem] bg-muted border-2 border-dashed border-border/40 flex items-center justify-center transition-all group-hover:border-primary/40 cursor-pointer overflow-hidden">
                                        <div className="w-full h-full bg-primary/20 flex items-center justify-center font-bold text-2xl text-primary">AD</div>
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-background border border-border/40 shadow-xl opacity-0 group-hover:opacity-100 transition-all">
                                        <Zap className="w-3 h-3 text-primary" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-lg font-bold tracking-tight">Profile Picture</h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed">JPG, GIF or PNG. 1MB max size.</p>
                                    <div className="flex gap-3 pt-2">
                                        <Button variant="outline" className="h-8 px-4 text-[10px] font-black uppercase tracking-widest rounded-lg border-border/40">Upload</Button>
                                        <Button variant="ghost" className="h-8 px-4 text-[10px] font-black uppercase tracking-widest rounded-lg text-red-500 opacity-60 hover:opacity-100">Remove</Button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Display Name</Label>
                                    <Input placeholder="John Doe" className="input-field border-border/40" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Username</Label>
                                    <div className="relative">
                                        <Input placeholder="johndoe" className="input-field border-border/40 pl-8" />
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs opacity-30">@</span>
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Bio</Label>
                                    <Input placeholder="Tell us about yourself..." className="input-field border-border/40" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Subscription Status */}
                    <section className="space-y-8">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <CreditCard className="w-4 h-4 text-primary" />
                            </div>
                            Subscription
                        </h2>

                        <Card className="surface-elevated p-8 rounded-[2.5rem] border-none bg-linear-to-br from-primary/10 to-transparent space-y-6 relative overflow-hidden group">
                            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/20 blur-[80px] rounded-full group-hover:bg-primary/30 transition-all duration-700" />

                            <div className="flex justify-between items-start relative z-10">
                                <div className="space-y-2">
                                    <Badge className="bg-primary text-primary-foreground font-black uppercase text-[8px] tracking-[0.2em] rounded-full px-4 py-1 border-none shadow-lg shadow-primary/20">Pro Plan</Badge>
                                    <h3 className="text-3xl font-bold tracking-tighter">$29<span className="text-sm font-medium opacity-40 italic"> / Month</span></h3>
                                </div>
                                <div className="text-right space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Renews on</p>
                                    <p className="text-xs font-bold font-mono">Feb 24, 2026</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-4 relative z-10">
                                <div className="flex items-center gap-3">
                                    <Cloud className="w-4 h-4 text-primary opacity-60" />
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Unlimited Sync</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Globe className="w-4 h-4 text-primary opacity-60" />
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-80">All Platforms</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Zap className="w-4 h-4 text-primary opacity-60" />
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-80">AI Scheduling</span>
                                </div>
                            </div>

                            <div className="h-px bg-border/20 pt-2" />
                            <div className="flex items-center gap-4 pt-2">
                                <Button className="h-10 px-8 bg-foreground text-background font-black uppercase text-[10px] tracking-widest rounded-xl hover:opacity-90 transition-all">Manage Billing</Button>
                                <Button variant="ghost" className="h-10 px-6 font-black uppercase text-[10px] tracking-widest rounded-xl text-primary underline underline-offset-4">Upgrade Plan</Button>
                            </div>
                        </Card>
                    </section>

                    {/* Notification Settings */}
                    <section className="space-y-8">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Bell className="w-4 h-4 text-primary" />
                            </div>
                            Notifications
                        </h2>

                        <div className="surface-elevated p-8 rounded-[2.5rem] border-none bg-linear-to-br from-card to-muted/10 space-y-6">
                            {[
                                { title: "Email Notifications", desc: "Receive daily performance reports via email." },
                                { title: "Push Notifications", desc: "Get real-time alerts when a post is published." },
                                { title: "Marketing Updates", desc: "Stay informed about new features and updates." }
                            ].map((item, i) => (
                                <div key={item.title} className={`flex items-center justify-between py-2 ${i !== 0 ? 'border-t border-border/10 pt-6' : ''}`}>
                                    <div className="space-y-1">
                                        <h3 className="text-sm font-bold tracking-tight">{item.title}</h3>
                                        <p className="text-xs text-muted-foreground opacity-60">{item.desc}</p>
                                    </div>
                                    <Switch defaultChecked={i < 2} className="data-[state=checked]:bg-primary" />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
