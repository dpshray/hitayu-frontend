import ContactPage from "./contact";
import { Metadata } from "next";

export const metadata: Metadata = {
    title : "Contact",
    description : "Contact Hitayu Clinic today to discuss your health needs or book an Ayurvedic consultation.",

    //opengraph metadata for contact page 
    openGraph: {
        title: "Contact | Hitayu Clinic",
        description: "Contact Hitayu Clinic today to discuss your health needs or book an Ayurvedic consultation.",
        url: "https://www.hitayuclinic.com/contact",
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
        title: "Contact | Hitayu Clinic",
        description: "Contact Hitayu Clinic today to discuss your health needs or book an Ayurvedic consultation.",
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

export default function Contact() {
    return(
        <ContactPage />
    )
}