"use client"

import {
    BarChart3,
    Calendar,
    ChevronRight,
    LayoutDashboard,
    PlusCircle,
    Settings,
    Share2,
    UserCircle
} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/shared/logo";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
    {
        title: "Overview",
        url: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Content Planner",
        url: "/planner",
        icon: Calendar,
    },
    {
        title: "Create Post",
        url: "/create",
        icon: PlusCircle,
    },
    {
        title: "Social Accounts",
        url: "/accounts",
        icon: Share2,
    },
    {
        title: "Analytics",
        url: "/analytics",
        icon: BarChart3,
    },
    {
        title: "Settings",
        url: "/settings",
        icon: Settings,
    },
];

export function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="h-16 flex items-center px-4">
                <Logo />
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === item.url}
                                tooltip={item.title}
                            >
                                <Link href={item.url}>
                                    <item.icon className="w-5 h-5" />
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg">
                            <UserCircle className="w-6 h-6" />
                            <div className="flex flex-col items-start text-sm">
                                <span className="font-medium">Trial User</span>
                                <span className="text-xs text-muted-foreground">Premium Plan</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
