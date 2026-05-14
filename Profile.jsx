import React from "react";
import "./Profile.css";
import profileImg from "../assets/Profile.png";
import { usePosts } from "../context/PostContext";  // ✅ NEW

// Sample user posts
const userPosts = [
  { type: "image", url: "https://tse3.mm.bing.net/th/id/OIP.me-XCmzq7Ag7o8EKhw-adAHaI-?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://images.unsplash.com/photo-1521354719423-661a3204204f" },
  { type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { type: "image", url: "https://tse4.mm.bing.net/th/id/OIP.FwR7nMNqXt2dQ9v3DgqbUwHaHa?w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://tse3.mm.bing.net/th/id/OIP.Q5Gxjv1VJRKunoF5vhDJQAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://tse1.mm.bing.net/th/id/OIP.3c5vWTohaDv-FARQVwQXjAHaJQ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://tse1.mm.bing.net/th/id/OIP.t0EbRi_t3k8qy3LB67-2QgHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://th.bing.com/th/id/R.0cc4ff4ce3ed40bd27696f6bc4aaef7a?rik=mG57BlFog3vd2A&riu=http%3a%2f%2fpics.filmaffinity.com%2fFriends_TV_Series-349080210-large.jpg&ehk=ZNk2zMKP1Nhxf%2bnaMjlES7BezV%2f57pd4h8Qi8OO8eKU%3d&risl=&pid=ImgRaw&r=0" },
  { type: "image", url: "https://wallpapers.com/images/hd/aesthetic-food-pictures-2camcwptr2pxhqtn.jpg" },
  { type: "image", url: "https://tse4.mm.bing.net/th/id/OIP.TcUfVZtVIGojVjlHlyMG6AHaJc?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://wallpaperaccess.com/full/1281911.jpg" },
  { type: "image", url: "https://tse2.mm.bing.net/th/id/OIP.JQYIM8y_BlXxijWs4WFdGwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { type: "image", url: "https://travelmelodies.com/wp-content/uploads/2023/01/dosa-south-indian-street-food-india.jpg" },
];

// Sample highlights
const highlights = [
  { title: "Travel", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { title: "Food", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2" },
  { title: "Friends", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7" },
];

const Profile = () => {
  const { posts } = usePosts();  // ✅ NEW

  return (
    <div className="profilePage">

      {/* Profile Header */}
      <div className="profileHeader">
        <div className="profileStoryRing">
          <img src={profileImg} alt="profile" className="profileStoryImg" />
        </div>

        <div className="userInfo">
          <h2>Jane </h2>
          <p className="handle">@eleven</p>
          <p className="bio">Traveler | Foodie | Reader ✨</p>
          <div className="stats">
            {/* ✅ post count updates dynamically */}
            <span><b>{userPosts.length + posts.length}</b> Posts</span>
            <span><b>5.2k</b> Followers</span>
            <span><b>300</b> Following</span>
          </div>
          <div className="actionButtons">
            <button className="followBtn">Follow</button>
            <button className="messageBtn">Message</button>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="storyContainer">
        {highlights.map((item, i) => (
          <div className="storyCard" key={i}>
            <div className="storyRing">
              <img src={item.img} alt={item.title} className="storyImg" />
            </div>
            <p className="storyText">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Media Grid */}
      <div className="mediaGrid">

        {/* ✅ NEW — dynamic posts appear first */}
        {posts.map((post) => (
          <div className="mediaCard" key={post.id}>
            <img src={post.image} alt="post" />
            {/* caption overlay on hover */}
            <div style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
              color: "white",
              fontSize: "11px",
              padding: "8px 6px 6px",
              borderRadius: "0 0 6px 6px",
              opacity: 0,
              transition: "0.3s",
            }}
            className="captionOverlay"
            >
              {post.caption?.slice(0, 60)}...
            </div>
          </div>
        ))}

        {/* existing static posts */}
        {userPosts.map((post, i) => (
          <div className="mediaCard" key={i}>
            {post.type === "video" ? (
              <video src={post.url} muted loop controls />
            ) : (
              <img src={post.url} alt="post" />
            )}
          </div>
        ))}

      </div>

    </div>
  );
};

export default Profile;




// import React from "react";
// import "./Profile.css";
// import profileImg from "../assets/Profile.png";

// // Sample user posts (images & videos)
// const userPosts = [
//   { type: "image", url: "https://tse3.mm.bing.net/th/id/OIP.me-XCmzq7Ag7o8EKhw-adAHaI-?rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://images.unsplash.com/photo-1521354719423-661a3204204f" },
//   { type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
//   { type: "image", url: "https://tse4.mm.bing.net/th/id/OIP.FwR7nMNqXt2dQ9v3DgqbUwHaHa?w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://tse3.mm.bing.net/th/id/OIP.Q5Gxjv1VJRKunoF5vhDJQAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://tse1.mm.bing.net/th/id/OIP.3c5vWTohaDv-FARQVwQXjAHaJQ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://tse1.mm.bing.net/th/id/OIP.t0EbRi_t3k8qy3LB67-2QgHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://th.bing.com/th/id/R.0cc4ff4ce3ed40bd27696f6bc4aaef7a?rik=mG57BlFog3vd2A&riu=http%3a%2f%2fpics.filmaffinity.com%2fFriends_TV_Series-349080210-large.jpg&ehk=ZNk2zMKP1Nhxf%2bnaMjlES7BezV%2f57pd4h8Qi8OO8eKU%3d&risl=&pid=ImgRaw&r=0" },
//   { type: "image", url: "https://wallpapers.com/images/hd/aesthetic-food-pictures-2camcwptr2pxhqtn.jpg" },
//   { type: "image", url: "https://tse4.mm.bing.net/th/id/OIP.TcUfVZtVIGojVjlHlyMG6AHaJc?rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://wallpaperaccess.com/full/1281911.jpg" },
//   { type: "image", url: "https://tse2.mm.bing.net/th/id/OIP.JQYIM8y_BlXxijWs4WFdGwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" },
//   { type: "image", url: "https://travelmelodies.com/wp-content/uploads/2023/01/dosa-south-indian-street-food-india.jpg" },
// ];

// // Sample highlights
// const highlights = [
//   { title: "Travel", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
//   { title: "Food", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2" },
//   { title: "Friends", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7" },
// ];

// // Suggested users to follow
// const suggestedUsers = [
//   { username: "TravelGuru", pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
//   { username: "FoodieQueen", pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" },
//   { username: "MovieBuff", pic: "https://images.unsplash.com/photo-1521354719423-661a3204204f" },
// ];

// const Profile = () => {
//   return (
//     <div className="profilePage">

//       {/* Profile Header */}
//       <div className="profileHeader">
//         <div className="profileStoryRing">
//   <img
//     src={profileImg}
//     alt="profile"
//     className="profileStoryImg"
//   />
// </div>

//         <div className="userInfo">
//           <h2>Jane Hopper</h2>
//           <p className="handle">@eleven</p>
//           <p className="bio">Traveler | Foodie | Reader ✨</p>
//           <div className="stats">
//             <span><b>120</b> Posts</span>
//             <span><b>5.2k</b> Followers</span>
//             <span><b>300</b> Following</span>
//           </div>
//           <div className="actionButtons">
//             <button className="followBtn">Follow</button>
//             <button className="messageBtn">Message</button>
//           </div>
//         </div>
//       </div>

//       {/* Highlights (Stories Style) */}
// <div className="storyContainer">
//   {highlights.map((item, i) => (
//     <div className="storyCard" key={i}>
//       <div className="storyRing">
//         <img
//           src={item.img}
//           alt={item.title}
//           className="storyImg"
//         />
//       </div>
//       <p className="storyText">{item.title}</p>
//     </div>
//   ))}
// </div>


//       {/* Media Grid */}
//       <div className="mediaGrid">
//         {userPosts.map((post, i) => (
//           <div className="mediaCard" key={i}>
//             {post.type === "video" ? (
//               <video src={post.url} muted loop controls />
//             ) : (
//               <img src={post.url} alt="post" />
//             )}
//           </div>
//         ))}
//       </div>

      

//     </div>
//   );
// };

// export default Profile;
