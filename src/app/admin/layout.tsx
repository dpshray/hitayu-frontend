'use client'

import React, { useEffect, useState } from "react";
import MainSidebar from "@/components/sidebar/MainSidebar";
import { useRouter } from "next/navigation";
import { getAccessToken } from "../../utils/auth";
import { Loader2 } from "lucide-react";

type Props = {
    children: React.ReactNode;
};

export default function AdminLayout({children}: Props) {
    const router = useRouter();
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  
    useEffect(() => {
        const token = getAccessToken()
        if (!token || token.length < 20) {
            router.replace('/login');
        } else {
            setIsCheckingAuth(false)
        }
    }, [router])

    if (isCheckingAuth) {
        return (
        <div className="flex h-screen w-full items-center justify-center bg-white dark:bg-zinc-950">
            <Loader2 className="h-10 w-10 animate-spin text-zinc-800 dark:text-white" />
        </div>
        )
    }

    return <>
        <MainSidebar>
            {children}
        </MainSidebar>
    </>;
}
