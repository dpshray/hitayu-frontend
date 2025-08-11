import { Metadata } from "next";
import ServicesPage from "./services";

export const metadata: Metadata = {
    title : "Services",
    description: "Discover Hitayu Clinic's full range of authentic Ayurvedic services in Bhadrapur, Nepal. From daily OPD and pharmacy to specialized Panchakarma, Ksharsutra treatments, and Suvarna Prashan, we offer holistic healing for your well-being",
    
    //opengr    aph metadata for contact page 
    openGraph: {
        title: "Services | Hitayu Clinic",
        description: "Discover Hitayu Clinic's full range of authentic Ayurvedic services in Bhadrapur, Nepal. From daily OPD and pharmacy to specialized Panchakarma, Ksharsutra treatments, and Suvarna Prashan, we offer holistic healing for your well-being",
        url: "https://www.hitayuclinic.com/services",
        images: [
            {
                url: "/logo.png",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Services | Hitayu Clinic",
        description: "Discover Hitayu Clinic's full range of authentic Ayurvedic services in Bhadrapur, Nepal. From daily OPD and pharmacy to specialized Panchakarma, Ksharsutra treatments, and Suvarna Prashan, we offer holistic healing for your well-being",
        images: [
            {
                url: "/logo.png",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

export default function Services(){
    return(
        <ServicesPage />  
    )
}