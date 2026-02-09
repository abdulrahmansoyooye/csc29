"use client"

import Link from "next/link";
import { ArrowRight, Circle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse" />

      {/* Navigation */}
      <nav className="h-24 flex items-center justify-between px-12 border-b border-border/10 glass sticky top-0 z-50">
        <div className="flex items-center gap-4 group cursor-pointer">
          <Circle className="w-8 h-8 fill-primary group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]" />
          <span className="text-xl font-bold tracking-tighter">GrowSaaS</span>
        </div>
        <div className="flex items-center gap-12">
          <Link href="#features" className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Features</Link>
          <Link href="#pricing" className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Pricing</Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-[10px] font-black uppercase tracking-widest hover:opacity-70 transition-opacity">Login</Link>
            <Link href="/register" className="btn-primary flex items-center shadow-2xl">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto pt-40 pb-60 px-12 space-y-32 animate-in">
        <div className="max-w-4xl space-y-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black uppercase tracking-widest text-primary animate-bounce">
            <span className="w-1 h-1 rounded-full bg-primary" /> New: AI Scheduling
          </div>
          <h1 className="text-8xl md:text-[10rem] font-bold leading-[0.8] tracking-tighter text-display drop-shadow-2xl">
            Automate <br /> your <br /> growth <br /> <span className="italic text-primary/80">easily.</span>
          </h1>
          <p className="max-w-xl text-2xl font-medium text-muted-foreground leading-relaxed italic opacity-80">
            Grow your startup's social presence automatically. Schedule posts, track analytics, and reach more people while you focus on building your product.
          </p>
          <div className="flex items-center gap-8 pt-4">
            <Link href="/register" className="h-20 px-16 bg-primary text-primary-foreground font-black uppercase text-sm tracking-widest flex items-center group rounded-[2rem] shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] hover:scale-105 transition-all">
              Start Free Trial <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgb(34,197,94)]" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">System Online</span>
              </div>
              <p className="text-[8px] font-bold opacity-30 uppercase tracking-widest">Global Status: Optimal</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-32 border-t border-border/10">
          {[
            {
              title: "Post Scheduling",
              desc: "Plan and schedule your content across multiple platforms with ease. Save hours of manual work every week."
            },
            {
              title: "Social Connections",
              desc: "Easily connect your Twitter and LinkedIn accounts. Manage everything from one simple, secure dashboard."
            },
            {
              title: "Smart Growth",
              desc: "Focus on your product while our tools maintain your social rhythm, ensuring your audience stays engaged."
            }
          ].map((item, i) => (
            <div key={item.title} className="group space-y-8 p-8 rounded-[2rem] hover:bg-muted/30 transition-all border border-transparent hover:border-border/40 cursor-default relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <h2 className="text-xs font-black uppercase tracking-widest opacity-30 italic group-hover:opacity-100 group-hover:text-primary transition-all">Step 0{i + 1} → {item.title}</h2>
              <p className="text-xl font-medium leading-relaxed opacity-60 group-hover:opacity-100 transition-all">
                {item.desc}
              </p>
              <div className="w-12 h-1 bg-primary/20 group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-20 px-12 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-12 opacity-60">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <Circle className="w-6 h-6 fill-primary" />
            <span className="text-lg font-bold tracking-tighter">GrowSaaS</span>
          </div>
          <div className="h-8 w-px bg-border/20 hidden md:block" />
          <span className="text-[10px] font-black uppercase tracking-widest opacity-40">System Release © 2026</span>
        </div>
        <div className="flex gap-12">
          {['Privacy', 'Terms', 'Resources', 'Twitter', 'Github'].map(item => (
            <span key={item} className="text-[10px] font-black uppercase tracking-widest cursor-pointer hover:text-primary transition-colors">{item}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}

