import Image from "next/image";
import Link from "next/link";
import {Facebook, Instagram, Mail} from "lucide-react";
import {Input} from "@/components/ui/input";
import {Separator} from "@/components/ui/separator";
import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";

export default function Footer() {

    const currentYear = new Date().getFullYear();

    const quickLinks = [
        {name: "Home", href: "/"},
        {name: "About", href: "/about"},
        {name: "Services", href: "/services"},
        {name: "Contact", href: "/contact"},
        {name: "Blog", href: "/blogs"},
    ];

    const blogLinks = [
        {name: "Blog", href: "/blog"},
        {name: "Blog Post", href: "/blog/blog-post"},
    ];

    const supportLinks = [
        {name: "Phone", href: "tel:" + process.env.NEXT_PUBLIC_CONTACT_PHONE},
        {name: "Email", href: `mailto${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`},
    ];
    const socialMediaLinks = [
        {
            name: "Facebook",
            href:  process.env.NEXT_PUBLIC_FACEBOOK_LINK || "https://www.facebook.com/profile.php?id=61568374244318",
            icon: Facebook,
        },
        {
            name: "Instagram",
            href: process.env.NEXT_PUBLIC_INSTAGRAM_LINK || "https://www.instagram.com",
            icon: Instagram,
        },
        {
            name: "Mail",
            href: `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || ""}`,
            icon: Mail,
        },
    ];

    return (
        <footer className="bg-black text-white font-sans w-full">
            {/* Top Section */}
            <div
                className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:flex lg:justify-between lg:items-start lg:gap-10">
                {/* Logo & Description */}
                <div className="mb-8 max-w-sm lg:mb-0">
                    <div className="flex items-center gap-2 mb-4">
                        <Image
                            src="/logo.png"
                            alt="Hitayu Clinic Logo"
                            width={40}
                            height={40}
                            className="object-contain"
                        />
                        <span className="text-xl font-semibold">Hitayu Clinic</span>
                    </div>
                    <p className="text-sm  max-w-md text-gray-300">
                        We design and build with purpose, delivering reliable solutions that shape spaces and support
                        long-term success.
                    </p>
                </div>

                {/* Link Sections */}
                <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-3 text-lg font-semibold">Quick Links</h3>
                        <nav aria-label="Quick Links">
                            <ul className="space-y-2 text-sm text-gray-300">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-white transition-colors duration-200"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Blog Links */}
                    <div>
                        <h3 className="mb-3 text-lg font-semibold">Blog</h3>
                        <nav aria-label="Blog Links">
                            <ul className="space-y-2 text-sm text-gray-300">
                                {blogLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-white transition-colors duration-200"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="mb-3 text-lg font-semibold">Support</h3>
                        <nav aria-label="Support Links">
                            <ul className="space-y-2 text-sm text-gray-300">
                                {supportLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-white transition-colors duration-200"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Newsletter & Social */}
                    <div className="md:col-span-2">
                        <h3 className="mb-3 text-lg font-semibold">Stay Updated</h3>
                        <div className="mb-4 flex space-x-4">
                            {socialMediaLinks.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.href}
                                    aria-label={`Follow us on ${item.name}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <item.icon className="text-gray-300 hover:text-white transition-colors"/>
                                </a>
                            ))}

                        </div>
                        <form className="flex flex-col gap-2" aria-label="Newsletter Subscription">
                            <Label htmlFor="email" className="sr-only">
                                Email address
                            </Label>
                            <div className="flex items-center ">
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 bg-gray-900 border border-gray-600 rounded-r-none text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                                />
                                <Button
                                    type="submit"
                                    className="bg-appColor rounded-l-none text-white hover:bg-appColor/90 transition-colors duration-200"
                                >
                                    Subscribe
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <Separator className="my-8 bg-gray-700"/>

            {/* Bottom Footer */}
            <div
                className="mx-auto max-w-screen-xl px-4 py-6 flex flex-col items-center text-sm text-gray-400 sm:flex-row sm:justify-between">
                <p>© {currentYear} Hitayu Clinic. All Rights Reserved.</p>
                <div className="flex gap-2">
                    <Link href="/privacy-policy" className="hover:underline">
                        Privacy Policy
                    </Link>
                    <span>|</span>
                    <Link href="/terms-conditons" className="hover:underline">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </footer>
    );
}
