import HttpServices from "@/service/http.service";

class BlogService extends HttpServices {
    async getBlogs(config?: any) {
        return await this.getRequest({
            url: '/view-blogs',
            config: config
        });
    }

    async getBlogBySlug(slug: string) {
        return await this.getRequest({
            url: `/blogs/${slug}`,
            config: {auth: false}
        });
    }
    async createBlog(data: any) {
        return await this.postRequest({
            url: '/add-blogs',
            data: data,
            config: {auth: true}
        });
    }

    async updateBlog(slug: string, data: any) {
        return await this.postRequest({
            url: `/update-blogs/${slug}`,
            data: data,
            config: { auth: true },
        });
    }

    async deleteBlog(slug: string) {
        return await this.deleteRequest({
            url: `/delete-blogs/${slug}`,
            config: {auth: true}
        });
    }

}

const blogService = new BlogService();
export default blogService