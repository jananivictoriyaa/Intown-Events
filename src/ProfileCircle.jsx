import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import "./ProfileCircle.css";

const ProfileCircle = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext); // get user from context

  if (!user) return null;

  const { name, avatar } = user;
  const initial = name.charAt(0).toUpperCase();

  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <div className="profile-circle" onClick={goToProfile} title="Go to Profile">
      {avatar ? (
        <img src={avatar} alt={name} className="profile-avatar" />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};

export default ProfileCircle;
