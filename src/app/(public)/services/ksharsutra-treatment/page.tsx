import {BannerSection} from '@/components/BannerSection';
import {ServicesSection} from "@/components/card/ServicePageCard";

import { Metadata } from 'next';

export const metadata: Metadata = {
    title : "Ksharsutra Treatment",
    description: "Hitayu Clinic offers specialized Ksharsutra treatment in Bharatpur, Nepal. Learn about this precise Ayurvedic method for conditions like Piles, Fistula, and Fissure, promoting holistic healing.",
    
    //opengraph metadata for ksharsutra treatment  page 
    openGraph: {
        title: "Ksharsutra Treatment | Hitayu Clinic",
        description: "Hitayu Clinic offers specialized Ksharsutra treatment in Bharatpur, Nepal. Learn about this precise Ayurvedic method for conditions like Piles, Fistula, and Fissure, promoting holistic healing",
        url: "https://www.hitayuclinic.com/services/ksharsutra-treatment",
        images: [
            {
                url: "/ksharsutra.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Ksharsutra Treatment | Hitayu Clinic",
        description: "Hitayu Clinic offers specialized Ksharsutra treatment in Bharatpur, Nepal. Learn about this precise Ayurvedic method for conditions like Piles, Fistula, and Fissure, promoting holistic healing",
        images: [
            {
                url: "/ksharsutra.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

const ksharsutraData = {
    image: '/ksharsutra.jpg',
    title: 'Ksharsutra Treatment',
    subtitle: 'Non-Surgical Treatment for Ano-Rectal Diseases',
    description:
        'Ksharsutra is an ancient, scientifically validated Ayurvedic para-surgical technique used primarily for the effective treatment of Piles (Hemorrhoids), Fistula-in-Ano, and Anal Fissures. Unlike conventional surgery, Ksharsutra is a minimally invasive procedure that uses a medicated herbal thread to gradually cut, drain, and heal the affected tissue. The thread is coated with powerful Ayurvedic herbs possessing anti-inflammatory, antibacterial, and tissue-healing properties. It is carefully inserted and tied through the fistulous tract or affected area, promoting continuous healing while preventing infection and recurrence.',
    benefitsHeading: 'Why Choose Ksharsutra?',
    benefits: [
        'No hospitalization required',
        'Minimal pain and bleeding',
        'High success rate',
        'Low recurrence',
    ],
};

export default function Page() {
    return (
        <div>
            <BannerSection
                title="Ksharsutra Treatment"
                description="Non-Surgical Treatment for Ano-Rectal Diseases"
                imageSrc="/pharmacy-service.jpg"
            />
            <div className={'w-full my-8 md:my-16'}>
            <ServicesSection {...ksharsutraData} />
            </div>
        </div>
    );
}
