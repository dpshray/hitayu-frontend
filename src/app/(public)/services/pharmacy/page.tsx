import { Metadata } from 'next';

import {BannerSection} from '@/components/BannerSection';
import {ServicesSection} from "@/components/card/ServicePageCard";

const pharmacyData = {
    image: '/pharmacy.jpg',
    title: 'Pharmacy',
    subtitle: 'Authentic Ayurvedic Medicines You Can Trust',
    description:
        'At Hitayu Ayurveda Clinic, we maintain a fully-equipped in-house Ayurvedic pharmacy.',
    benefitsHeading: 'Highlights',
    benefits: [
        'Wide range of Ayurvedic medicines',
        'Trusted brands and classical formulations',
        'Dispensed with expert guidance',
    ],
};


export const metadata: Metadata = {
    title : "Pharmacy",
    description: "Experience holistic Panchakarma detox therapies at Hitayu Clinic in Bharatpur, Bagmati Province, Nepal. Rejuvenate your body and mind with authentic Ayurvedic purification treatments for deep cleansing and balanced health..",
    
    //opengraph metadata for Pharmacy page 
    openGraph: {
        title: "Pharmacy | Hitayu Clinic",
        description: "Hitayu Clinic in Bharatpur, Bagmati Province, offers a dedicated Ayurvedic pharmacy. Find a wide range of genuine Ayurvedic herbs and traditional preparations for effective and natural treatments.",
        url: "https://www.hitayuclinic.com/services/pharmacy",
        images: [
            {
                url: "/pharmacy.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Pharmacy | Hitayu Clinic",
        description: "Hitayu Clinic in Bharatpur, Bagmati Province, offers a dedicated Ayurvedic pharmacy. Find a wide range of genuine Ayurvedic herbs and traditional preparations for effective and natural treatments.",
        images: [
            {
                url: "/pharmacy.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

export default function PharmacyServices() {
    return (
        <div>
            <BannerSection
                title="Pharmacy"
                description="Authentic Ayurvedic Medicines You Can Trust"
                imageSrc="/pharmacy-service.jpg"
            />
            <div className={'w-full my-8 md:my-16'}>
            <ServicesSection {...pharmacyData} />
            </div>
        </div>
    );
}
