import '../component/leftSide.css';
import React from 'react';
import profileImg from '../assets/Profile.png';
import SnapNest from "../assets/SnapNest_img.png";

import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import SmartDisplayOutlinedIcon from '@mui/icons-material/SmartDisplayOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import MenuIcon from '@mui/icons-material/Menu';

import { Link, useNavigate } from "react-router-dom";

const LeftSide = () => {
  const navigate = useNavigate();

  return (
    <div className="leftSidePart">

      {/* Logo Section */}
      <div className="logoPart">
        <img src={SnapNest} alt="Logo" className="logoImg" />
        <h1 className="snapNestText">SnapNest</h1>
      </div>

      {/* Navigation Section */}
      <div className="navLinkPart">

        {/* Home */}
        <div 
          className="navLink"
          onClick={() => navigate("/home")}
          style={{ cursor: "pointer" }}
        >
          <HomeIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Home</div>
        </div>

        {/* Search */}
        <div 
          className="navLink"
          onClick={() => navigate("/search")}
          style={{ cursor: "pointer" }}
        >

          <SearchIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Search</div>
        </div>

        {/* Explore */}
        <div className="navLink"
        onClick={() => navigate("/explore")}
          style={{ cursor: "pointer" }}
        >
          <ExploreOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Explore</div>
        </div>

        {/* Reel */}
        <div className="navLink">
          <SmartDisplayOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Reel</div>
        </div>

        {/* Messages */}
        <div className="navLink"
        onClick={() => navigate("/messages")}
          style={{ cursor: "pointer"}}>
          <EmailOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Messages</div>
        </div>

        {/* Notifications */}
        <div className="navLink"
        onClick={() => navigate("/notification")}
          style={{ cursor: "pointer" }}>
          <NotificationsActiveOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <div className="navName">Notification</div>
        </div>

        {/* Create */}
        <div className="navLink">
          <AddCircleOutlineIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
          <Link to="/create" style={{ textDecoration: 'none', color: 'black' }}>
            <div className="navName">Create</div>
          </Link>
        </div>

        {/* Profile */}
        <div className="navLink"
        onClick={() => navigate("/profile")}
          style={{ cursor: "pointer" }}>
          <div className="sideProfileRing">
  <img
    src={profileImg}
    alt="profile"
    className="sideProfileImg"
  />
</div>

          <div className="navName">Profile</div>
        </div>

        {/* More */}
        <div className="belowPart">
          <div 
            className='navLink' 
            onClick={() => navigate("/more")} 
            style={{ cursor: 'pointer' }}
          >
            <MenuIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
            <div className='navName'>More</div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default LeftSide;
