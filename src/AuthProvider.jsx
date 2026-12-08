import { useMemo, useState } from "react";
import { Context } from "./context";

// Holds the patient's auth state (the original kept this in main.jsx).
const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});
  // True once the initial GET /user/patient/me has finished.
  const [authChecked, setAuthChecked] = useState(false);

  const value = useMemo(
    () => ({
      isAuthenticated,
      setIsAuthenticated,
      user,
      setUser,
      authChecked,
      setAuthChecked,
    }),
    [isAuthenticated, user, authChecked]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default AuthProvider;
