import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import TicketsOverview from "./TicketsOverview";
import { UserContext } from "./UserContext";
import { apiUrl } from "./api";
import "./UserProfile.css";

const UserProfile = () => {
  const { user, setUser } = useContext(UserContext);
  const [tickets, setTickets] = useState([]);
  const [activeSection, setActiveSection] = useState("personal");
  const navigate = useNavigate();

  // Load tickets for this user
  useEffect(() => {
    if (!user) return;
    fetch(apiUrl(`/api/tickets/user/${user._id}`))
      .then((res) => res.json())
      .then((data) => setTickets(data))
      .catch((err) => console.error("Error fetching tickets:", err));
  }, [user]);

  // Update user after editing personal info
  const handleUpdate = async (updatedUser) => {
    try {
      const response = await fetch(apiUrl(`/api/users/${user._id}`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });
      if (!response.ok) throw new Error("Failed to update user");
      const result = await response.json();

      setUser(result);
      localStorage.setItem("user", JSON.stringify(result));
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating profile!");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="user-profile-container">
      {/* 🔙 Back Button */}
      <button className="back-home-btn" onClick={() => navigate("/home")}>
        ← Back to Home
      </button>

      {/* Left Menu */}
      <div className="profile-menu">
        <h2>My Profile</h2>
        <ul>
          <li
            className={activeSection === "personal" ? "active" : ""}
            onClick={() => setActiveSection("personal")}
          >
            Personal Info
          </li>
          <li
            className={activeSection === "tickets" ? "active" : ""}
            onClick={() => setActiveSection("tickets")}
          >
            Tickets Overview
          </li>
        </ul>
      </div>

      {/* Right Content */}
      <div className="profile-content">
        {activeSection === "personal" && (
          <PersonalInfo user={user} onUpdate={handleUpdate} />
        )}
        {activeSection === "tickets" && <TicketsOverview tickets={tickets} />}
      </div>
    </div>
  );
};

export default UserProfile;
