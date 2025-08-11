import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

import { Metadata } from 'next'

const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+977-9800000000'
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@hitayuclinic.com'

export const metadata: Metadata = {
    title : "Privacy Policy",
    description: "Learn how Hitayu Clinic protects your personal information. Our Privacy Policy details data collection, usage, and your rights, ensuring your privacy is our top priority.",

    //opengraph metadata for contact page 
    openGraph: {
        title: "Privacy Policy | Hitayu Clinic",
        description: "Learn how Hitayu Clinic protects your personal information. Our Privacy Policy details data collection, usage, and your rights, ensuring your privacy is our top priority.",
        url: "https://www.hitayuclinic.com/privacy-policy",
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
        title: "Privacy Policy | Hitayu Clinic",
        description: "Learn how Hitayu Clinic protects your personal information. Our Privacy Policy details data collection, usage, and your rights, ensuring your privacy is our top priority.",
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

export default function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl sm:text-4xl font-bold font-cormorant text-[#344C31] mb-4">
                Privacy Policy
            </h1>
            <p className="text-gray-700 text-base mb-8 font-lato">
                This Privacy Policy explains how Hitayu Ayurveda Clinic collects, uses, and protects the information you provide when using our services.
            </p>

            <Separator className="mb-6" />

            <div className={cn('space-y-8 text-sm sm:text-base leading-relaxed text-gray-800 font-lato')}>
                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">1. Information We Collect</h2>
                    <p>
                        We collect personal information including your name, phone number, email address, health details, and treatment history. This information is collected when you book appointments, submit forms, or consult with our Ayurvedic doctors.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">2. How We Use Your Information</h2>
                    <p>
                        Your information is used to provide personalized Ayurvedic treatment, manage appointments, communicate with you, and improve our services. We may also use it for internal documentation, research, or legal compliance.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">3. Confidentiality & Data Security</h2>
                    <p>
                        Your health and personal data is confidential and securely stored. We implement standard safeguards to protect against unauthorized access, disclosure, or misuse. Access is limited to authorized clinic personnel only.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">4. Sharing of Information</h2>
                    <p>
                        We do not sell, rent, or share your personal information with third parties unless legally required or with your explicit consent. External labs or pharmacies (if needed) are only provided limited, relevant data.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">5. Cookies & Website Analytics</h2>
                    <p>
                        Our website may use cookies to enhance user experience and collect anonymous analytics (e.g., page views, bounce rate). This helps us understand how visitors interact with our site and improve content accordingly.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">6. Your Rights</h2>
                    <p>
                        You have the right to access, correct, or request deletion of your personal data. For data requests, please email us directly. We respond to all such requests in accordance with applicable Nepali law.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">7. Changes to This Policy</h2>
                    <p>
                        We may update this Privacy Policy from time to time. Changes will be posted on this page with the revised effective date. Continued use of our services implies acceptance of the updated terms.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">8. Contact Us</h2>
                    <p>
                        If you have any questions or concerns about this Privacy Policy, please contact us at:<br />
                        📍 Bharatpur-10, Chitwan, opposite CMC<br />
                        📞 <a href={`tel:${phone}`} className="underline">{phone}</a><br />
                        📧 <a href={`mailto:${email}`} className="underline">{email}</a>
                    </p>
                </div>
            </div>

            <p className="mt-10 text-xs text-gray-500">Last updated on: June 19, 2025</p>
        </div>
    )
}
