import axios from "axios";

// Base URL of the ZeeCare backend. Override per environment with
// VITE_API_URL (see .env.example).
export const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://hms-backend-deployment-xv3e.onrender.com/api/v1";

// Every request sends/receives the httpOnly auth cookie (`patientToken`).
export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// JSON headers used by the original POST requests.
export const jsonConfig = {
  headers: { "Content-Type": "application/json" },
};

// `error.response` is undefined on network errors, timeouts and CORS
// failures; the original code read `error.response.data.message` directly
// and crashed inside its own catch blocks.
export const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Something went wrong. Please try again.";
