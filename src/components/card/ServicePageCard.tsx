import {Separator} from "@/components/ui/separator";
import Image from "next/image";

type ServicePageCardProps = {
    image: string;
    title: string;
    subtitle?: string;
    description: string;
    benefitsHeading?: string;
    benefits: string[];
};

export  function ServicesSection({
    image,
    title,
    subtitle = "Boost Your Child’s Immunity the Ayurvedic Way",
    description,
    benefitsHeading = "Key Benefits",
    benefits,
}: ServicePageCardProps) {
    return (
        <section className="container max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
                <h2 className="font-cormorant capitalize text-3xl md:text-4xl font-semibold text-primary mb-2">
                    {title}
                </h2>
                <p className="text-base capitalize text-muted-foreground font-light font-cormorant mb-4">
                    {subtitle}
                </p>

                <Separator className="my-4"/>

                <h3 className="text-2xl font-semibold text-primary font-cormorant mb-2">
                    Description
                </h3>
                <p className="text-base font-mulish text-secondaryText leading-relaxed mb-6">
                    {description}
                </p>

                <h3 className="text-xl text-primary font-semibold font-cormorant mb-3">
                    {benefitsHeading}
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm md:text-base font-lato">
                    {benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                    ))}
                </ul>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden ">
                <Image
                    src={image || "/suwarna-prashan.jpg"}
                    alt={`${title} image`}
                    fill
                    className="object-cover"
                    priority
                />
            </div>
        </section>
    );
}
