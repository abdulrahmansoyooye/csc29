"use client"

import {
    BarChart3,
    TrendingUp,
    Users,
    MousePointer2,
    Share2,
    ArrowUpRight,
    ArrowDownRight,
    Globe,
    Zap
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent
} from "@/components/ui/chart";
import {
    Line,
    LineChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    CartesianGrid,
    Bar,
    BarChart,
    Area,
    AreaChart
} from "recharts";
import { Button } from "@/components/ui/button";

const data = [
    { name: "Mon", reach: 4000, engagement: 2400 },
    { name: "Tue", reach: 3000, engagement: 1398 },
    { name: "Wed", reach: 2000, engagement: 9800 },
    { name: "Thu", reach: 2780, engagement: 3908 },
    { name: "Fri", reach: 1890, engagement: 4800 },
    { name: "Sat", reach: 2390, engagement: 3800 },
    { name: "Sun", reach: 3490, engagement: 4300 },
];

const chartConfig = {
    reach: {
        label: "Total Reach",
        color: "hsl(var(--primary))",
    },
    engagement: {
        label: "Engagement",
        color: "hsl(var(--muted-foreground))",
    },
};

export default function AnalyticsPage() {
    return (
        <div className="space-y-12 animate-in">
            <div className="flex items-center justify-between border-b border-border/40 pb-8">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-display text-foreground">Analytics</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Deep dive into your social performance</p>
                </div>
                <div className="flex items-center gap-3">
                    <select className="h-11 px-6 bg-muted/20 border border-border/10 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none focus:border-primary/50 transition-all">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>Last 90 Days</option>
                    </select>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Reach", value: "128.4K", delta: "+12.5%", trend: "up", icon: Globe },
                    { label: "Engagement Rate", value: "4.2%", delta: "+0.8%", trend: "up", icon: Zap },
                    { label: "New Followers", value: "1,204", delta: "-2.1%", trend: "down", icon: Users },
                    { label: "Link Clicks", value: "842", delta: "+18.3%", trend: "up", icon: MousePointer2 },
                ].map((stat) => (
                    <Card key={stat.label} className="surface-elevated p-6 border-none bg-linear-to-br from-card to-muted/10 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <stat.icon className="w-4 h-4 text-primary" />
                            </div>
                            <div className={cn(
                                "flex items-center gap-1 text-[10px] font-black uppercase tracking-widest",
                                stat.trend === 'up' ? "text-green-500" : "text-red-500"
                            )}>
                                {stat.delta} {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">{stat.label}</p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Area */}
            <div className="grid lg:grid-cols-2 gap-8">
                <Card className="surface-elevated p-8 border-none bg-linear-to-br from-card to-muted/10">
                    <CardHeader className="p-0 pb-8 flex flex-row items-center justify-between space-y-0 text-card-foreground">
                        <div className="space-y-1">
                            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-primary" /> Traffic Overview
                            </h3>
                            <p className="text-xs text-muted-foreground opacity-60">Daily reach and engagement metrics</p>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 h-[300px]">
                        <ChartContainer config={chartConfig}>
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-reach)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-reach)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 900, fill: 'rgba(255,255,255,0.3)' }}
                                    dy={10}
                                />
                                <YAxis hide />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Area
                                    type="monotone"
                                    dataKey="reach"
                                    stroke="var(--color-reach)"
                                    fillOpacity={1}
                                    fill="url(#colorReach)"
                                    strokeWidth={3}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="engagement"
                                    stroke="var(--color-engagement)"
                                    fill="transparent"
                                    strokeWidth={3}
                                    strokeDasharray="5 5"
                                />
                            </AreaChart>
                        </ChartContainer>
                    </CardContent>
                </Card>

                <Card className="surface-elevated p-8 border-none bg-linear-to-br from-card to-muted/10">
                    <CardHeader className="p-0 pb-8 flex flex-row items-center justify-between space-y-0 text-card-foreground">
                        <div className="space-y-1">
                            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-primary" /> Platform Performance
                            </h3>
                            <p className="text-xs text-muted-foreground opacity-60">Share of engagement per network</p>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 h-[300px]">
                        <ChartContainer config={chartConfig}>
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 900, fill: 'rgba(255,255,255,0.3)' }}
                                    dy={10}
                                />
                                <YAxis hide />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="reach" fill="var(--color-reach)" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>

            {/* detailed Table or extra cards */}
            <Card className="surface-elevated p-8 border-none bg-linear-to-br from-card to-muted/10">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-primary" /> Top Performing Posts
                    </h3>
                    <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 italic">View All Report</Button>
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-background/50 rounded-2xl border border-border/10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-muted/30 border border-border/10 flex items-center justify-center font-bold text-xs opacity-40">#{i}</div>
                                <div className="space-y-1">
                                    <p className="text-xs font-bold line-clamp-1">Sharing some insights about why the new UI/UX library is...</p>
                                    <div className="flex gap-4">
                                        <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Twitter</span>
                                        <span className="text-[8px] font-black uppercase tracking-widest text-primary font-bold italic">14.2% engagement</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-8">
                                <div className="text-right">
                                    <p className="text-xs font-bold font-mono">2,482</p>
                                    <p className="text-[8px] font-black uppercase tracking-widest opacity-40">Reach</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold font-mono">148</p>
                                    <p className="text-[8px] font-black uppercase tracking-widest opacity-40">Clicks</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
