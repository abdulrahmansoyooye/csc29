"use client"

import { Bell, Search, User, Command } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function DashboardTopbar() {
    return (
        <header className="h-16 border-b bg-background/80 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-6">
            <div className="flex items-center gap-6 flex-1">
                <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground transition-colors" />
                <div className="relative w-full max-w-md hidden md:block group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-brand transition-colors" />
                    <Input
                        type="search"
                        placeholder="Search everything..."
                        className="pl-10 h-10 bg-muted/40 border-transparent focus-visible:bg-background focus-visible:ring-1 focus-visible:ring-brand/50 transition-all rounded-xl"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1 px-1.5 py-0.5 rounded border bg-background text-[10px] font-medium text-muted-foreground">
                        <Command className="w-2.5 h-2.5" />
                        <span>K</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="relative hover:bg-muted/60 transition-colors">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-brand rounded-full ring-2 ring-background ring-offset-0" />
                </Button>

                <div className="h-8 w-[1px] bg-border mx-1" />

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-linear-to-tr from-brand/10 to-blue-500/10 p-0 hover:bg-muted/60 transition-all">
                            <User className="h-5 w-5 text-brand" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-60 p-2 rounded-xl">
                        <DropdownMenuLabel className="font-normal p-3">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">Trial User</p>
                                <p className="text-xs leading-none text-muted-foreground">user@example.com</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-lg py-2">Profile</DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg py-2">Billing</DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg py-2">Team Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-lg py-2 text-destructive focus:text-destructive">Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
