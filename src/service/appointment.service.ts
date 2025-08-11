import HttpServices from "@/service/http.service";

class AppointmentService extends HttpServices {
    async getAppointments(config?: any) {
        return await this.getRequest({
            url: '/view-appointment',
            config: config
        });
    }

    async getAppointmentBySlug(slug: string) {
        return await this.getRequest({
            url: `/appointment/${slug}`,
            config: {auth: false}
        });
    }
    async createAppointment(data: any) {
        return await this.postRequest({
            url: '/add-appointment',
            data: data,
            config: {auth: true}
        });
    }
    async deleteAppointment(slug: string) {
        return await this.deleteRequest({
            url: `/delete-appointment/${slug}`,
            config: {auth: true}
        });
    }

    async updateAppointment(id: string, data: any) {
        return await this.postRequest({
            url: `/update-appointment/${id}`,
            data: data,
            config: { auth: true },
        });
    }
}

const appointmentsService = new AppointmentService();
export default appointmentsService