import React from "react";
import "./middleSide.css";
import story from "../story.json";
import Post from "../component/Post/post";
import { usePosts } from "../context/PostContext";

import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import TagFacesIcon from '@mui/icons-material/TagFaces';

const MiddleSide = () => {
  const storys = story.story;
  const { posts } = usePosts();

  return (
    <div className="middleSide">

      {/* STORIES */}
      <div className="storyContainer">
        {storys?.map((item, index) => (
          <div className="storyCard" key={index}>
            <div className="storyRing">
              <img className="storyImg" src={item.img} alt="" />
            </div>
            <span className="storyName">{item.name}</span>
          </div>
        ))}
      </div>

      {/* POSTS SECTION */}
      <div className="postSection">

        {/* ✅ NEW DYNAMIC POSTS — same UI as Post.jsx */}
        {posts.map((post) => (
          <div className="post" key={post.id}>

            {/* POST HEADER */}
            <div className="postInfo">
              <img className="postInfoImg" src={post.userImg} alt="user" />
              <div className="postInfousername">{post.username}</div>
              <div className="timingInfo">· {post.time}</div>
            </div>

            {/* POST IMAGE */}
            <div className="postImg">
              <img className="postImage" src={post.image} alt="post" />
            </div>

            {/* ICONS */}
            <div className="iconsBlock">
              <div className="leftIcon">
                <FavoriteBorderIcon sx={{ fontSize: "25px", cursor: "pointer" }} />
                <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px", cursor: "pointer" }} />
                <SendOutlinedIcon sx={{ fontSize: "25px", cursor: "pointer" }} />
              </div>
              <div className="rightIcon">
                <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px", cursor: "pointer" }} />
              </div>
            </div>

            {/* LIKES */}
            <div className="likeSection">
              <div className="noOfLikes">Be the first to like this</div>
            </div>

            {/* CAPTION */}
            <div className="postAbout">
              <div className="postAboutName">{post.username}</div>
              <div className="infoComment">{post.caption}</div>
            </div>

            {/* COMMENT SECTION */}
            <div className="noOfComment">View All Comments</div>
            <div className="commentSection">
              <div className="addComment">Add a comment...</div>
              <div className="rightIcon">
                <TagFacesIcon sx={{ fontSize: "15px" }} />
              </div>
            </div>

          </div>
        ))}

        {/* EXISTING STATIC POSTS */}
        <Post />

      </div>
    </div>
  );
};

export default MiddleSide;


// import React from "react";
// import "./middleSide.css";
// import story from "../story.json";
// import Post from "../component/Post/post";

// const MiddleSide = () => {
//   const storys = story.story;   // ✅ fixed (no .story)

//   return (
//     <div className="middleSide">

//       {/* -------- STORIES -------- */}
//       <div className="storyContainer">
//         {storys?.map((item, index) => {
//           return (
//             <div className="storyCard" key={index}>
//               <div className="storyRing">
//                 <img className="storyImg" src={item.img} alt="" />
//               </div>
//               <span className="storyName">{item.name}</span>
//             </div>
//           );
//         })}
//       </div>

//       {/* -------- POSTS -------- */}
//       <div className="postSection">
//         <Post />
//       </div>

//     </div>
//   );
// };

// export default MiddleSide;