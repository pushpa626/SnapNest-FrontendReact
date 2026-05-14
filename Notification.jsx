import React from "react";
import "./Notification.css";

const Notification = () => {
  return (
    <div className="notificationPage">

      {/* 🔥 MAIN TITLE */}
      <h2 className="notificationMainTitle">Notifications</h2>

      {/* FOLLOW REQUESTS */}
      <div className="notificationSection gradientBox">
        <div className="sectionHeader">
          <span>Follow Requests</span>
          <span className="seeAll">See all</span>
        </div>

        <div className="notificationItem spaceBetween">
          <div className="leftBlock">
            <div className="avatarRing">
              <img src={'https://tse3.mm.bing.net/th/id/OIP.DU46AI_dVP7FulRAEJtdbQHaIW?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'} alt="user" />
            </div>
            <div className="notificationText">
              <b>riya.sharma</b> requested to follow you
            </div>
          </div>
        </div>
      </div>

      {/* HIGHLIGHTS */}
      <div className="notificationSection gradientBox">
        <div className="sectionTitle">Highlights</div>

        <div className="notificationItem">
          <div className="avatarRing">
            <img src={'https://tse4.mm.bing.net/th/id/OIP.PdT5OHxxJ22ESXEoZq-vwQHaLH'} alt="user" />
          </div>
          <div className="notificationText">
            <b>neha.patel</b> started following you · <span>2h</span>
          </div>
        </div>

        <div className="notificationItem">
          <div className="avatarRing">
            <img src={'https://tse4.mm.bing.net/th/id/OIP.YAqw350NKEgE4Ifu-ieZAwHaJ3'} alt="user" />
          </div>
          <div className="notificationText">
            <b>travel_with_raj</b> liked your reel · <span>5h</span>
          </div>
        </div>
      </div>

      {/* LAST 7 DAYS */}
      <div className="notificationSection gradientBox">
        <div className="sectionTitle">Last 7 days</div>

        <div className="notificationItem">
          <div className="avatarRing">
            <img src={'https://tse4.mm.bing.net/th/id/OIP.R1LvJQs1JvvvHBHudG59-AHaJh'} alt="user" />
          </div>
          <div className="notificationText">
            <b>snap.daily</b> commented: “This transition is 🔥”
            <div className="timeText">Sun, 18 Jan</div>
          </div>
        </div>

        <div className="notificationItem systemItem">
          <div className="systemIcon">✏️</div>
          <div className="notificationText">
            It's been a couple of days since you edited your latest draft.
            <div className="timeText">2 days ago</div>
          </div>
        </div>
      </div>

      {/* LAST 30 DAYS */}
      <div className="notificationSection gradientBox">
        <div className="sectionTitle">Last 30 days</div>

        <div className="notificationItem systemItem">
          <div className="systemIcon">🎵</div>
          <div className="notificationText">
            <b>10K+</b> people used the audio you shared
            <div className="timeText">12 Jan</div>
          </div>
        </div>

        <div className="notificationItem">
          <div className="avatarRing">
            <img src={'https://tse3.mm.bing.net/th/id/OIP.m4mUKqHGOH-5yxLBPrHOrQHaHa'} alt="user" />
          </div>
          <div className="notificationText">
            <b>reel.addict</b> mentioned you in a reel
            <div className="timeText">10 Jan</div>
          </div>
        </div>
      </div>

      {/* OLDER */}
      <div className="notificationSection gradientBox">
        <div className="sectionTitle">Older</div>

        <div className="notificationItem">
          <div className="avatarRing">
            <img src={'https://tse2.mm.bing.net/th/id/OIP.L5hnt85BD8bDwsxLKQJ3wgHaNK'} alt="user" />
          </div>
          <div className="notificationText">
            <b>street.frames</b> is now in SnapNest
            <div className="timeText">7w</div>
          </div>
        </div>
      </div>

      {/* PEOPLE YOU DON'T FOLLOW BACK */}
      <div className="notificationSection gradientBox">
        <div className="sectionHeader">
          <span>People you don’t follow back</span>
          <span className="seeAll">+ 2.6K</span>
        </div>

        {/* USERS */}
        {[
          {
            name: "readerNerd_24/7",
            img: "https://tse2.mm.bing.net/th/id/OIP.qfKAdH-tlHnNEjU4c7SKVQHaHY"
          },
          {
            name: "paintwithMeee@n8",
            img: "https://tse1.mm.bing.net/th/id/OIP.4Dd0zWfyJdsNf1Cf7DRSHAHaNM"
          },
          {
            name: "@njaliSen_21",
            img: "https://tse4.mm.bing.net/th/id/OIP.rfrX8mCuTVXBxGLOwoEqJQHaLH"
          },
          {
            name: "addicted2myself",
            img: "https://tse2.mm.bing.net/th/id/OIP.Ymu42bF7dYbcQLUkus2ZyQHaHa"
          },
          {
            name: "itssStranger",
            img: "https://tse3.mm.bing.net/th/id/OIP.JoPEYayLfdvl-FGQifwipQHaJ1"
          }
        ].map((user, i) => (
          <div className="notificationItem spaceBetween" key={i}>
            <div className="leftBlock">
              <div className="avatarRing">
                <img src={user.img} alt="user" />
              </div>
              <div className="notificationText">
                <b>{user.name}</b> started following you
              </div>
            </div>

            <button className="followBtn">
              <span>Follow</span>
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Notification;