import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCircle from "./ProfileCircle";
import { UserContext } from "./UserContext";
import "./App.css";

const Menu = ({ onFilter }) => {
  const { setUser } = useContext(UserContext);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const capitalize = (str) =>
    str
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({
      search: capitalize(search),
      city: capitalize(city),
      date: capitalize(date),
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    if (setUser) setUser(null);
    navigate("/login");
  };

  return (
    <div className="menu-bar">
      <div className="menu-logo-section">
        <img src="/images/logo.png" alt="Logo" className="menu-logo" />
        <h1 className="menu-title">Intown Events</h1>
      </div>

      <form className="search-bar" onSubmit={handleSubmit}>
        <input type="text" placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All Cities</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Mumbai">Mumbai</option>
        </select>
        <select value={date} onChange={(e) => setDate(e.target.value)}>
          <option value="">All Dates</option>
          <option value="Today">Today</option>
          <option value="Tomorrow">Tomorrow</option>
          <option value="This Week">This Week</option>

        </select>
        <button type="submit" className="search-btn">Filter</button>
      </form>

      <div className="menu-profile">
        <ProfileCircle />
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Menu;
