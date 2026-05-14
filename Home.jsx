import React from "react";
import LeftSide from "../component/leftSide";
import MiddleSide from "../component/middleSide";
import RightSide from "../component/rightSide";
import "../App.css"; // keep the layout

const Home = () => {
  return (
    <div className="App">
      {/* LEFT SIDE */}
      <div className="leftSideHome">
        <LeftSide />
      </div>

      {/* MIDDLE + RIGHT */}
      <div className="middlSide">
        <MiddleSide />
      </div>

      <div className="rightSide">
        <RightSide />
      </div>
    </div>
  );
};

export default Home;
