"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Blog } from "@/types/__types";
import blogService from "@/service/blog.service";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundPage, setNotFoundPage] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await blogService.getBlogBySlug(slug as string);
        setBlog(res.data.data);
      } catch (error) {
        setNotFoundPage(true);
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  if (loading) {
    return <p className="text-center text-muted">Loading...</p>;
  }

  if (notFoundPage || !blog) {
    return <p className="text-center text-destructive">Blog not found.</p>;
  }

  const images =
    blog.photos?.length > 0
      ? blog.photos.map((photo) =>
          typeof photo === "string" ? { url: photo } : photo
        )
      : [{ url: "/blog.jpg" }];

  return (
    <div className="container max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/blogs">All Blogs</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{slug}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

      <h1 className="text-4xl md:text-5xl font-bold font-cormorant text-center capitalize">
        {blog.title}
      </h1>

      <div className="w-full h-[300px] md:h-[600px] relative rounded-lg overflow-hidden">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          modules={[Navigation, Pagination]}
          className="w-full h-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <Link href={img.url} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={img.url}
                    alt={blog.title}
                    fill
                    className="object-cover cursor-pointer"
                    unoptimized
                  />
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="prose prose-lg max-w-none font-lato text-muted-foreground text-justify">
        <p>{blog.content}</p>
      </div>
    </div>
  );
}
