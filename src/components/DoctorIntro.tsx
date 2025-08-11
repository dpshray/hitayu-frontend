import Image from "next/image";
import {cn} from "@/lib/utils";

type DoctorIntroProps = {
    name: string;
    description?: string;
    reverse?: boolean;
    qualification?: string;
    image?: string
};

export default function DoctorIntro({name, description, reverse, qualification, image}: DoctorIntroProps) {
    return (

        <div className={cn('w-full flex flex-col md:flex-row items-center gap-10',
            reverse && 'md:flex-row-reverse')}>
            {/* Doctor Image */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg shrink-0">
                <Image
                    src={image || "/doctor.png"}
                    alt={`Dr. ${name}`}
                    fill
                    className="object-cover object-top"
                    priority
                />
            </div>

            {/* Doctor Info */}
            <div className="flex-1 flex flex-col gap-2">
                <h2 className="text-2xl md:text-3xl font-cormorant font-semibold text-secondaryText">
                    Dr. {name}
                </h2>
                <span className={'font-lato text-[#000000] text-base font-semibold'}>
                      {qualification ? qualification : 'BAMS, MD (Ayurveda)'}
                </span>
                <p className="text-base font-lato text-secondaryText leading-relaxed text-justify">
                    {description}
                </p>
            </div>
        </div>

    );
}
