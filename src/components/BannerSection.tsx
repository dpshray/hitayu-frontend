import { cn } from "@/lib/utils";
import Image from "next/image";

interface BannerSectionProps {
    title: string;
    description: string;
    imageSrc: string;
    className?: string;
}

export const BannerSection = ({
    title,
    description,
    imageSrc = "/blog1.jpg",
    className,
}: BannerSectionProps) => {
    return (
        <div
            className={cn(
                "relative w-full h-[300px] md:h-[400px] overflow-hidden",
                className
            )}
        >
            {/* Background Image */}
            <Image
                src={imageSrc}
                alt={`${title} Banner`}
                fill
                className="object-cover object-center"
                priority
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60 z-10" />

            {/* Content */}
            <div className="absolute inset-0 z-20 flex items-center">
                <div className="max-w-7xl container mx-auto px-4 md:px-8">
                    <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
                        <h1 className="text-white text-3xl md:text-5xl font-bold font-cormorant leading-tight">
                            {title}
                        </h1>
                        <p className="mt-2 text-white text-base md:text-xl font-lato">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
