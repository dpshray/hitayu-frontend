import { AppSidebar } from "@/components/sidebar/AppSidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type MainSidebarProps = {
    children: ReactNode;
};

const breadcrumbMap: { [key: string]: string } = {
  "/admin/dashboard": "Dashboard Overview",
  "/admin/blog": "Blog Posts",
  "/admin/appointments": "Appointments",
  "/admin/contacts": "Contacts",
  "/admin/settings": "Settings",
};


export default function MainSidebar({ children }: MainSidebarProps) {
    const pathname = usePathname();
    const currentLabel = breadcrumbMap[pathname] ?? "Admin";
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="bg-background z-50 sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem className="hidden md:block">
                                <BreadcrumbLink href="/admin">Home</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" />
                            <BreadcrumbItem>
                                <BreadcrumbPage>{currentLabel}</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-0">{children}</div>
            </SidebarInset>
        </SidebarProvider>
    );
}
