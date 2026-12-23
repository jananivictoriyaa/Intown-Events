import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email);

    if (user) {
      setMessage(`Your password is: ${user.password}`);
    } else {
      setMessage("No account found with this email");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Recover Password</button>

        {message && <p className="info">{message}</p>}

        <div className="auth-links">
          <p>
            <Link to="/">Back to Login</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
