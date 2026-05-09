import axios from "axios";

const rawBase = import.meta.env.VITE_API_URL || "";
export const apiBaseURL = rawBase.replace(/\/$/, "");

export const axiosInstance = axios.create({
  baseURL: apiBaseURL || undefined,
});

export function setTokens(access, refresh) {
  if (access) localStorage.setItem("access", access);
  if (refresh) localStorage.setItem("refresh", refresh);
}

export function clearTokens() {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
}

function getAccess() {
  return localStorage.getItem("access");
}

axiosInstance.interceptors.request.use((config) => {
  const token = getAccess();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise = null;

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (!original || original._retry || error.response?.status !== 401) {
      return Promise.reject(error);
    }
    const refresh = localStorage.getItem("refresh");
    if (!refresh) {
      return Promise.reject(error);
    }
    original._retry = true;
    try {
      if (!refreshPromise) {
        const url = apiBaseURL ? `${apiBaseURL}/api/auth/token/refresh/` : "/api/auth/token/refresh/";
        refreshPromise = axios.post(url, { refresh }).finally(() => {
          refreshPromise = null;
        });
      }
      const res = await refreshPromise;
      const envelope = res.data;
      const payload = envelope && typeof envelope === "object" && "data" in envelope ? envelope.data : envelope;
      const access = payload?.access;
      if (!access) {
        return Promise.reject(error);
      }
      localStorage.setItem("access", access);
      original.headers.Authorization = `Bearer ${access}`;
      return axiosInstance(original);
    } catch (e) {
      return Promise.reject(e);
    }
  }
);
