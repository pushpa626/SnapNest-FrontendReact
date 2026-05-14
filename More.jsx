import React from "react";
import "./More.css";
import { useNavigate } from "react-router-dom";

export default function More() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // You can also clear any auth state here if needed
    navigate("/login");
  };

  return (
    <div className="moreContainer">
      <h2 className="moreTitle">More Options</h2>

      <div className="moreCard">
        <p>⚙️ Settings</p>
      </div>

      <div className="moreCard">
        <p>📄 Terms & Policies</p>
      </div>

      <div className="moreCard">
        <p>❓ Help & Support</p>
      </div>

      {/* Logout card */}
      <div className="moreCard logoutBtn" onClick={handleLogout} style={{ cursor: 'pointer' }}>
        <p>🚪 Logout</p>
      </div>
    </div>
  );
}
