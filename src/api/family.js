import { axiosInstance } from "./axiosInstance.js";

export async function createFamily(payload) {
  const { data } = await axiosInstance.post("/api/family/create/", payload);
  return data;
}

export async function joinFamily(payload) {
  const { data } = await axiosInstance.post("/api/family/join/", payload);
  return data;
}

export async function getDashboard() {
  const { data } = await axiosInstance.get("/api/family/dashboard/");
  return data;
}
