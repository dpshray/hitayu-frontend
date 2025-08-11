import { Metadata } from 'next'
import AppointmentPage from './appointment'


export const metadata: Metadata = {
    title : "Appointment",
    description : "Dedicated to restoring health and harmony through the age-old wisdom of Ayurveda",

    //opengraph metadata for about page 
    openGraph: {
        title: "Appointment | Hitayu Clinic",
        description: "Book your personalized Ayurvedic consultation at Hitayu Clinic in Bharatpur, Chitwan.",
        url: "https://www.hitayuclinic.com/appointment",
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
        title: "Appointment | Hitayu Clinic",
        description: "Book your personalized Ayurvedic consultation at Hitayu Clinic in Bharatpur, Chitwan.",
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

export default function Appointment() {
    return (
        <AppointmentPage />
    )
}