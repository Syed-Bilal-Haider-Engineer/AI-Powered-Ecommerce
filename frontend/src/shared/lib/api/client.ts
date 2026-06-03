import axios from "axios";
// https://firefleeb-webshop-production.up.railway.app/
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://firefleeb-webshop-production.up.railway.app/",
  withCredentials: true
});