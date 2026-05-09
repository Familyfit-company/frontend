import { axiosInstance } from "./axiosInstance.js";

export async function getSuggestions() {
  const { data } = await axiosInstance.get("/api/exercises/suggestions/");
  return data;
}

export async function setGoal(payload) {
  const { data } = await axiosInstance.post("/api/exercises/goal/", payload);
  return data;
}

export async function logExercise(payload) {
  const { data } = await axiosInstance.post("/api/exercises/log/", payload);
  return data;
}

export async function getTodayLog() {
  const { data } = await axiosInstance.get("/api/exercises/log/today/");
  return data;
}
