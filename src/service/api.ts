import { useAuthStore } from "@/store/useAuthStore";
import axios, { AxiosRequestHeaders } from "axios"

const api = axios.create({
    // baseURL: "https://ultrafx.io/vedantsri/v1/api",
    // baseURL: "https://digitalkasha.com/v1/api",
    baseURL: "https://api.topnow.cloud/v1/api" 
})
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token; 
  if (token) {
    if (!config.headers) {
      config.headers = {} as AxiosRequestHeaders;
    }
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export default api