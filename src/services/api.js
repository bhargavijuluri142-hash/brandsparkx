import axios from "axios";

const baseURL =
  (typeof window !== "undefined" && window.__API_BASE__) ||
  "http://localhost:5000/api";

export const api = axios.create({
  baseURL,
  timeout: 30000,
});

export default api;
