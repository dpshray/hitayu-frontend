import axios, { AxiosError } from 'axios';

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_HITAYU_SITE_URL,
    headers: {
        // 'Content-Type': 'application/json',
    },
    timeout: 30000,
    maxRedirects: 5,
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error: AxiosError) => {
        // const { response } = error;
        // if (!response) {
        //     return Promise.reject(new Error('Network error. Please try again.'));
        // }
        //
        // const status = response.status;
        //
        // if (status === 401) {
        // } else if (status === 500) {
        // } else if (status === 400) {
        // }

        return Promise.reject(error);
    }
);

export default axiosInstance;
