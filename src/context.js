import { createContext } from "react";

// Auth state shared across the app. Lives in its own module (the original
// defined it in main.jsx) to avoid a main.jsx <-> App.jsx circular import
// and keep React Fast Refresh working.
export const Context = createContext({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  user: {},
  setUser: () => {},
  authChecked: false,
  setAuthChecked: () => {},
});
