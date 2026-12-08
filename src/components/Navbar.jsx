import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { toast } from "react-toastify";
import { api, getErrorMessage } from "../api";
import { Context } from "../context";

const Navbar = () => {
  // FIX: the menu is tied to the path it was opened on, so it is closed by
  // default and closes automatically whenever the route changes (link click,
  // login redirect, browser back/forward).
  const { pathname } = useLocation();
  const [menuOpenOn, setMenuOpenOn] = useState(null);
  const show = menuOpenOn === pathname;

  const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);
  const navigateTo = useNavigate();

  const closeMenu = () => setMenuOpenOn(null);
  const toggleMenu = () => setMenuOpenOn(show ? null : pathname);

  const clearSession = () => {
    setIsAuthenticated(false);
    setUser({});
  };

  const handleLogout = async () => {
    closeMenu();
    try {
      const { data } = await api.get("/user/patient/logout");
      toast.success(data.message);
      clearSession();
    } catch (error) {
      // The server has no session for us any more (e.g. expired cookie):
      // make sure the UI does not keep showing a logged-in state.
      if (error?.response?.status === 400 || error?.response?.status === 401) {
        clearSession();
      }
      toast.error(getErrorMessage(error));
    }
  };

  const goToLogin = () => {
    closeMenu();
    navigateTo("/login");
  };

  return (
    <nav className="container">
      <div className="logo">
        <img src="/logo.png" alt="logo" className="logo-img" />
      </div>
      <div className={show ? "navLinks showmenu" : "navLinks"} id="nav-menu">
        <div className="links">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/appointment" onClick={closeMenu}>
            Appointment
          </Link>
          <Link to="/about" onClick={closeMenu}>
            About Us
          </Link>
        </div>
        {isAuthenticated ? (
          <button className="logoutBtn btn" onClick={handleLogout}>
            LOGOUT
          </button>
        ) : (
          <button className="loginBtn btn" onClick={goToLogin}>
            LOGIN
          </button>
        )}
      </div>
      <div
        className="hamburger"
        role="button"
        tabIndex={0}
        aria-label={show ? "Close menu" : "Open menu"}
        aria-expanded={show}
        aria-controls="nav-menu"
        onClick={toggleMenu}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleMenu();
          }
        }}
      >
        <GiHamburgerMenu />
      </div>
    </nav>
  );
};

export default Navbar;
