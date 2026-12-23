import React from "react";
import { useNavigate } from "react-router-dom";

const AdminForm = ({ form, setForm, categories, editingIndex, setEditingIndex, onSubmit }) => {
  const navigate = useNavigate(); // for back button

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setForm({
      title: "",
      category: "",
      newCategory: "",
      date: "",
      time: "",
      location: "",
      venue: "",
      description: "",
      isPremium: false,
      isUpcoming: false,
      img: "",
    });
    setEditingIndex(null);
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    const category = form.category || form.newCategory;
    if (!form.title || !category || !form.date || !form.time) {
      return alert("Please fill all required fields");
    }

    onSubmit({ ...form, category });
    resetForm();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {/* Back Button */}
      <button
        type="button"
        style={{
          alignSelf: "flex-start", // left side
          padding: "10px 20px",
          background: "#e50914", // same as Add Event
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "all 0.3s",
        }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      {/* Event Form */}
      <form className="admin-form-card" onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Event Title" value={form.title} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">--Select Category--</option>
          {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
        </select>
        <input type="text" name="newCategory" placeholder="Or add new category" value={form.newCategory} onChange={handleChange} />
        <input type="text" name="venue" placeholder="Venue" value={form.venue} onChange={handleChange} />
        <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} />
        <input type="text" name="img" placeholder="Image URL" value={form.img} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange}></textarea>

        <label>
          Premium Event: 
          <input type="checkbox" name="isPremium" checked={form.isPremium} onChange={handleChange} />
        </label>

        <label>
          Show in Upcoming Events: 
          <input type="checkbox" name="isUpcoming" checked={form.isUpcoming} onChange={handleChange} />
        </label>

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit">{editingIndex !== null ? "Update Event" : "Add Event"}</button>
          <button type="button" onClick={resetForm}>Reset</button>
        </div>
      </form>
    </div>
  );
};

export default AdminForm;
