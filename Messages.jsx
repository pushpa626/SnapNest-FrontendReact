import React, { useState } from "react";
import "./Messages.css";

const Messages = () => {
  const [activeChat, setActiveChat] = useState(null);

  const users = [
    { name: "riya.sharma", img: "https://i.pravatar.cc/150?img=5" },
    { name: "neha.patel", img: "https://i.pravatar.cc/150?img=6" },
    { name: "travel_with_raj", img: "https://i.pravatar.cc/150?img=7" },
    { name: "reel.addict", img: "https://i.pravatar.cc/150?img=8" },
  ];

  return (
    <div className="messagesPage">

      {/* TITLE OUTSIDE */}
      <h2 className="messagesTitle">Messages</h2>

      {/* MAIN BOX */}
      <div className="messagesContainer">

        {/* USER LIST */}
        <div className="msgList">
          {users.map((user, index) => (
            <div
              key={index}
              className="msgItem"
              onClick={() => setActiveChat(user)}
            >
              <div className="msgAvatarRing">
                <img src={user.img} alt="user" />
              </div>
              <span className="msgUsername">{user.name}</span>
            </div>
          ))}
        </div>

      </div>

      {/* POPUP */}
      {activeChat && (
        <>
          <div
            className="popupOverlay"
            onClick={() => setActiveChat(null)}
          />

          <div className="chatPopup">
            <div className="popupHeader">
              <span>{activeChat.name}</span>
              <button onClick={() => setActiveChat(null)}>✕</button>
            </div>

            <div className="popupBody">
              <div className="msg received">Hey!</div>
              <div className="msg sent">Hi 😄</div>
              <div className="msg received">How are you?</div>
            </div>

            <div className="popupInput">
              <input type="text" placeholder="Message..." />
              <button>Send</button>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default Messages;