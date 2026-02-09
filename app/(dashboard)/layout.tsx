import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Navigation } from "@/components/shared/sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-background font-sans selection:bg-primary selection:text-primary-foreground relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[800px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />

            <Navigation />
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-20 flex items-center justify-end px-12 border-b border-border/40 gap-8 glass sticky top-0 z-40">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-black text-green-500">Live</span>
                    </div>
                    <div className="h-6 w-px bg-border/40" />
                    <div className="flex items-center gap-6">
                        <ThemeToggle />
                        <div className="flex items-center gap-3 group cursor-pointer hover:bg-muted/30 p-1.5 pr-4 rounded-2xl transition-all border border-transparent hover:border-border/40">
                            <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                                AD
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest font-black text-foreground">Abdulrahman</span>
                                <span className="text-[8px] uppercase tracking-widest font-bold text-muted-foreground opacity-60">Founder</span>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto relative">
                    <div className="max-w-6xl mx-auto py-16 px-12">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
