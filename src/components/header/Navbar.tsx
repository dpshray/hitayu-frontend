'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {ChevronDown, Menu} from 'lucide-react'
import {cn} from '@/lib/utils'

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {Button} from '@/components/ui/button'
import {Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,} from '@/components/ui/sheet'
import {Collapsible, CollapsibleContent, CollapsibleTrigger,} from '@/components/ui/collapsible'
import {useRouter} from "next/navigation";
import {useState} from "react";

interface NavItem {
    label: string
    href: string
    subMenu?: NavItem[]
}

const navItems: NavItem[] = [
    {label: 'Home', href: '/'},
    {
        label: 'Services',
        href: '/services',
        subMenu: [
            {label: 'Daily OPD Services', href: '/services/daily-opd-services'},
            {label: 'Ksharsutra Treatment', href: '/services/ksharsutra-treatment'},
            {label: 'Panchakarma', href: '/services/panchakarma'},
            {label: 'Suwarna Prashan', href: '/services/suwarna-prashan'},
            {label: 'Pharmacy', href: '/services/pharmacy'},
        ],
    },
    {label: 'Blog', href: '/blogs'},
    {label: 'About Us', href: '/about'},
    {label: 'Contact Us', href: '/contact'},
]

function MenuListItem({
    href,
    title,
    description,
}: {
    href: string
    title: string
    description: string
}) {
    return (
        <li>
            <NavigationMenuLink asChild>
                <Link
                    href={href}
                    className={cn(
                        'block space-y-1   rounded-md p-3 transition-colors',
                        'hover:bg-accent hover:text-accent-foreground'
                    )}
                >
                    <div className="text-base font-semibold text-black font-cormorant Capitalize">{title}</div>
                    <p className="text-sm text-secondaryText  line-clamp-2 font-mulish">{description}</p>
                </Link>
            </NavigationMenuLink>
        </li>
    )
}

function MobileNavItem({
    item,
    onItemClick,
}: {
    item: NavItem
    onItemClick: () => void
}) {
    const [isOpen, setIsOpen] = React.useState(false)

    if (!item.subMenu) {
        return (
            <Link
                href={item.href}
                onClick={onItemClick}
                className={cn(
                    'block px-4 py-2 text-base font-medium  rounded-md',
                    'hover:bg-accent hover:text-accent-foreground'
                )}
            >
                {item.label}
            </Link>
        )
    }

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <CollapsibleTrigger
                className={cn(
                    'flex justify-between items-center w-full px-4 py-2 text-base font-medium rounded-md',
                    'hover:bg-accent hover:text-accent-foreground'
                )}
            >
                {item.label}
                <ChevronDown
                    className={cn(
                        'h-4 w-4 transition-transform',
                        isOpen && 'rotate-180'
                    )}
                />
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1 pl-6 mt-2">
                <Link
                    href={item.href}
                    onClick={onItemClick}
                    className={cn(
                        'block text-sm px-3 py-2 rounded-md text-muted-foreground',
                        'hover:bg-accent hover:text-accent-foreground'
                    )}
                >
                    All {item.label}
                </Link>
                {item.subMenu.map((subItem) => (
                    <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={onItemClick}
                        className={cn(
                            'block text-sm px-3 py-2 rounded-md text-muted-foreground',
                            'hover:bg-accent hover:text-accent-foreground'
                        )}
                    >
                        {subItem.label}
                    </Link>
                ))}
            </CollapsibleContent>
        </Collapsible>
    )
}

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const router = useRouter()

    return (
        <nav
            className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto flex h-auto items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2" aria-label="Hitayu Clinic Home">
                    <Image
                        src="/logo.png"
                        alt="Hitayu Clinic Logo"
                        width={40}
                        height={40}
                        className="h-[80px] w-[80px] aspect-square object-cover"
                        priority
                    />
                    <span className="hidden sr-only sm:inline-block font-bold text-lg">Hitayu Clinic</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex lg:items-center lg:space-x-6">
                    <NavigationMenu>
                        <NavigationMenuList>
                            {navItems.map((item) =>
                                item.subMenu ? (
                                    <NavigationMenuItem key={item.label} className={' !border-none'}>
                                        <NavigationMenuTrigger
                                            className={'bg-transparent'}>{item.label}</NavigationMenuTrigger>
                                        <NavigationMenuContent className={'border-white'}>
                                            <ul className="grid gap-3 p-4 md:grid-cols-2 w-[500px] bg-transparent ">
                                                <MenuListItem
                                                    href={item.href}
                                                    title={`All ${item.label}`}
                                                    description={`Explore all our ${item.label.toLowerCase()} services`}
                                                />
                                                {item.subMenu.map((sub) => (
                                                    <MenuListItem
                                                        key={sub.label}
                                                        href={sub.href}
                                                        title={sub.label}
                                                        description={`${sub.label} services and treatments`}
                                                    />
                                                ))}
                                            </ul>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>
                                ) : (
                                    <NavigationMenuItem key={item.label}>
                                        <NavigationMenuLink asChild>
                                            <Link
                                                href={item.href}
                                                className="inline-flex h-9 items-center px-4 text-sm font-medium rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
                                            >
                                                {item.label}
                                            </Link>
                                        </NavigationMenuLink>
                                    </NavigationMenuItem>
                                )
                            )}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex">
                    <Button asChild className="bg-green-600 hover:bg-green-700">
                        <Link href="/appointment">Book Appointment</Link>
                    </Button>
                </div>

                {/* Mobile Menu */}
                <div className="flex items-center lg:hidden space-x-2">
                    <Button asChild size="sm" className="bg-green-600 hover:bg-green-700">
                        <Link href="/appointment">Book Appointment</Link>
                    </Button>
                    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Open menu">
                                <Menu className="h-5 w-5"/>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                            <SheetHeader>
                                <SheetTitle>
                                    <Image
                                        src="/logo.png"
                                        alt="Hitayu Clinic Logo"
                                        width={40}
                                        height={40}
                                        className="h-[60px] w-[60px] aspect-square object-cover mb-2"
                                        onClick={() => {
                                            setIsMobileMenuOpen(!isMobileMenuOpen)
                                            router.push('/')
                                        }}
                                    />
                                </SheetTitle>
                                <SheetDescription>
                                    Explore our services and book appointments easily.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="mt-6 space-y-4">
                                {navItems.map((item) => (
                                    <MobileNavItem
                                        key={item.label}
                                        item={item}
                                        onItemClick={() => setIsMobileMenuOpen(false)}
                                    />
                                ))}
                                <div className="pt-4">
                                    <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                                        <Link href="/appointment" onClick={() => setIsMobileMenuOpen(false)}>
                                            Book An Appointment
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    )
}
