import {BannerSection} from '@/components/BannerSection';
import {ServicesSection} from "@/components/card/ServicePageCard";

import { Metadata } from 'next';

const data = {
    image: '/suwarna-prashan.jpg',
    title: 'Suwarna Prashan',
    subtitle: 'Boost Your Child’s Immunity the Ayurvedic Way',
    description:
        'Suwarna Prashan is a time-tested Ayurvedic immunization and wellness ritual specially designed for children aged 0 to 16 years. Administered on the auspicious day of Pushya Nakshatra (which occurs once every month), this sacred formulation is a blend of Suwarna Bhasma (purified gold ash), medicated ghee, and herbs that support overall growth and development.',
    benefitsHeading: 'Benefits of Suwarna Prashan',
    benefits: [
        'Enhances brain function',
        'Strengthens immunity',
        'Improves appetite and digestion',
        'Promotes physical and mental growth',
    ],
};


export const metadata: Metadata = {
    title : "Suwarna-Prashan",
    description: "Provide natural protection with Suwarna Prashan at Hitayu Clinic, Bharatpur, Bagmati Province. This traditional Ayurvedic immunization enhances children's immunity, digestion, and promotes both mental and physical development.",
    
    //opengraph metadata for Suwarna Prashan page 
    openGraph: {
        title: "Suwarna Prashan | Hitayu Clinic",
        description: "Provide natural protection with Suwarna Prashan at Hitayu Clinic, Bhadrapur, Nepal. This traditional Ayurvedic immunization enhances children's immunity, digestion, and promotes both mental and physical development.",
        url: "https://www.hitayuclinic.com/services/suwarna-prashan",
        images: [
            {
                url: "/suwarna-prashan.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Suwarna Prashan | Hitayu Clinic",
        description: "Provide natural protection with Suwarna Prashan at Hitayu Clinic, Bhadrapur, Nepal. This traditional Ayurvedic immunization enhances children's immunity, digestion, and promotes both mental and physical development.",
        images: [
            {
                url: "/suwarna-prashan.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

export default function SuwarnaPrashan() {
    return (
        <div>
            <BannerSection
                title="Daily OPD Services"
                description="Experience genuine Ayurvedic treatments rooted in centuries of tradition"
                imageSrc="/opdServices.jpg"
            />
            <div className={'w-full my-8 md:my-16'}>
            <ServicesSection {...data}/>
            </div>
        </div>
    );
}
