import React from "react";
import {Navbar} from "@/components/header/Navbar";
import Footer from "@/components/footer/Footer";

export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Navbar/>
            <main className="min-h-screen flex flex-col">{children}</main>
            <Footer/>
        </>

    );
}