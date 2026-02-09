"use client"

import { useState } from "react";
import {
    Send,
    Image as ImageIcon,
    Smile,
    Calendar,
    Twitter,
    Linkedin,
    CheckCircle2,
    Eye,
    Settings2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function CreatePostPage() {
    const [content, setContent] = useState("");
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["twitter"]);

    const platforms = [
        { id: "twitter", name: "Twitter", icon: Twitter, color: "text-[#1DA1F2]" },
        { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-[#0A66C2]" }
    ];

    const togglePlatform = (id: string) => {
        if (selectedPlatforms.includes(id)) {
            setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
        } else {
            setSelectedPlatforms([...selectedPlatforms, id]);
        }
    };

    return (
        <div className="space-y-12 animate-in max-w-5xl mx-auto">
            <div className="flex items-center justify-between border-b border-border/40 pb-8">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-display text-foreground">Create Post</h1>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.3)]">Draft and schedule your next update</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" className="h-11 px-6 font-black uppercase text-[10px] tracking-widest gap-2 rounded-xl">
                        <Settings2 className="w-3.5 h-3.5" /> Options
                    </Button>
                    <Button className="btn-primary">
                        <Calendar className="w-4 h-4 mr-2" /> Schedule Post
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Composer */}
                <div className="space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Send className="w-4 h-4 text-primary" />
                            </div>
                            Composer
                        </h2>

                        <div className="surface-elevated p-6 rounded-[2rem] border-none bg-linear-to-br from-card to-muted/10 space-y-6">
                            <div className="space-y-4">
                                <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Platforms</Label>
                                <div className="flex gap-4">
                                    {platforms.map(p => (
                                        <button
                                            key={p.id}
                                            onClick={() => togglePlatform(p.id)}
                                            className={cn(
                                                "flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300",
                                                selectedPlatforms.includes(p.id)
                                                    ? "bg-primary/10 border-primary text-foreground shadow-lg shadow-primary/10"
                                                    : "bg-muted/20 border-border/20 text-muted-foreground hover:bg-muted/40"
                                            )}
                                        >
                                            <p.icon className={cn("w-5 h-5", selectedPlatforms.includes(p.id) ? p.color : "opacity-40")} />
                                            <span className="text-xs font-bold">{p.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Label className="text-[10px] uppercase font-black tracking-widest ml-1 opacity-60">Content</Label>
                                <div className="relative group">
                                    <Textarea
                                        placeholder="What's happening?"
                                        className="min-h-[250px] p-6 rounded-2xl bg-background/50 border-border/40 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-lg resize-none"
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                    />
                                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                                        <span className={cn(
                                            "text-[10px] font-black uppercase tracking-widest",
                                            content.length > 280 ? "text-red-500" : "opacity-40"
                                        )}>
                                            {content.length} / 280
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary">
                                        <ImageIcon className="w-5 h-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary">
                                        <Smile className="w-5 h-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary">
                                        <Calendar className="w-5 h-5" />
                                    </Button>
                                </div>
                                <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 italic">
                                    Add Thread <span>+</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview */}
                <div className="space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Eye className="w-4 h-4 text-primary" />
                            </div>
                            Live Preview
                        </h2>

                        <div className="space-y-6">
                            {selectedPlatforms.map(pId => {
                                const platform = platforms.find(p => p.id === pId);
                                if (!platform) return null;
                                return (
                                    <Card key={pId} className="surface-elevated p-8 rounded-[2rem] border-none bg-linear-to-br from-card to-muted/10 space-y-6 group overflow-hidden relative">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <platform.icon className={cn("w-12 h-12", platform.color)} />
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-muted border border-border/40" />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-bold tracking-tight">Abdulrahman</p>
                                                    <Badge variant="secondary" className="bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest rounded-full py-0 px-2 border-none">Founder</Badge>
                                                </div>
                                                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest opacity-60">@user_profile</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <p className={cn(
                                                "text-lg leading-relaxed transition-all",
                                                !content && "text-muted-foreground italic opacity-30"
                                            )}>
                                                {content || "Your amazing content will appear here..."}
                                            </p>
                                            {content.length > 0 && (
                                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary italic">
                                                    <CheckCircle2 className="w-3 h-3" /> Valid format for {platform.name}
                                                </div>
                                            )}
                                        </div>

                                        <div className="h-px bg-border/40" />
                                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">
                                            <span>Platform: {platform.name}</span>
                                            <span>Real-time Preview</span>
                                        </div>
                                    </Card>
                                );
                            })}

                            {selectedPlatforms.length === 0 && (
                                <div className="h-64 border-2 border-dashed border-border/40 rounded-[2rem] flex flex-col items-center justify-center text-muted-foreground opacity-40">
                                    <Eye className="w-12 h-12 mb-4" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Select a platform to see preview</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Label({ className, children }: { className?: string, children: React.ReactNode }) {
    return <span className={className}>{children}</span>
}
