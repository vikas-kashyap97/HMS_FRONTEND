import { useContext, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
// Stylesheet order matches the original build: app styles, then the
// carousel styles (pulled in by Departments), then react-toastify.
import "./App.css";
import { api } from "./api";
import { Context } from "./context";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Appointment from "./Pages/Appointment";
import AboutUs from "./Pages/AboutUs";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const { isAuthenticated, setIsAuthenticated, setUser, setAuthChecked } =
    useContext(Context);

  // Restore the session from the httpOnly cookie on load, and re-sync the
  // user whenever the auth flag flips (login, register, logout).
  useEffect(() => {
    let ignore = false;
    const fetchUser = async () => {
      try {
        const { data } = await api.get("/user/patient/me");
        if (ignore) return;
        setIsAuthenticated(true);
        setUser(data.user ?? {});
      } catch {
        if (ignore) return;
        setIsAuthenticated(false);
        setUser({});
      } finally {
        if (!ignore) setAuthChecked(true);
      }
    };
    fetchUser();
    return () => {
      ignore = true;
    };
  }, [isAuthenticated, setIsAuthenticated, setUser, setAuthChecked]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
      <ToastContainer position="top-center" />
    </Router>
  );
};

export default App;
