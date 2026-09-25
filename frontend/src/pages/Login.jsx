import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

const handleSubmit = async (event) => {
  event.preventDefault();
  setLoading(true);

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
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login to continue learning with OCMS.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;