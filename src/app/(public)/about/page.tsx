import {BannerSection} from "@/components/BannerSection";
import Image from "next/image";
import {Badge} from "@/components/ui/badge";
import DoctorIntro from "@/components/DoctorIntro";
import {cn} from "@/lib/utils";
import {Separator} from "@/components/ui/separator";
import { Metadata } from "next";

const aboutPoints = [
    "Expert Ayurvedic treatment for Piles, Fistula & Fissure",
    "Personalized care focused on long-term wellness",
    "Natural healing through Ksharsutra & panchakarma",
    "Natural, non-invasive solutions for chronic and lifestyle-related conditions",
    "Customized treatment plans based on individual Prakriti (body constitution)",
];

export const metadata: Metadata = {
    title : "About Us",
    description : "Dedicated to restoring health and harmony through the age-old wisdom of Ayurveda",

    //opengraph metadata for about page 
    openGraph: {
        title: "About Us | Hitayu Clinic",
        description: "Dedicated to restoring health and harmony through the age-old wisdom of Ayurveda",
        url: "https://www.hitayuclinic.com/about",
        images: [
            {
                url: "/about.png",
                width: 1200,
                height: 630,
                alt: "About Hitayu Ayurveda Clinic"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "About Us | Hitayu Clinic",
        description: "Dedicated to restoring health and harmony through the age-old wisdom of Ayurveda",
        images: [
            {
                url: "/about.png",
                width: 1200,
                height: 630,
                alt: "About Hitayu Ayurveda Clinic"
            }
        ]
    }
}

export default function AboutPage() {

    return (
        <div className="flex flex-col">
            <BannerSection title="About Us" description="About Us" imageSrc="/blog.jpg"/>

            <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row gap-8 items-center">
                {/* Image Section */}
                <div className="w-full relative md:w-[40%] h-auto aspect-[4/3] rounded-xl overflow-hidden">
                    <Image
                        src="/about.png"
                        alt="Hitayu Ayurveda Clinic"
                        fill
                        className="object-fit rounded-xl h-full"
                        priority
                    />
                </div>

                {/* Content Section */}
                <div className="w-full md:w-[60%] flex flex-col gap-4">
                    <Badge variant="default" className="self-start bg-appColor/90 text-white text-xs">
                        About Hitayu Ayurveda Clinic
                    </Badge>

                    <h2 className="text-2xl md:text-4xl font-cormorant font-semibold text-secondaryText">
                        About Hitayu Ayurveda Clinic
                    </h2>

                    <p className="text-base font-lato text-secondaryText leading-relaxed text-justify">
                        At Hitayu Ayurveda Clinic, we are dedicated to restoring health and harmony through the age-old
                        wisdom of Ayurveda. Founded with a passion for natural healing, our clinic blends traditional
                        Ayurvedic principles with modern lifestyle understanding. Conveniently located in Bharatpur-10,
                        Chitwan, opposite Chitwan Medical College, we offer trusted Ayurvedic care in a calm,
                        professional
                        setting with personalized attention.
                    </p>

                    <ul className="space-y-2">
                        {aboutPoints.map((point, index) => (
                            <li key={index} className="flex items-start text-base font-medium text-black">
                                <Image
                                    src="/right.svg"
                                    alt="Check icon"
                                    width={20}
                                    height={20}
                                    className="mt-0.5 mr-2 flex-shrink-0"
                                />
                                <span className="font-lato text-justify">{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Doctor Intro */}
            <div className="flex flex-col gap-4 max-w-7xl container px-4 md:px-8 mx-auto  py-12 space-y-4">
                <DoctorIntro 
                    name={'Raj Kumar Sah, B.A.M.S.'}
                    description={'Dr. Raj Kumar Sah is a highly experienced Ayurveda physician with over a decade of clinical practice. He holds a Bachelor of Ayurvedic Medicine and Surgery (B.A.M.S.) degree from the Institute of Ayurveda, Nepal Sanskrit University (IOA, NSU). Throughout his career, Dr. Sah has successfully treated thousands of patients, gaining a reputation for his compassionate care and effective therapies. He specializes in the management of anorectal disorders, including piles (hemorrhoids), fistula-in-ano, and anal fissure, with a strong command of Ksharsutra therapy—a time-tested Ayurvedic surgical technique. Dr. Sah received specialized training in Ksharsutra from the National Ayurveda Research and Training Centre in Kirtipur, Nepal, enhancing his expertise in non-invasive and minimally invasive treatments for these conditions. His commitment to traditional Ayurvedic principles, combined with years of hands-on clinical experience, makes him a trusted practitioner in the field of integrative and holistic anorectal care.'}
                    qualification="Ayurveda Physician | Specialist in Ksharsutra Treatment"
                    image="/DrRajKumarSah.jpeg"
                />
                <DoctorIntro 
                    reverse name={'Astha Ray, B.A.M.S.'}
                    description={'Dr. Astha Ray is a distinguished Ayurveda physician with over 8 years of dedicated clinical experience. A gold medalist in Bachelor of Ayurvedic Medicine and Surgery (B.A.M.S.) from the Institute of Ayurveda, Nepal Sanskrit University (IOA, NSU), she has built a strong reputation for her expertise and compassionate patient care. Dr. Ray specializes in gynecological health, with a proven track record in managing conditions such as infertility, menstrual disorders, and other female reproductive health issues through classical Ayurvedic therapies and holistic approaches. Her in-depth knowledge and personalized treatment plans have helped thousands of women restore their health and well-being. She has previously served at the well-regarded Ayurveda Hospitals, working across multiple locations in Nepal, including Kathmandu and Itahari, where she gained valuable experience in treating a wide range of patients and complex gynecological cases. Dr. Ray’s dedication to women’s health, combined with her academic excellence and clinical acumen, positions her as a trusted and accomplished practitioner in the field of Ayurvedic gynecology.'}
                    qualification="Gold Medalist | Ayurveda Physician| Specialist in Gynecology practice"
                    image="/DrAsthaRay.jpeg"
                />
                <DoctorIntro 
                    name={'Amit Kumar Karna, B.A.M.S., M.D. (RSBK, Ayurveda)'}
                    description={'Dr. Amit Kumar Karna is a highly accomplished Ayurvedic physician with over 10 years of clinical experience in delivering evidence-based holistic care. He earned his Bachelor of Ayurvedic Medicine and Surgery (B.A.M.S.) with a Gold Medal from the Institute of Ayurveda, Nepal Sanskrit University (IOA, NSU), and pursued his M.D. in Rasashastra and Bhaishajya Kalpana (RSBK) from Rajiv Gandhi University of Health Sciences (RGUHS), India—one of the leading Ayurvedic institutions in South Asia. Dr. Karna has treated thousands of patients over the years, with a strong focus on lifestyle disorders such as diabetes mellitus (DM), hypertension (HTN), thyroid dysfunctions, as well as dermatological, orthopedic, and neurological conditions. He is also well-versed in Panchakarma therapy, applying its principles effectively to support detoxification and long-term wellness. He has served as an Assistant Professor at the Central Ayurveda Campus, Beljhundi, Dang, contributing to academic advancement and mentoring the next generation of Ayurvedic professionals. In addition, he has authored numerous research articles published in national and international journals, reflecting his dedication to scientific inquiry and the modernization of Ayurveda. Currently, Dr. Karna serves as a Consultant "Bheshaj Bigya" at the Ayurveda Aushadhi Utpadan Kendra, Chitwan, a government initiative under the Ministry of Health, Bagmati Province, where he contributes to quality assurance and standardization in Ayurvedic medicine production. With his blend of clinical excellence, academic contributions, and pharmaceutical insight, Dr. Karna stands out as a versatile and respected figure in the Ayurvedic medical community.'}
                    qualification="Gold Medalist | Consultant Ayurvedic Physician | Panchakarma & Lifestyle Disorders Specialist"
                    image="/DrAmitKumarKarna.jpeg"
                />
            </div>

            {/* About us Banner */}
            <div className="w-full my-6 md:my-12">
                <div className="relative w-full h-96 md:h-[500px] overflow-hidden">
                    <Image src="/about1.jpg" alt="About Us" width={1000} height={1000} className="w-full"/>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="max-w-3xl px-4 md:px-8 flex flex-col gap-4 justify-center text-center">
                            <h2 className="text-3xl md:text-5xl font-cormorant font-bold text-white">
                                Extraordinary medicine for ordinary people.
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="relative h-auto px-4 md:px-8 py-12 max-w-6xl mx-auto rounded-xl shadow-xl">
                    <div className={cn(
                        "absolute -top-8 left-1/2 transform -translate-x-1/2 z-40 w-full  rounded-xl bg-white flex items-center justify-center text-center"
                    )}>
                        <div
                            className="flex flex-col md:flex-row mt-4 items-center justify-center gap-4 w-full max-w-4xl mx-auto">
                            <h4 className="font-cormorant text-lg px-4 md:text-xl font-light  capitalize text-secondaryText text-center">
                                We offer trusted <span>Ayurvedic treatments</span> based on Nepalese healing wisdom and
                                classical Ayurvedic practices — personalized, natural, and effective.
                            </h4>
                            <Separator className="h-10 w-[4px] bg-secondaryText hidden md:block"
                                       orientation="vertical"/>
                            <div className="flex flex-col items-center gap-1">
                                <p className={' text-4xl font-bold text-secondaryText'}>
                                    <span className={'text-6xl font-bold text-secondaryText'}>12k</span>
                                    <span>+</span>
                                </p>
                                <span className="text-secondaryText font-lato text-sm">Happy Patients</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center max-w-6xl mx-auto text-center mb-4 px-4 md:px-8 py-12">
                <div className="flex items-start max-w-5xl">
                    <Image
                        src="/quote.svg"
                        alt="Quote icon"
                        width={80}
                        height={80}
                        className="mr-4 w-20 h-20 flex-shrink-0"
                    />
                    <p className="text-2xl lg:text-3xl font-lato font-medium text-secondaryText text-left">
                        We offer trusted <span className="text-amber-500">Ayurvedic treatments</span> based on Nepalese
                        healing wisdom and classical Ayurvedic practices — personalized, natural, and effective.
                    </p>
                </div>
            </div>


        </div>
    );
}
