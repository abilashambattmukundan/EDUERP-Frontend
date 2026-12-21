import axios from "axios";
export const api=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL??"/api",timeout:20000,headers:{"Content-Type":"application/json"}});
api.interceptors.request.use((config)=>{config.headers.set("X-Correlation-ID",crypto.randomUUID());return config});
api.interceptors.response.use((response)=>response,(error:unknown)=>{if(axios.isAxiosError(error))return Promise.reject(new Error(String(error.response?.data?.message??error.message)));return Promise.reject(error)});