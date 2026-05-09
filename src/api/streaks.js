import { axiosInstance } from "./axiosInstance.js";

export async function getFamilyStreak() {
  const { data } = await axiosInstance.get("/api/streaks/family/");
  return data;
}
