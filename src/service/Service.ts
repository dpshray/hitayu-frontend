import HttpServices from "./http.service";

class AllService extends HttpServices {
  async addAppointment(data: any) {
    try {
      const response = await this.postRequest({
        url: "/appointment",
        data,
      });
      return response.data;
    } catch (error) {
      console.error("Error adding appointment:", error);
      throw error;
    }
  }
  async addContact(data: any) {
    try {
      const response = await this.postRequest({
        url: "/contact",
        data,
      });
      return response.data;
    } catch (error) {
      console.error("Error adding contact:", error);
      throw error;
    }
  }
}

const allService = new AllService();
export default allService;
