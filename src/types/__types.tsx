export type ServiceCardProps = {
    id?: number;
    className?: string;
    icon: React.ReactNode | string | any;
    title: string;
    description: string;
    link?: string;
}

export type Blog = {
    id: string;
    title: string;
    content: string;
    slug: string;
    photos: { url: string }[] | string[]
    created_at?: Date;
    author?: string;
};