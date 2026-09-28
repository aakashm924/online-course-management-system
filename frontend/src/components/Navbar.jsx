import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    navigate("/login");
  };

  const getDashboardPath = () => {
    if (role === "STUDENT") return "/student";
    if (role === "INSTRUCTOR") return "/instructor";
    if (role === "ADMIN") return "/admin";
    return "/";
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        OCMS
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {token ? (
          <>
            <Link to={getDashboardPath()}>Dashboard</Link>

            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
            >
              <span className={`theme-icon ${theme === "dark" ? "moon" : "sun"}`}>
                {theme === "dark" ? "☾" : "○"}
              </span>
            </button>

            <button onClick={handleLogout} className="register-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;