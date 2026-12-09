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

// ---- Login token ----
// The backend sets a login cookie, but it lives on another domain, so browsers
// that block third-party cookies (Chrome with tracking protection, Safari,
// Firefox strict) drop it and the user looks logged out right after logging in.
// So the token from login/register is also kept here and sent as an
// "Authorization: Bearer" header with every request to the backend.
const TOKEN_KEY = "zeecare_patient_token";

const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};
const writeToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage unavailable (e.g. private mode): fall back to the cookie only.
  }
};

// Every request on this instance goes to the ZeeCare backend.
const isApiRequest = (config) => Boolean(config);

api.interceptors.request.use((config) => {
  const token = readToken();
  if (token && isApiRequest(config)) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    if (isApiRequest(response.config)) {
      if (response.data && response.data.token) writeToken(response.data.token);
      if (/\/logout\/?$/.test(response.config.url || "")) writeToken(null);
    }
    return response;
  },
  (error) => {
    // An expired or invalid token: forget it so the user can log in again.
    if (error && error.response && error.response.status === 401 && isApiRequest(error.config)) {
      writeToken(null);
    }
    return Promise.reject(error);
  }
);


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
