import axios from "axios";

const api = axios.create({
  // for hosting
  // baseURL: "https://lensify-backend-1vcn.onrender.com/api/v1",
  // baseURL: "http://localhost:8087/api/v1",

  // for IIS
  // baseURL: "http://10.197.59.109:8087/api/v1",
  baseURL: `http://${window.location.hostname}:8087/api/v1`,

  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
