import React, { useState, useEffect } from "react";
import { apiUrl } from "./api";

const PersonalInfo = ({ user, onUpdate }) => {
  const [editable, setEditable] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    avatar: "",
  });
  const [isSaving, setIsSaving] = useState(false);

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

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        city: user.city || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarSelect = (img) => {
    setFormData((prev) => ({ ...prev, avatar: img }));
  };

  const handleSave = async () => {
    if (!formData.avatar) {
      alert("Please select an avatar.");
      return;
    }

    try {
      setIsSaving(true);

      const res = await fetch(apiUrl(`/api/users/${user._id}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to update user information.");

      const updatedUser = await res.json();
      onUpdate(updatedUser);
      setEditable(false);
      alert("Profile updated successfully!");
    } catch {
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="profile-section">
      <h3>Personal Information</h3>

      <div style={{ marginBottom: "15px" }}>
        <p><strong>Avatar:</strong></p>
        <img
          src={formData.avatar || "/images/default-avatar.png"}
          alt="avatar"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "2px solid #ccc",
          }}
        />
      </div>

      {editable ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            style={{
              width: "70%",
              padding: "10px 12px",
              marginBottom: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            style={{
              width: "70%",
              padding: "10px 12px",
              marginBottom: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            style={{
              width: "70%",
              padding: "10px 12px",
              marginBottom: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />

          {/* 🏙 City dropdown */}
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            style={{
              width: "70%",
              padding: "10px 12px",
              marginBottom: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          >
            <option value="">Select City</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Mumbai">Mumbai</option>
          </select>

          {/* Avatar selection */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 60px)",
              gap: "10px",
              margin: "15px 0",
            }}
          >
            {avatarOptions.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`avatar ${idx + 1}`}
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  border:
                    formData.avatar === img
                      ? "3px solid #e50914"
                      : "2px solid #ccc",
                }}
                onClick={() => handleAvatarSelect(img)}
              />
            ))}
          </div>

          {/* Buttons aligned left, smaller width */}
          <div
            style={{
              width: "70%",
              display: "flex",
              justifyContent: "flex-start",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <button
              onClick={handleSave}
              disabled={isSaving}
              style={{
                backgroundColor: "#e50914",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 0",
                width: "40%",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => setEditable(false)}
              style={{
                backgroundColor: "#e50914",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 0",
                width: "40%",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p><strong>Name:</strong> {formData.name || "Not provided"}</p>
          <p><strong>Email:</strong> {formData.email || "Not provided"}</p>
          <p><strong>Phone:</strong> {formData.phone || "Not provided"}</p>
          <p><strong>City:</strong> {formData.city || "Not provided"}</p>
          <button
            onClick={() => setEditable(true)}
            style={{
              backgroundColor: "#e50914",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "10px 0",
              width: "40%",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default PersonalInfo;
