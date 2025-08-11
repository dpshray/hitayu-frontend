import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import { Toaster } from "sonner";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hitayuclinic.com"),
  title: {
    default: "Hitayau Ayurvedic Clinic | Holistic Healing in Bharatpur",
    template: "%s | Hitayau Ayurvedic Clinic",
  },
  description: " Hitayu Ayurvedic Clinic - Your Health, Our Priority",
  keywords: [
    "Ayurveda Clinic Bhadrapur",
    "Ayurvedic Treatment Nepal",
    "Panchakarma Therapy",
    "Holistic Healing",
    "Natural Medicine",
    "Herbal Remedies",
    "Ayurvedic Doctor Bhadrapur",
    "Stress Relief Ayurveda",
    "Digestive Health Ayurveda",
    "Chronic Pain Management Ayurveda",
    "Weight Management Ayurveda",
    "Yoga & Meditation",
    "Traditional Nepali Medicine",
    "Wellness Center Bhadrapur",
    "Immunity Boosting Ayurveda",
  ],
  openGraph: {
    url: "https://www.hitayuclinic.com",
    type: "website",
    title: "Hitayu Clinic",
    description:
      "hitayuclinic.com - Discover Hitayu Clinic in Bharatpur, Chitwan, your trusted destination for authentic Ayurvedic treatments. We specialize in Panchakarma, Ksharsutra therapy, and natural solutions for Piles, Fistula, Fissure, and pain management. Experience holistic healing with personalized care",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "hitayu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hitayu Clinic",
    description:
      "Discover Hitayu Clinic in Bharatpur, Chitwan, your trusted destination for authentic Ayurvedic treatments. We specialize in Panchakarma, Ksharsutra therapy, and natural solutions for Piles, Fistula, Fissure, and pain management. Experience holistic healing with personalized care",
    creator: "@dworklabs",
    site: "dworklabs.com",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "hitayu",
      },
    ],
  },
  alternates: {
    canonical: "https://hitayuclinic.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google tag manager script */}
        <Script id="gtm-script-head" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TFFTZTPS')`}
          ;
        </Script>
        {/* Google Site Verification for google analytics */}
        <meta
          name="google-site-verification"
          content="Pg6NQcHv9Mzx-GZ1SEGrm1eKPA9Y9cQR2PSmd5IOHsM"
        />
      </head>
      <body className={` antialiased`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TFFTZTPS"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <Toaster position={"bottom-right"} />
        {children}
      </body>
    </html>
  );
}
