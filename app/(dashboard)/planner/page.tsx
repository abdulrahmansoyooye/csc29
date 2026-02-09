"use client"

import { useState } from "react";
import {
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    Clock,
    Twitter,
    Linkedin,
    MoreHorizontal,
    Filter,
    Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const scheduledPosts = [
    {
        id: 1,
        time: "18:00",
        date: "Today",
        content: "Excited to share our new roadmap for the next quarter. Stay tuned! 🚀",
        platforms: ["twitter", "linkedin"],
        status: "scheduled"
    },
    {
        id: 2,
        time: "10:30",
        date: "Tomorrow",
        content: "How remote work changed our engineering culture for the better.",
        platforms: ["linkedin"],
        status: "scheduled"
    },
    {
        id: 3,
        time: "14:15",
        date: "Feb 10",
        content: "A quick thread on why simplicity in UI is the ultimate sophistication.",
        platforms: ["twitter"],
        status: "draft"
    }
];

export default function PlannerPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());

    return (
        <div className="space-y-12 animate-in">
            <div className="flex items-center justify-between border-b border-border/40 pb-8">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-display text-foreground">Post Planner</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Organize and visualize your social calendar</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" className="h-11 px-6 font-black uppercase text-[10px] tracking-widest gap-2 rounded-xl">
                        <Filter className="w-3.5 h-3.5" /> Filter
                    </Button>
                    <Button className="btn-primary">
                        <Plus className="w-4 h-4 mr-2" /> New Post
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-12">
                {/* Calendar View */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <CalendarIcon className="w-4 h-4 text-primary" />
                            </div>
                            Calendar
                        </h2>
                        <Card className="surface-elevated p-6 rounded-[2rem] border-none bg-linear-to-br from-card to-muted/10 overflow-hidden">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="rounded-md border-none w-full"
                            />
                        </Card>

                        <div className="surface-elevated p-8 rounded-[2rem] border-none bg-linear-to-br from-primary/10 to-transparent space-y-4">
                            <h3 className="text-[10px] font-black uppercase tracking-widest">Queue Status</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-muted-foreground">Total Scheduled</span>
                                    <span className="text-xs font-bold font-mono">12</span>
                                </div>
                                <div className="w-full h-1.5 bg-background/50 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[70%]" />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-40">70% capacity reached this week</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scheduled List */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Clock className="w-4 h-4 text-primary" />
                                </div>
                                Upcoming
                            </h2>
                            <div className="flex items-center gap-4">
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full border border-border/40 hover:bg-muted text-muted-foreground">
                                    <ChevronLeft className="w-4 h-4" />
                                </Button>
                                <span className="text-[10px] font-black uppercase tracking-widest">Week of Feb 4</span>
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full border border-border/40 hover:bg-muted text-muted-foreground">
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {scheduledPosts.map((post) => (
                                <Card key={post.id} className="surface-elevated p-8 rounded-[2.5rem] border-none bg-linear-to-br from-card to-muted/10 group hover:scale-[1.01] transition-all cursor-default relative overflow-hidden">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-muted/30 border border-border/10">
                                                <span className="text-lg font-bold tracking-tight">{post.time.split(':')[0]}</span>
                                                <span className="text-[8px] font-black uppercase tracking-widest opacity-40">UTC</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold tracking-tight">{post.date}</p>
                                                <div className="flex gap-2 mt-1">
                                                    {post.platforms.map(p => (
                                                        <div key={p} className="p-1.5 rounded-lg bg-background/50 border border-border/40">
                                                            {p === 'twitter' ? <Twitter className="w-3 h-3 text-[#1DA1F2]" /> : <Linkedin className="w-3 h-3 text-[#0A66C2]" />}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border",
                                                post.status === 'scheduled'
                                                    ? "bg-green-500/10 border-green-500/20 text-green-500"
                                                    : "bg-yellow-500/10 border-yellow-500/20 text-yellow-500"
                                            )}>
                                                {post.status}
                                            </div>
                                            <button className="p-2 hover:bg-muted rounded-xl transition-all text-muted-foreground hover:text-foreground">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-md leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity italic">
                                            "{post.content}"
                                        </p>
                                    </div>

                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                                </Card>
                            ))}
                        </div>

                        <Button variant="ghost" className="w-full py-8 border-2 border-dashed border-border/40 rounded-[2rem] text-muted-foreground opacity-40 hover:opacity-100 hover:bg-muted/10 transition-all uppercase text-[10px] font-black tracking-widest">
                            <Plus className="w-4 h-4 mr-2" /> Add post to Feb 11
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
