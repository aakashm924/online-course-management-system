import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import api from "../services/api";

const roles = [
  { value: "STUDENT", label: "Student", hint: "I want to learn" },
  { value: "INSTRUCTOR", label: "Instructor", hint: "I want to teach" },
];

function Register() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("STUDENT");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      navigate("/login");
    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message ||
        "We couldn't create your account. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <aside className="auth-aside">
          <h2>Start your learning journey.</h2>
          <p>Join OCMS as a student or an instructor in less than a minute.</p>

          <ul className="auth-points">
            <li>
              <Icon name="checkCircle" size={20} />
              Enroll in courses with one click
            </li>
            <li>
              <Icon name="checkCircle" size={20} />
              Follow lessons and track your progress
            </li>
            <li>
              <Icon name="checkCircle" size={20} />
              Or create and manage your own courses
            </li>
          </ul>
        </aside>

        <div className="auth-main">
          <div className="auth-header">
            <h1>Create account</h1>
            <p>Join OCMS and start learning today.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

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
                  autoComplete="new-password"
                  placeholder="Create a password"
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

            <div className="field">
              <span className="label" id="role-label">
                I am a
              </span>
              <div
                className="role-picker"
                role="radiogroup"
                aria-labelledby="role-label"
              >
                {roles.map((item) => (
                  <label
                    key={item.value}
                    className={`role-option${role === item.value ? " selected" : ""
                      }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={item.value}
                      checked={role === item.value}
                      onChange={() => setRole(item.value)}
                    />
                    <strong>{item.label}</strong>
                    <span>{item.hint}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-foot">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
