import { axiosInstance, clearTokens, setTokens } from "./axiosInstance.js";

export async function register(payload) {
  const { data } = await axiosInstance.post("/api/auth/register/", payload);
  return data;
}

export async function login(payload) {
  const { data } = await axiosInstance.post("/api/auth/login/", payload);
  if (data.data?.access) {
    setTokens(data.data.access, data.data.refresh);
  }
  return data;
}

export async function refreshSession() {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) return null;
  const { data } = await axiosInstance.post("/api/auth/token/refresh/", { refresh });
  if (data.data?.access) {
    setTokens(data.data.access, refresh);
  }
  return data;
}

export async function getMe() {
  const { data } = await axiosInstance.get("/api/auth/me/");
  return data;
}

export async function updateMe(payload) {
  const { data } = await axiosInstance.patch("/api/auth/me/", payload);
  return data;
}

export function logout() {
  clearTokens();
}
