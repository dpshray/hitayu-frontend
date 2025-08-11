"use client";
import { BannerSection } from "@/components/BannerSection";
import Image from "next/image";
import { Droplets, Heart, Plus, Target } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { chunkArray, cn } from "@/lib/utils";
import React from "react";
import { useRouter } from "next/navigation";
import { ServiceCardProps } from "@/types/__types";
import {Button} from "@/components/ui/button";

function ServicesCard({ icon: Icon, title, description, className, link }: ServiceCardProps) {
    const router = useRouter();

    return (
        <Card
            className={cn(
                'group py-0 gap-2 bg-transparent overflow-hidden border-0 transition-shadow duration-300 hover:shadow-lg w-full max-w-[300px] flex-shrink-0 snap-center',
                'hover:drop-shadow-2xl hover:cursor-pointer',
                className
            )}
            onClick={() => link && router.push(link)}
        >
            <CardContent className="relative p-2 text-center">
                <div className="mb-3 flex justify-center">
                    <div className="p-4 rounded-full bg-transparent text-white">
                        {typeof Icon === 'string' ? (
                            <Image src={Icon} alt={title} className="w-8 h-8" width={50} height={50} />
                        ) : (
                            <Icon className="w-8 h-8" />
                        )}
                    </div>
                </div>

                <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-amber-100 transition-colors duration-300">
                    {title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {description}
                </p>
                <Button
                    variant="link"
                    className="mt-4 text-amber-100 hover:text-white transition-colors duration-300"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (link) router.push(link);
                    }}
                >
                    Read More
                </Button>
            </CardContent>
        </Card>
    );
}

export default function ServicesPage() {
    const services = [
        {
            id: 1,
            icon: Heart,
            title: "Pharmacy",
            description: "Experience genuine Ayurvedic treatments rooted in centuries of tradition",
            link: '/pharmacy',
        },
        {
            id: 2,
            icon: Plus,
            title: "Daily OPD Service",
            description: "Experience genuine Ayurvedic treatments rooted in centuries of tradition",
            link: '/daily-opd-services',
        },
        {
            id: 3,
            icon: Droplets,
            title: "Ksharsutra Treatment",
            description: "Experience genuine Ayurvedic treatments rooted in centuries of tradition",
            link: '/ksharsutra-treatment',
        },
        {
            id: 4,
            icon: Target,
            title: "Panchakarma",
            description: "Experience genuine Ayurvedic treatments rooted in centuries of tradition",
            link: '/panchakarma',
        },
        {
            id: 5,
            icon: Heart,
            title: "Suvarna Prashan",
            description: "Experience genuine Ayurvedic treatments rooted in centuries of tradition",
            link: '/suwarna-prashan',
        }
    ];

    const rows = chunkArray(services, 3);

    return (
        <div className="w-full ">
            <BannerSection
                title="Services"
                description="services"
                imageSrc="/services.jpg"
            />

            <div className="container mx-auto px-4 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between my-10 ">
                <h2 className="font-cormorant text-secondaryText text-xl md:text-3xl font-semibold max-w-xl">
                    Experience Natural Healing for Body, Mind, and Spirit
                </h2>
                <p className="font-lato text-base font-normal text-secondaryText max-w-2xl">
                    Each treatment at Hitayu Ayurveda Clinic is thoughtfully personalized to restore inner balance,
                    support natural healing, and elevate your overall well-being—helping you live a healthier, more
                    vibrant life the Ayurvedic way.
                </p>
            </div>

            <div className=" hidden md:block max-w-7xl container mx-auto px-4 my-10 md:my-12 ">
                <div className="relative h-auto md:min-h-[90vh] w-full rounded-xl">
                    <Image
                        src="/services2.jpg"
                        alt="Services"
                        width={1920}
                        height={1080}
                        className="w-full h-full object-cover rounded-xl"
                    />

                    <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center text-white w-full ">
                        <div className="flex flex-col items-center justify-center gap-2 mb-6  ">
                            <p className="font-lato text-base font-medium">
                                Our Services
                            </p>
                            <h2 className="font-cormorant text-2xl md:text-4xl font-semibold text-center">
                                The Ultimate Ayurvedic Wellness Experience
                            </h2>

                            <div className=" flex flex-col gap-1 w-full">
                                {rows.map((row, index) => (
                                    <div
                                        key={index}
                                        className={cn(
                                            row.length === 2
                                                ? "flex overflow-x-auto gap-4 px-2 hide-scrollbar snap-x snap-mandatory sm:justify-center"
                                                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center"
                                        )}
                                    >
                                        {row.map(({ id, icon, title, description, link }) => (
                                            <ServicesCard
                                                key={id}
                                                icon={icon}
                                                title={title}
                                                description={description}
                                                className="hover:border-b-4 border-amber-100"
                                                link={`/services${link}`}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={'block md:hidden'}>
                <div className="flex flex-col items-center justify-center gap-2 mb-6  ">
                    <p className="font-lato text-base font-medium">
                        Our Services
                    </p>
                    <h2 className="font-cormorant text-2xl md:text-4xl font-semibold text-center">
                        The Ultimate Ayurvedic Wellness Experience
                    </h2>

                    <div className={' grid grid-cols-1   gap-6 place-items-center'}>
                        {services.map(({ id, icon, title, description, link }) => (
                            <ServicesCard

                                key={id}
                                icon={icon}
                                title={title}
                                description={description}
                                className="hover:border-b-4 border-amber-100 bg-black/90"
                                link={`/services${link}`}
                            />
                        ))}

                    </div>

                </div>
            </div>
        </div>
    );
}
