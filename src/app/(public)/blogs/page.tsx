import { Metadata } from "next";
import BlogsPage from "./Blog";

export const metadata: Metadata = {
    title : "Blogs",
    description : "Explore the Hitayu Clinic blog for insights into Ayurveda, natural healing, and holistic wellness.",

    //opengraph metadata for about page 
    openGraph: {
        title: "Blogs | Hitayu Clinic",
        description: "Explore the Hitayu Clinic blog for insights into Ayurveda, natural healing, and holistic wellness.",
        url: "https://www.hitayuclinic.com/blogs",
        images: [
            {
                url: "/blog.png",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Blogs | Hitayu Clinic",
        description: "Explore the Hitayu Clinic blog for insights into Ayurveda, natural healing, and holistic wellness.",
        images: [
            {
                url: "/blog.png",
                width: 1200,
                height: 630,
                alt: "Hitayu Clinic"
            }
        ]
    }
}

export default function Blogs() {
    return(
        <BlogsPage />
    )}