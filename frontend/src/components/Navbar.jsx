import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import Icon from "./Icon";

const linkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    closeMenu();
    navigate("/login");
  };

  const getDashboardPath = () => {
    if (role === "STUDENT") return "/student";
    if (role === "INSTRUCTOR") return "/instructor";
    if (role === "ADMIN") return "/admin";
    return "/";
  };

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">O</span>
          <span>OCMS</span>
        </Link>

        <button
          type="button"
          className="icon-btn nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>

        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Main">
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/courses" className={linkClass} onClick={closeMenu}>
            Courses
          </NavLink>

          {token && (
            <NavLink
              to={getDashboardPath()}
              className={linkClass}
              onClick={closeMenu}
            >
              Dashboard
            </NavLink>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            aria-label={`Switch to ${nextTheme} theme`}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={19} />
          </button>

          {token ? (
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-outline btn-sm"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                Login
              </NavLink>

              <Link
                to="/register"
                className="btn btn-primary btn-sm"
                onClick={closeMenu}
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
