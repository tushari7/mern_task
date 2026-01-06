import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;
const instance = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});
instance.interceptors.request.use(
  (config) => {
    delete config.headers['Access-Control-Allow-Credentials'];
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;



