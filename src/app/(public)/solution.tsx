import React from 'react';
import {CircleCheck} from "lucide-react";
import {Separator} from '@/components/ui/separator';
import {Card, CardContent} from '@/components/ui/card';
import Image from "next/image";

export default function Solution() {
    const listSolution = [
        'Expert Ayurvedic treatment for Piles, Fistula & Fissure',
        'Personalized care focused on long-term wellness',
        'Natural healing through Ksharsutra & panchakarma'
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row justify-center items-center gap-8">
                {/* Image Section */}
                <div className="w-full lg:w-2/5 relative">
                    <div className="relative z-10">
                        {/* Background decorative elements */}
                        <div className="absolute -top-4 -left-4 w-24 h-44 bg-slate-800 rounded-sm z-0"></div>


                        {/* Main Image Container */}
                        <Card className="relative z-10 ml-16 shadow-xl border-0 py-0 ">

                            <Image src={'/home2.png'} alt={' Hitayu Clinic'}
                                   width={500} height={500} className="w-full h-auto object-cover"/>

                        </Card>

                        {/* Stats Card */}
                        <Card
                            className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 z-30 bg-green-600 border-0">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex gap-1">
                                        <div
                                            className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                            <span className="text-xs">🌱</span>
                                        </div>
                                        <div
                                            className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                            <span className="text-xs">🌱</span>
                                        </div>
                                    </div>
                                    <Separator orientation="vertical" className="h-12 w-3 bg-gray-200"/>
                                    <div className="text-white">
                                        <h3 className="text-2xl font-bold leading-tight">
                                            1000+
                                        </h3>
                                        <p className="text-sm font-medium">Patients</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-3/5 flex flex-col items-start justify-start gap-4 mt-8 lg:mt-0">
                    <div className="space-y-2">
                        <span className="text-sm font-medium text-slate-600 uppercase tracking-wide">
                            Pure Herbal Treatment Solutions
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 leading-tight">
                            Pure Herbal Treatment Solutions
                        </h2>
                        <span className="text-xl font-semibold text-green-600">
                            Authentic Ayurvedic Healing
                        </span>
                    </div>

                    <p className="text-slate-600 leading-relaxed max-w-2xl">
                        Authentic Ayurvedic Healing refers to the use of traditional, time-tested Ayurvedic
                        principles and natural therapies to treat the root cause of illness—balancing the body,
                        mind, and spirit through herbal medicine.
                    </p>

                    <ul className="space-y-3 mt-6">
                        {listSolution.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CircleCheck className="text-green-600 flex-shrink-0 mt-0.5" size={20}/>
                                <span className="text-slate-700 font-medium leading-relaxed">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}