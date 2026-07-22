import axios from "axios";

const api = axios.create({
  baseURL: "https://hyperlocal-backend-sp1b.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;