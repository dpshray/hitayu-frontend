import HttpServices from "@/service/http.service";

class ContactService extends HttpServices {
    async getContacts(config?: any) {
        return await this.getRequest({
            url: '/view-contact',
            config: config
        });
    }

    async getContactBySlug(slug: string) {
        return await this.getRequest({
            url: `/contact/${slug}`,
            config: {auth: false}
        });
    }
    async createContact(data: any) {
        return await this.postRequest({
            url: '/add-contact',
            data: data,
            config: {auth: true}
        });
    }
    async deleteContact(slug: string) {
        return await this.deleteRequest({
            url: `/delete-contact/${slug}`,
            config: {auth: true}
        });
    }

    async updateContact(id: string, data: any) {
        return await this.postRequest({
            url: `/update-contact/${id}`,
            data: data,
            config: { auth: true },
        });
    }
}

const contactsService = new ContactService();
export default contactsService