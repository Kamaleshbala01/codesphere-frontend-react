// api.js
import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL: "http://localhost:8080/",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    // ✅ Success handling
    const status = response.status;
    const message = response.data?.message || "Success";

    if (status === 200) toast.success(message);
    if (status === 201) toast.info("Created: " + message);
    if (status === 202) toast.info("Accepted: " + message);

    return response;
  },
  (error) => {
    // ❌ Error handling
    const status = error.response?.status;
    const message =
      error.response?.data?.message || "Something went wrong";

    if (status === 400) toast.error("Bad Request: " + message);
    else if (status === 401) {
      sessionStorage.removeItem("token")
      toast.error("Unauthorized: " + message);
    }
    else if (status === 403) toast.error("Forbidden: " + message);
    else if (status === 404) toast.error("Not Found: " + message);
    else if (status === 500) toast.error("Server Error: " + message);
    else toast.error("Error: " + message);
    return Promise.reject(error);
  }
);

export default api;
