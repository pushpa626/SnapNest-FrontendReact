import React from "react";
import "./rightSide.css";
import dabbleImg from "../assets/DabbleNDump.png"; // ✅ added

const RightSide = () => {
  return (
    <div className="rightSideHome">
      
      {/* --- User Profile Section --- */}
      <div className="topProfileRight">
        <div className="imageDivRightSide">
          <img
            className="imageRightSideProfile"
            src={dabbleImg}   // ✅ updated
            alt="Dabble & Dump"
          />
        </div>

        <div className="userNameBlock">
          <div className="userNameRightSide">Nest&Knot🧶</div>
          <div className="userFullName">Dabble & Dump</div>
        </div>

        <button className="switchBtn">Switch</button>
      </div>

      {/* --- Suggestions Section --- */}
      <div className="suggestBox">
        <h4 className="suggTitle">Suggested for you</h4>

        <div className="suggestionItem">
          <div className="suggImgDiv">
            <img
              className="suggImg"
              src="data:image/webp;base64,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"
              alt=""
            />
          </div>

          <div className="suggUserBlock">
            <div className="suggUserName">marvel_studios</div>
            <div className="suggInfo">Popular creator</div>
          </div>

          <button className="followBtn">Follow</button>
        </div>

        <div className="suggestionItem">
          <div className="suggImgDiv">
            <img
              className="suggImg"
              src="https://tse3.mm.bing.net/th/id/OIP.GH7Ym6bgspsYhd65iKScywHaFl?w=245&h=184&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1"
              alt=""
            />
          </div>

          <div className="suggUserBlock">
            <div className="suggUserName">hollywood_world</div>
            <div className="suggInfo">New to SnapNest</div>
          </div>

          <button className="followBtn">Follow</button>
        </div>
      </div>

      {/* --- Creators You May Like --- */}
      <div className="creatorBox">
        <h4>Creators </h4>

        <div className="creatorItem">
          <img src="https://tse1.mm.bing.net/th/id/OIP.kRnPfpJy1gKg2iPpeUcNqwHaHa?w=175&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1" alt="" />
          <div className="creatorDetails">
            <p className="creatorName">Tony Stark</p>
            <p className="creatorCat">Tech & Innovation</p>
          </div>
        </div>

        
      </div>

      {/* --- Trending Tags --- */}
      <div className="trendingTags">
        <h4>Trending Tags</h4>
        <div className="tagList">
          <span>#SnapMagic</span>
          <span>#Aesthetic</span>
          <span>#SnapNestPeMilega</span>
          <span>#SnapKiyaKya</span>
          <span>#LowkeyFlex</span>
          <span>##AajKaMood</span>
        </div>
      </div>

    </div>
  );
};

export default RightSide;


