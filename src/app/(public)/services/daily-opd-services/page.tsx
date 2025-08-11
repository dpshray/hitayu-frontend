import { BannerSection } from '@/components/BannerSection';
import {ServicesSection} from "@/components/card/ServicePageCard";

import { Metadata } from 'next';

export const metadata: Metadata = {
    title : "OPD Services",
    description: "Hitayu Clinic offers daily Ayurvedic OPD services in Bharatpur, Nepal. Consult with our doctors for comprehensive health assessments and traditional herbal treatment recommendations.",
    
    //opengraph metadata for daily opd-services page 
    openGraph: {
        title: "OPD Services | Hitayu Clinic",
        description: "Hitayu Clinic offers daily Ayurvedic OPD services in Bharatpur, Nepal. Consult with our doctors for comprehensive health assessments and traditional herbal treatment recommendations.",
        url: "https://www.hitayuclinic.com/services/daily-opd-services",
        images: [
            {
                url: "/opd.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website" 
    },
    twitter: {
        card: "summary_large_image",
        title: "Daily OPD Services | Hitayu Clinic",
        description: "Hitayu Clinic offers daily Ayurvedic OPD services in Bharatpur, Nepal. Consult with our doctors for comprehensive health assessments and traditional herbal treatment recommendations.",
        images: [
            {
                url: "/opd.jpg",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

const opdData = {
    image: '/opd.jpg',
    title: 'Daily OPD Services',
    subtitle: 'Comprehensive Ayurvedic Consultation',
    description: 'At Hitayu Ayurveda Clinic, our Daily Outpatient Department (OPD) service is designed to provide patients with timely, personalized medical care rooted in the wisdom of Ayurveda. Whether you are experiencing digestive discomfort, chronic pain, stress-related issues, or seasonal health concerns, our experienced Ayurvedic doctor will guide you through a holistic healing process. Each consultation involves a detailed assessment of your Prakriti (body constitution) and current health imbalance (Vikriti). This allows us to recommend customized treatment plans including herbal medicines, lifestyle changes, detox therapies like Panchakarma, and dietary guidance tailored to your unique needs.',
    benefitsHeading: 'Why Choose Our OPD Services?',
    benefits: [
        'Personalized Ayurvedic diagnosis',
        'Lifestyle and dietary guidance',
        'Herbal medication support',
    ],
};

export default function DailyOpdServices() {
    return (
        <div>
            <BannerSection
                title="Daily OPD Services"
                description="Authentic Ayurvedic care, rooted in traditions of Ayurveda"
                imageSrc="/opdServices.jpg"
            />
         <div className={'w-full my-8 md:my-16'}>
             <ServicesSection {...opdData} />
         </div>
        </div>
    );
}
