import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { UserContext } from "./UserContext";
import { apiUrl } from "./api";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    if (!/^\d{4}$/.test(password)) {
      setError("Password must be exactly 4 digits");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(apiUrl("/api/users/login"), { email, password });

      const userData = response.data;

      // Save user data
      localStorage.setItem("user", JSON.stringify(userData));
      if (setUser) setUser(userData);

      // Redirect based on role
      if (userData.role === "admin") navigate("/admin");
      else navigate("/home");

    } catch (err) {
      console.error(err.response?.data || err);
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (4 digits)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="auth-links">
          <p>Don’t have an account? <Link to="/signup">Sign up</Link></p>
        </div>
      </form>
    </div>
  );
};

export default Login;
