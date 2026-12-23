import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { apiUrl } from "./api";
import "./SignUp.css";

const SignUp = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [avatar, setAvatar] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const avatarOptions = [
    "/images/avatar1.jpg",
    "/images/avatar2.jpg",
    "/images/avatar3.jpg",
    "/images/avatar4.jpg",
    "/images/avatar5.jpg",
    "/images/avatar6.jpg",
    "/images/avatar7.jpg",
    "/images/avatar8.jpg",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Trim inputs
    const trimmedName = userName.trim();
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();

    // Validation
    if (trimmedName.length < 4 || trimmedName.length > 15) {
      setError("Name must be 4–15 characters long");
      return;
    }
    if (!trimmedEmail.includes("@")) {
      setError("Invalid email format");
      return;
    }
    if (!/^\d{4}$/.test(password)) {
      setError("Password must be exactly 4 digits");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Phone number must be exactly 10 digits");
      return;
    }
    if (!avatar) {
      setError("Please select an avatar");
      return;
    }

    try {
      setLoading(true);

      // Call backend signup API
      const response = await axios.post(apiUrl("/api/users/signup"), {
        name: trimmedName,
        email: trimmedEmail,
        password,
        phone,
        city: trimmedCity,
        avatar,
      });

      // Success
      setSuccess(response.data.message || "User registered successfully!");
      setError("");

      // Clear form
      setUserName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setCity("");
      setAvatar("");

      // Navigate to login after short delay
      setTimeout(() => {
        navigate("/login"); // updated to match login route
      }, 1000);
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.message || "Something went wrong");
      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <input
          type="text"
          placeholder="Name (4–15 chars)"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />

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

        <input
          type="text"
          placeholder="Phone Number (10 digits)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <select value={city} onChange={(e) => setCity(e.target.value)} required>
          <option value="">Select City</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Mumbai">Mumbai</option>
        </select>

        <div className="avatar-grid">
          {avatarOptions.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`avatar ${idx + 1}`}
              className={avatar === img ? "selected" : ""}
              onClick={() => setAvatar(img)}
            />
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <div className="auth-links">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
