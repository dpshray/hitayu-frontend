import axiosInstance from "@/config/axiosConfig";

interface RequestProps {
    url: string;
    data?: any;
    config?: any;
}

interface HeaderConfigProps {
    auth?: boolean;
    file?: boolean;
    params?: any;
}

class HttpServices {
    private headers: Record<string, string> = {};

    postRequest = async ({url, data, config}: RequestProps) => {
        const headers = this.setHeader(config);
        return await axiosInstance.post(url, data, { headers });
    };

    getRequest = async ({ url, config }: RequestProps) => {
        const headers = this.setHeader(config);
        return await axiosInstance.get(url, {
            headers,
            params: config?.params || {},
        });
    };

    deleteRequest = async ({ url, config }: RequestProps) => {
        const headers = this.setHeader(config);
        return await axiosInstance.delete(url, { headers });
    };

    putRequest = async ({ url, data, config }: RequestProps) => {
        const headers = this.setHeader(config);
        return await axiosInstance.put(url, data, { headers });
    };

    private setHeader(config?: HeaderConfigProps) {
        const headers: Record<string, string> = {};

        if (config?.auth) {
            const token = localStorage.getItem("_at") || null;
            console.log(token);
            if (!token) {
                throw new Error("Login first to access this resource");
            }
            headers["Authorization"] = `Bearer ${token}`;

        }
        if (config?.file) {
            headers["Content-Type"] = "multipart/form-data";
        }

        return headers;
        }
}

export default HttpServices;
