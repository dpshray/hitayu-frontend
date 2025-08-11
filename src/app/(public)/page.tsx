"use client";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type SolutionCardProps = {
  className?: string;
  title?: string;
  description?: string;
  image?: string;
  link: string;
};

function SolutionCard({
  className,
  title,
  description,
  image,
  link = "/services",
}: SolutionCardProps) {
  return (
    <Card
      className={cn(
        "w-full h-[300px] bg-gray-100 gap-2 shadow-md rounded-2xl !py-0 overflow-hidden transition-shadow duration-300 hover:shadow-lg flex flex-col",
        className
      )}
    >
      <CardContent className="flex-1 flex flex-col items-center text-center p-4 space-y-4">
        <div className="w-20 h-20">
          <Image
            src={image || "/logo.png"}
            alt={title || "Solution Image"}
            width={80}
            height={80}
            className="w-full h-full object-contain"
            priority
          />
        </div>
        <h3 className="font-cormorant text-2xl font-bold text-gray-900">
          {title}
        </h3>
        <p className="text-sm text-center text-gray-600 leading-relaxed">
          {description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-center">
        <Button asChild variant="link">
          <Link
            href={link}
            aria-label={`Read more about ${title}`}
            className="text-appColor hover:underline"
          >
            Read More about {title}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

const services = [
  {
    title: "Experienced Ayurvedic doctors",
    description:
      "Caring professionals with years of experience in Ayurvedic treatments.",
    image: "/logo.png",
  },
  {
    title: "Natural Herbal Treatments",
    description:
      "Traditional remedies using pure herbs and natural ingredients for holistic healing.",
    image: "/logo.png",
  },
  {
    title: "Personalized Care Plans",
    description:
      "Customized treatment approaches based on individual constitution and health needs.",
    image: "/logo.png",
  },
];

const solutions = [
  {
    title: " Panchakarma Detox",
    description:
      "A holistic detoxification and rejuvenation program comprising five core therapeutic procedures",
    image: "/panch.png",
    link: "/services/panchakarma",
  },
  {
    title: "Ksharsutra Treatment",
    description:
      "Effective Ayurvedic treatment for Piles, Fistula & Fissure using a non-surgical method.",
    image: "/ksharsutra-therapy.png",
    link: "/services/ksharsutra-treatment",
  },
  {
    title: "Daily OPD Services",
    description:
      "Hitayu Ayurvedic Clinic OPD offers daily personalized Ayurvedic care for patients.",
    image: "/opd-image.png",
    link: "/services/daily-opd-services",
  },
  {
    title: "Suwarna Prashan",
    description:
      "Suwarna Prashan is a time-tested Ayurvedic immunization and wellness ritual specially designed for children.",
    image: "/suwarna-prashan.png",
    link: "/services/suwarna-prashan",
  },
  {
    title: "Pharmacy",
    description:
      "We maintain a fully-equipped in-house Ayurvedic pharmacy with wide range of herbal medicines.  ",
    image: "/pharmacy.png",
    link: "/services/pharmacy",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Hitayu Clinic",
    image: "https://hitayuclinic.com/logo.png",
    url: "https://hitayuclinic.com",
    telephone: "+977-9800000000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opposite Chitwan Medical College",
      addressLocality: "Bharatpur-10",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
      postalCode: "44207",
    },
    description:
      "At Hitayu Clinic in Bharatpur, Chitwan, our experienced Ayurvedic doctors provide natural herbal treatments and personalized care plans. Specializing in Piles, Fistula, Fissure, pain management, and detoxification through Panchakarma and Ksharsutra therapy.",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],

    hasMap:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.0509277774213!2d84.4293433!3d27.684820799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3994fbe162c59827%3A0x4146190ee266a52a!2sHitayu%20Ayurveda%20Clinic!5e0!3m2!1sen!2snp!4v1750331006629!5m2!1sen!2snp",
    sameAs: [
      "https://www.facebook.com/profile.php?id=61568374244318",
      "https://www.instagram.com/hitayuclinic",
      "https://www.linkedin.com/company/hitayuclinic",
    ],
    servesCuisine: "Ayurvedic",
    areaServed: {
      "@type": "Place",
      name: "Bharatpur, Chitwan, Nepal",
    },
    providesService: [
      {
        "@type": "Service",
        name: "Ayurvedic Consultations",
        description:
          "Personalized care plans with experienced Ayurvedic doctors.",
      },
      {
        "@type": "Service",
        name: "Natural Herbal Treatments",
        description:
          "Traditional remedies using pure herbs and natural ingredients for holistic healing.",
      },
      {
        "@type": "Service",
        name: "Piles Treatment (Non-surgical)",
        description:
          "Effective Ayurvedic treatment for Piles using non-surgical methods like Ksharsutra therapy.",
      },
      {
        "@type": "Service",
        name: "Fistula Treatment (Non-surgical)",
        description:
          "Effective Ayurvedic treatment for Fistula using non-surgical methods like Ksharsutra therapy.",
      },
      {
        "@type": "Service",
        name: "Fissure Treatment (Non-surgical)",
        description:
          "Effective Ayurvedic treatment for Fissure using non-surgical methods like Ksharsutra therapy.",
      },
      {
        "@type": "Service",
        name: "Panchakarma Detox",
        description:
          "Comprehensive detoxification therapies for mind and body rejuvenation.",
      },
      {
        "@type": "Service",
        name: "Ksharsutra Therapy",
        description:
          "Specialized Ayurvedic medicated thread therapy for anorectal conditions.",
      },
      {
        "@type": "Service",
        name: "Pain Management (Ayurvedic)",
        description:
          "Natural pain relief through traditional Ayurvedic therapies and treatments.",
      },
      {
        "@type": "Service",
        name: "Digestive Treatment (Ayurvedic)",
        description:
          "Holistic Ayurvedic solutions for various digestive disorders.",
      },
    ],
  };

  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="home" aria-label="Home Section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative">
        <video
          src="https://res.cloudinary.com/dbvhtgbne/video/upload/v1750330733/the-scientist-doctor-is-making-natural-herb-medici-2023-11-27-05-25-17-utc_ui5xmw.mp4"
          title="Hitayu Clinic Introduction"
          className="w-full h-[60vh] md:h-[80vh] object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-white text-3xl md:text-6xl font-bold mb-4 lg:mb-6">
              Hitayu Ayurveda Clinic - Ayurvedic Treatment for Piles, Fistula & Fissure in Bharatpur
            </h1>
            <p className="text-white text-sm md:text-lg leading-relaxed">
              Located opposite Chitwan Medical College in Bharatpur-10, Chitwan,
              Hitayu Ayurveda Clinic is your trusted destination for authentic
              Ayurvedic care. We specialize in treating a variety of health
              conditions including Piles, Fistula, and Fissure using time-tested
              Ayurvedic methods like Ksharsutra therapy, Panchakarma, and more.
            </p>
            <div className="mt-4 lg:mt-8 flex items-center justify-center bg-transparent gap-4">
              <Button
                variant="outline"
                className={"bg-transparent text-white lg:p-6"}
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
              <Button
                asChild
                variant="default"
                className={"bg-appColor text-white hover:bg-appColor/90 lg:p-6"}
              >
                <Link href="/appointment">Book Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Solutions - Infinite Scroll */}
      <div className="py-8 md:py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold font-cormorant text-gray-900 mb-4">
            Our Specialized Treatments
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our comprehensive range of Ayurvedic treatments designed to
            heal naturally
          </p>
        </div>

        <div
          ref={containerRef}
          className={cn(
            "scroller relative z-20 max-w-7xl mx-auto overflow-hidden",
            "[mask-image:linear-gradient(to_right,transparent_0%,white_15%,white_95%,transparent_100%)]"
          )}
        >
          <div className="flex animate-infinite-scroll gap-4 my-4 md:my-8 hover:[animation-play-state:paused]">
            {/* First set of cards */}
            {solutions.map((solution, index) => (
              <SolutionCard
                key={`first-${index}`}
                title={solution.title}
                description={solution.description}
                image={solution.image}
                link={solution.link}
                className="min-w-[280px] max-w-[280px] flex-shrink-0"
              />
            ))}
            {/* Duplicate set for seamless infinite scroll */}
            {solutions.map((solution, index) => (
              <SolutionCard
                key={`second-${index}`}
                title={solution.title}
                description={solution.description}
                image={solution.image}
                link={solution.link}
                className="min-w-[280px] max-w-[280px] flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Services Banner */}
      <div className="my-12">
        <section
          aria-labelledby="services-heading"
          className="flex flex-col md:flex-row overflow-hidden  shadow-lg bg-white"
        >
          {/* Left Side Image */}
          <div className="relative h-64 md:h-auto md:w-1/2">
            <Image
              src="/hero3.png"
              alt="Hitayu Clinic banner showing Ayurvedic setting"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right Side Content */}
          <div className="bg-[#6D8C54] text-white p-6 sm:p-8 flex flex-col justify-between md:w-1/2">
            <div>
              <Badge
                className="text-xs text-black font-medium font-mulish bg-amber-200"
                aria-label="Service Type Badge"
              >
                Experience Authentic Ayurveda & Herbal Therapy
              </Badge>

              <h2
                id="services-heading"
                className="text-2xl sm:text-3xl font-bold font-cormorant mt-3"
              >
                Providing High Quality Services
              </h2>

              <ul className="mt-5 space-y-5">
                {services.map((service, index) => (
                  <li
                    key={index}
                    className="flex gap-4 items-start"
                    aria-label={`Service: ${service.title}`}
                  >
                    <div className="bg-[#344C31] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-semibold font-mulish text-sm sm:text-base">
                        {service.title}
                      </p>
                      <p className="text-xs sm:text-sm font-lato leading-snug">
                        {service.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              asChild
              variant="link"
              className="text-white mt-6 self-start p-0"
            >
              <Link
                href="/services"
                aria-label="Explore all Ayurvedic services"
              >
                Explore Services
                <ArrowRight className="ml-1 w-4 h-4 inline-block" />
              </Link>
            </Button>
          </div>
        </section>
      </div>

      {/* Video Section */}
      <div className="my-12 max-w-7xl container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center ">
          <div className="space-y-6 lg:px-4">
            <p className="font-medium text-secondaryText font-cormorant text-xl uppercase tracking-widest">
              Our Introduction
            </p>
            <h2 className="text-4xl lg:text-5xl font-light font-cormorant text-secondaryText leading-tight">
              Experience Authentic Ayurveda & Herbal Treatments
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Get a closer look at Hitayu Ayurveda Clinic, where natural healing
              meets expert Ayurvedic care. This video takes you inside our
              clinic in Bharatpur-10, Chitwan, showcasing the serene
              environment, traditional treatment setup, and the therapies we
              offer — from Ksharsutra to Panchakarma.
            </p>
          </div>
          <div className="relative w-full aspect-video overflow-hidden">
            <video
              // src="/video1.mp4"
              src={
                "https://res.cloudinary.com/dbvhtgbne/video/upload/v1750329164/adsa_ddnkd2.mp4"
              }
              title="Hitayu Clinic Walkthrough"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>
      </div>
    </section>
  );
}
