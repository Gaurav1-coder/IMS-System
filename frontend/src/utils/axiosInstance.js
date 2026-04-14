import axios from "axios";

// In production (Render), REACT_APP_API_URL = your backend Render URL
// In development, leave it empty so CRA proxy kicks in
const BASE_URL = process.env.REACT_APP_API_URL || "";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach Bearer token from localStorage if present
axiosInstance.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      try {
        const { token } = JSON.parse(userInfo);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (_) {}
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
