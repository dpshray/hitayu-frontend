import { BannerSection } from '@/components/BannerSection';
import {ServicesSection} from "@/components/card/ServicePageCard";

import { Metadata } from 'next';

export const metadata: Metadata = {
    title : "Panchakarma",
    description: "Experience holistic Panchakarma detox therapies at Hitayu Clinic in Bharatpur, Bagmati Province, Nepal. Rejuvenate your body and mind with authentic Ayurvedic purification treatments for deep cleansing and balanced health..",
    
    //opengraph metadata for Panchakarma treatment  page 
    openGraph: {
        title: "Panchakarma Treatment | Hitayu Clinic",
        description: "Experience holistic Panchakarma detox therapies at Hitayu Clinic in Bharatpur, Bagmati Province, Nepal. Rejuvenate your body and mind with authentic Ayurvedic purification treatments for deep cleansing and balanced health.",
        url: "https://www.hitayuclinic.com/servies/panchakarma",
        images: [
            {
                url: "/panchakarma.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Panchakarma Treatment | Hitayu Clinic",
        description: "Experience holistic Panchakarma detox therapies at Hitayu Clinic in Bharatpur, Bagmati Province, Nepal. Rejuvenate your body and mind with authentic Ayurvedic purification treatments for deep cleansing and balanced health.",
        images: [
            {
                url: "/panchakarma.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

const panchakarmaData = {
    image: '/panchakarma.jpg',
    title: 'panchakarma',
    subtitle: 'Ayurveda’s Ultimate Detox & Rejuvenation Therapy',
    description:
        'panchakarma is one of the most powerful and time-tested therapies in Ayurveda—a holistic detoxification and rejuvenation program comprising five core therapeutic procedures designed to eliminate accumulated toxins (Ama) and restore the natural balance of the doshas (Vata, Pitta, Kapha). These procedures work at a deep cellular level to cleanse the body, strengthen immunity, improve digestion, and promote long-lasting health.',
    benefitsHeading: 'The Five panchakarma Therapies Include:',
    benefits: [
        'Vamana (Emesis) - Therapeutic vomiting for cleansing',
        'Virechana (Purgation) - Laxative therapy for detoxification',
        'Basti (Medicated enema) - Purifying treatment for the intestines',
        'Nasya (Nasal cleansing) - Detoxifying through the nasal passages',
        'Raktamokshana (Bloodletting) - Detoxifying through blood purification',
    ],
};

export default function PanchakarmaServices() {
    return (
        <div>
            <BannerSection
                title="Panchakarma"
                description="Ayurveda’s Ultimate Detox & Rejuvenation Therapy"
                imageSrc="/pharmacy-service.jpg"
            />
            <div className={'w-full my-8 md:my-16'}>
            <ServicesSection {...panchakarmaData} />
            </div>
        </div>
    );
}
