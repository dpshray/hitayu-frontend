'use client'

import { useEffect, useState } from "react";
import { BannerSection } from "@/components/BannerSection";
import { BlogCard } from "@/components/card/BlogCard";
import { CustomPagination } from "@/components/CustomPagination";
import { Blog } from "@/types/__types";
import blogService from "@/service/blog.service";
import { toast } from "sonner";

export default function BlogsPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [loading, setLoading] = useState(false);
    const pageSize = 8;

    const fetchBlogs = async (page: number = 1, size: number = pageSize) => {
        setLoading(true);
        try {
            const response = await blogService.getBlogs({
                params: {
                    page,
                    per_page: size
                }
            });

            setBlogs(response.data.data);
            setCurrentPage(response.data.meta.current_page);
            setTotalItems(response.data.meta.total);
        } catch {
            toast.error("Failed to fetch blog posts");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs(currentPage);
    }, [currentPage]);

    const handlePageClick = (page: number) => {
        setCurrentPage(page);
        // Optional: use router.push(`/blogs?page=${page}`)
    };

    const totalPages = Math.ceil(totalItems / pageSize);

    return (
        <div id="blogs" aria-label="Blogs Section">
            {/* Banner */}
            <BannerSection
                title="Blogs"
                description="Stay updated with the latest news and insights from our blog."
                imageSrc="/blog.jpg"
            />

            <main className="container max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-16">
                {/* Hero Section */}
                <section className="text-center mb-16 space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-cormorant">
                        Ayurveda Insights: Health and Wellness Blog
                    </h1>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto font-lato">
                        Delving into the Ancient Principles of Ayurveda to Inspire Balanced, Natural, and Holistic
                        Health in Today&#39;s Fast-Paced World
                    </p>
                </section>

                {/* Blog Posts */}
                <section aria-labelledby="all-posts" className="space-y-8">
                    <h2 id="all-posts" className="text-3xl md:text-4xl font-semibold">
                        All Blog Posts
                    </h2>
			
                    {loading ? (
                        <p className="text-center text-muted">Loading...</p>
                    ) : blogs.length === 0 ? (
                        <p className="text-center text-muted">No blog posts found.</p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 place-items-center">
                            {blogs.map((blog) => (
                                <BlogCard key={blog.id} blog={blog} />
                            ))}
                        </div>
                    )}
                    
                    {/* Pagination */}
                    {totalPages > 1 && (
                        <CustomPagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageClick}
                            className="mt-6"
                        />
                    )}
                </section>
            </main>
        </div>
    );
}