import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import api from "../services/api";

function Login() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/api/auth/login", {
        email,
        password,
      });

      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("role", response.data.role);

      if (response.data.role === "STUDENT") {
        navigate("/student");
      } else if (response.data.role === "INSTRUCTOR") {
        navigate("/instructor");
      } else if (response.data.role === "ADMIN") {
        navigate("/admin");
      }
    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message ||
        "We couldn't log you in. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <aside className="auth-aside">
          <h2>Pick up where you left off.</h2>
          <p>Log in to continue your courses and keep your progress growing.</p>

          <ul className="auth-points">
            <li>
              <Icon name="checkCircle" size={20} />
              Resume lessons right where you stopped
            </li>
            <li>
              <Icon name="checkCircle" size={20} />
              Track progress across all your courses
            </li>
            <li>
              <Icon name="checkCircle" size={20} />
              Learn from expert instructors
            </li>
          </ul>
        </aside>

        <div className="auth-main">
          <div className="auth-header">
            <h1>Welcome back</h1>
            <p>Login to continue learning with OCMS.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-foot">
            New to OCMS? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
