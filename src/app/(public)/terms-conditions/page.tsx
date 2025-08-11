'use client'

import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+977-9800000000'
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@hitayuclinic.com'

export default function TermsConditions() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-justify">
            <h1 className="text-3xl sm:text-4xl font-bold font-cormorant text-[#344C31] mb-4">
                Terms & Conditions
            </h1>
            <p className="text-gray-700 text-base mb-8 font-lato">
                Welcome to Hitayu Ayurveda Clinic. By accessing or using our services, you agree to the terms outlined below. Please read them carefully.
            </p>

            <Separator className="mb-6" />

            <div className={cn('space-y-8 text-sm sm:text-base leading-relaxed text-gray-800 font-lato')}>
                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">1. Clinic Overview</h2>
                    <p>
                        Hitayu Ayurveda Clinic is a leading Ayurvedic healthcare center located at Bharatpur-10, Chitwan, opposite Chitwan Medical College. We specialize in holistic Ayurvedic treatment for conditions such as Piles, Fistula, Fissure, and other chronic disorders. Our approach is natural, personalized, and based on centuries-old Ayurvedic principles.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">2. Appointment & Consultation</h2>
                    <p>
                        All consultations are conducted by certified Ayurvedic doctors. Appointments can be scheduled online, by phone, or in person. We reserve the right to reschedule or cancel appointments in case of emergencies or operational issues.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">3. Privacy & Patient Information</h2>
                    <p>
                        We collect and store personal information as per the Health Data Protection guidelines of Nepal. Your data is kept confidential and used solely for medical and communication purposes. We never sell or share patient data with third parties without consent.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">4. Treatment & Results Disclaimer</h2>
                    <p>
                        Ayurvedic treatments vary by individual constitution and condition. While many patients experience significant relief, we do not guarantee specific outcomes. Consistency and adherence to prescribed treatments and diet are crucial for effectiveness.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">5. Payment & Refunds</h2>
                    <p>
                        All payments for consultations, therapies, and medicines must be made in full at the time of service. In general, we do not offer refunds once treatments begin, unless medically justified and approved by clinic management.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">6. Intellectual Property</h2>
                    <p>
                        All content on our website (text, images, logos, graphics) is the property of Hitayu Ayurveda Clinic. Reproduction, distribution, or commercial use without permission is strictly prohibited.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">7. Limitation of Liability</h2>
                    <p>
                        Hitayu Ayurveda Clinic and its staff shall not be held liable for any indirect, incidental, or consequential damages arising from the use or inability to use our services.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">8. Governing Law</h2>
                    <p>
                        These terms are governed by the laws of Nepal. Any disputes arising from clinic services shall fall under the jurisdiction of the Bharatpur Court, Chitwan.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-[#6D8C54] mb-2">9. Contact</h2>
                    <p>
                        For any questions regarding these terms, you can contact us at:<br />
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
