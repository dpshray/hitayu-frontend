'use client';
import {BannerSection} from "@/components/BannerSection";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Textarea} from "@/components/ui/textarea";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import * as Yup from "yup";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import {useState} from "react";
import {toast} from "sonner";
import allService from "@/service/Service";

type FormValues = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
};

const contactSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required").min(10, "Phone number must be at least 10 digits").matches(/^\d+$/, "Phone number must contain only digits"),
    message: Yup.string().required("Message is required"),
});

const contactDetails = [
    {
        title: "Visit Us",
        description: "Opposite Chitwan Medical College, Bharatpur-10, Chitwan, Nepal",
    },
    {
        title: "Call Us",
        description: "+977-984-4028714",
    },
    {
        title: "Clinic Hours",
        description: "Sunday – Friday: 9:00 AM to 5:00 PM | Saturday: Closed",
    },
    {
        title: "Email Us",
        description: "mithilasmarika@gmail.com",
    },
];

function ContactCard({title, description}: { title: string; description: string }) {
    return (
        <div className="flex flex-col gap-1">
            <h2 className="font-cormorant text-xl md:text-2xl font-semibold text-white">{title}</h2>
            <p className="text-sm text-white/80">{description}</p>
        </div>
    );
}

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: {errors},
        reset,
    } = useForm<FormValues>({
        resolver: yupResolver(contactSchema),
    });

    const onSubmit = async (data: FormValues) => {
        setLoading(true);
        setError(null);
        try {
            const payload = {
                name: `${data.firstName} ${data.lastName}`,
                phone: data.phone,
                email: data.email,
                message: data.message,
            };
            console.log('Formatted Data:', payload);
            const response = await allService.addContact(payload);
            if (response) {
                reset();
                toast.success('Form submitted successfully!');
            }
        } catch (error) {
            toast.error('Error submitting form. Please try again later.');
            console.error('Form submission error:', error);
        } finally {
            setLoading(false);
            if (error) {
                setError('There was an error processing your request. Please try again later.');
            }
        }
    };

    return (
        <section id="contact" className="bg-white">
            <BannerSection title="Contact" description="Get in Touch" imageSrc="/blog.jpg"/>

            <div className="relative z-10 max-w-4xl mx-auto -mt-20 p-6 bg-white rounded-xl shadow-lg">
                <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">Contact Us</h2>
                <p className="text-center font-mulish text-gray-600 mb-8">
                    We would love to hear from you! Please fill out the form below and we will get back to you as
                    soon
                    as possible.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className={'space-y-2'}>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" {...register("firstName")} placeholder="First Name"/>
                        {errors.firstName &&
                            <p className="text-sm text-red-600 mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div className={'space-y-2'}>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" {...register("lastName")} placeholder="Last Name"/>
                        {errors.lastName && <p className="text-sm text-red-600 mt-1">{errors.lastName.message}</p>}
                    </div>
                    <div className={'space-y-2'}>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" {...register("email")} placeholder="Your Email"/>
                        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
                    </div>
                    <div className={'space-y-2'}>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" {...register("phone")} placeholder="Your Phone Number"/>
                        {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>}
                    </div>
                    <div className="col-span-1 md:col-span-2 space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" {...register("message")} placeholder="Your Message"
                                  className="h-32"/>
                        {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>}
                    </div>
                    <div className="col-span-1 md:col-span-2">
                        <Button
                            type="submit"
                            className={cn(
                                "w-full bg-appColor text-white hover:bg-appColor/90 transition-colors duration-200",
                                'cursor-pointer'
                            )}
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </Button>
                    </div>
                </form>
            </div>

            {/* Map Section */}
            <div className="relative mt-20 w-full h-[400px] md:h-[450px]">
                {/* Google Map */}
                <iframe
                    src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hitayu Ayurveda Clinic Location"
                />
                <div className="absolute inset-0 bg-black/60" aria-hidden="true"/>

                {/* Overlay Content */}
                <div className="absolute inset-0 flex items-center justify-center px-4 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
                        {contactDetails.map((detail, index) => (
                            <ContactCard
                                key={index}
                                title={detail.title}
                                description={detail.description}
                            />
                        ))}
                    </div>
                </div>
            </div>


        </section>
    );
}
