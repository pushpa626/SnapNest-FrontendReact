import React from "react";
import "./Login.css";
import SnapNestLogo from "../assets/SnapNest_img.png";
import { useNavigate } from "react-router-dom";

// Doodles
import nest from "../assets/doodle/nest.png";
import cam from "../assets/doodle/cam.png";
import genie from "../assets/doodle/genie.png";   
import bottle from "../assets/doodle/bottle.png";
import lampPro from "../assets/doodle/lampPro.png";
import magic from "../assets/doodle/magic.png";
import camera from "../assets/doodle/camera.png";
import stars from "../assets/doodle/stars.png";
import starrr from "../assets/doodle/starrr.png";
import sn from "../assets/doodle/sn.png";
import corner from "../assets/doodle/corner.png";
import sgen from "../assets/doodle/sgen.png";

export default function Login() {
  const navigate = useNavigate();

  // ✅ Added function (clean navigation handling)
  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <div className="login-container">

      {/* Decorative doodles */}
      <img src={genie} className="doodle genie" alt="" />
      <img src={nest} className="doodle nest" alt="" />
      <img src={cam} className="doodle cam" alt="" />
      <img src={lampPro} className="doodle lampPro" alt="" />
      <img src={magic} className="doodle magic" alt="" />
      <img src={camera} className="doodle camera" alt="" />
      <img src={stars} className="doodle stars" alt="" />
      <img src={bottle} className="doodle bottle" alt="" />
      <img src={starrr} className="doodle starrr" alt="" />
      <img src={sn} className="doodle sn" alt="" />
      <img src={corner} className="doodle corner" alt="" />
      <img src={sgen} className="doodle sgen" alt="" />

      <div className="login-card">

        <div className="logoWrapper">
          <img src={SnapNestLogo} alt="SnapNest" className="login-logo" />
          <h2 className="logo-text">SnapNest</h2>
        </div>

        <p className="subtitle">Sign in to your account</p>

        <div>
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />

          <label>Password</label>
          <input type="password" placeholder="••••••••" />

          {/* ✅ Using function instead of inline */}
          <button
            className="login-btn"
            onClick={handleLogin}
          >
            Sign In
          </button>
        </div>

        <p className="signup">
          Don't have an account?{" "}
          <span style={{ cursor: "pointer" }}>
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}