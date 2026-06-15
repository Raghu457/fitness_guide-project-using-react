import axios from "axios";

const api = axios.create({
  baseURL: "https://fitness-guide-backend-code.onrender.com"
});

export default api;