'use client'

import * as React from "react";
import {ChevronRight} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { toast } from "sonner";
import HttpServices from "@/service/http.service";
import { usePathname, useRouter } from "next/navigation";

const data = {
    navMain: [
        {
            title: "Dashboard Overview",
            url: "/admin/dashboard",
        },
        {
            title: "Blog Posts",
            url: "/admin/blog",
        },
        {
            title: "Appointments",
            url: "/admin/appointments",
        },
        {
            title: "Contacts",
            url: "/admin/contacts",
        },
        {
            title: "Settings",
            url: "/admin/settings",
        },
    ],
};

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
    const { setOpenMobile } = useSidebar();
    const httpService = new HttpServices()
    const [loading, setLoading] = React.useState(false);
    const router = useRouter()
    const pathname = usePathname();

    const logout = async () => {
        setLoading(true);

        try {
            await httpService.postRequest({
                url: '/logout',
                config: { auth: true },
            });
            toast.success('Logout successful! Redirecting...');
        } catch (error: any) {
            const errorMessage =
            error?.response?.data?.message || 'Logout failed. Token may already be invalid.';
            toast.error(errorMessage);
        } finally {
            localStorage.removeItem('_at');
            router.push('/login');
            setLoading(false);
        }
        };

    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <div className="flex items-center gap-2 p-4">
                    <Image
                        src="/logo.png"
                        alt="App Logo"
                        width={100}
                        height={100}
                        className="w-12 h-12"
                    />
                    <h1 className="text-lg font-semibold text-sidebar-foreground">Hitayu Clinic</h1>
                </div>
            </SidebarHeader>

            <SidebarContent className="gap-0">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {data.navMain.map((item) => {
                                const isActive = pathname === item.url;
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            className={`text-sidebar-foreground hover:bg-gray-300 hover:text-sidebar-accent-foreground ${
                                                isActive ? "bg-gray-200 text-gray-900 font-bold" : ""
                                            }`}
                                            onClick={() => setOpenMobile(false)}
                                        >
                                            <Link href={item.url}>{item.title}</Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <Button variant="ghost" aria-busy={loading} onClick={logout} className="relative w-full flex items-center justify-between" disabled={loading}>
                    {loading ? (
                        <>
                            <span className="opacity-60">Logging out</span>
                            <div className="absolute right-2">
                                <div className="h-4 w-4 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
                            </div>
                        </>
                    ) : (
                        <>
                            <span>Logout</span>
                            <ChevronRight className="absolute right-2"/>             
                        </>
                    )}
                </Button>
            </SidebarFooter>

            <SidebarRail/>
        </Sidebar>
    );
}
