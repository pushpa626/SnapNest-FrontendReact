import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";

/* PAGES */
import Login from "./auth/Login";
import Explore from "./pages/Explore";
import Search from "./pages/Search";
import Notification from "./pages/Notification";
import Profile from "./pages/Profile";
import More from "./pages/More";
import Messages from "./pages/Messages";
import CreatePost from "./component/createpost/CreatePost";

/* COMPONENTS */
import LeftSide from "./component/leftSide";
import MiddleSide from "./component/middleSide"; // POSTS (HOME)
import RightSide from "./component/rightSide";

function App() {
  const location = useLocation();
  const hideLayout = location.pathname === "/login";

  return (
    <div className="App">
      {hideLayout ? (
        /* LOGIN ONLY */
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        /* MAIN APP LAYOUT */
        <>
          {/* LEFT (FIXED) */}
          <div className="leftSideHome">
            <LeftSide />
          </div>

          {/* MIDDLE (CHANGES BASED ON ROUTE 🔥) */}
          <div className="middleSideHome">
            <Routes>
              <Route path="/home" element={<MiddleSide />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/search" element={<Search />} />
              <Route path="/notification" element={<Notification />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/more" element={<More />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/create" element={<CreatePost/>}/>

              {/* DEFAULT */}
              <Route path="*" element={<Navigate to="/home" />} />
            </Routes>
          </div>

          {/* RIGHT */}
          <div className="rightSideHome">
            <RightSide />
          </div>
        </>
      )}
    </div>
  );
}

export default App;


// import React from "react";
// import { Routes, Route, Navigate, useLocation } from "react-router-dom";
// import "./App.css";

// /* PAGES */
// import Login from "./auth/Login";
// import Home from "./pages/Home";
// import Explore from "./pages/Explore";
// import Search from "./pages/Search";
// import Notification from "./pages/Notification";
// import Profile from "./pages/Profile";
// import More from "./pages/More";

// /* SIDEBAR (if you have one) */
// import LeftSide from "./component/leftSide";

// function App() {
//   const location = useLocation();

//   // Hide sidebar on login page
//   const hideSidebar = location.pathname === "/login";

//   return (
//     <div className="appContainer">
//       {!hideSidebar && <LeftSide />}

//       <div className={hideSidebar ? "fullPage" : "mainContent"}>
//         <Routes>
//           <Route path="/" element={<Navigate to="/login" />} />

//           <Route path="/login" element={<Login />} />
//           <Route path="/home" element={<Home />} />
//           <Route path="/explore" element={<Explore />} />
//           <Route path="/search" element={<Search />} />
//           <Route path="/notification" element={<Notification />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/more" element={<More />} />
//         </Routes>
//       </div>
//     </div>
//   );
// }

// export default App;