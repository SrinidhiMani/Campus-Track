import axios from "axios";

// Change this if your backend runs on a different host/port
const API_BASE = "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("campus_track_token") || "";
}

export function setToken(token) {
  localStorage.setItem("campus_track_token", token);
}

export function clearToken() {
  localStorage.removeItem("campus_track_token");
}

export const api = axios.create({
  baseURL: API_BASE
});

// Attach JWT automatically when present
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

