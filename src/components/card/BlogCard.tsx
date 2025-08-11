import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Blog } from "@/types/__types";
import { format } from "date-fns";
import Link from "next/link";

type BlogCardProps = {
  blog: Blog;
};

export function BlogCard({ blog }: BlogCardProps) {
  const formattedDate = format(
    new Date(blog.created_at ?? Date.now()),
    "d MMM yyyy"
  );

  return (
    <Card
      className={cn(
        "w-full h-[380px] max-w-sm py-0 gap-2 mx-auto overflow-hidden group cursor-pointer",
        "hover:shadow-lg transition-shadow duration-300 hover:drop-shadow-2xl"
      )}
    >
      <Link
        href={`/blogs/${blog.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`Read more about ${blog.title}`}
      />
      <div className="relative h-60 w-full">
        <Image
          src={
            typeof blog.photos?.[0] === "string"
              ? blog.photos[0]
              : blog.photos?.[0]?.url || "/blog.jpg"
          }
          alt={blog.title}
          width={500}
          height={300}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="px-4">
        <span className="text-appColor font-medium text-sm font-lato">
          {formattedDate}
        </span>
      </CardHeader>

      <CardContent className="pt-0 px-4 pb-2">
        <div className="flex justify-between items-center gap-3 mb-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 font-cormorant capitalize">
            {blog.title}
          </h3>
          <div className="bg-secondary rounded-full w-8 h-8 flex justify-center items-center flex-shrink-0 group-hover:bg-primary/10 transition-colors duration-300">
            <ArrowUpRight className="w-5 h-5 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
        <CardDescription className="text-sm text-muted-foreground leading-relaxed line-clamp-2 font-lato">
          {blog.content}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
