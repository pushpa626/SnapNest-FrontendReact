import React from "react";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import TagFacesIcon from '@mui/icons-material/TagFaces';
const Post = () => {
  return (
    <div>   {/* <-- Parent wrapper added */}

      {/* ----------------------POST 1 -----------------------*/}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://tse3.mm.bing.net/th/id/OIP.kLk_I43sOc_jiqVH-Pwm3gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="vfv"
          />
          <div className="postInfousername">Ana Huang</div>
          <div className="timingInfo">· 26 February</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://tse3.mm.bing.net/th/id/OIP.sYrOg6ovSyIC5U5639UXiQHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://tse3.mm.bing.net/th/id/OIP.dmZy2ln7rRvTnrzo65_SVwHaKd?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://tse1.mm.bing.net/th/id/OIP.Y5lPA4bQwRzwA6P9Fd-QkQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
          </div>
          <div className="noOfLikes">11.9K likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">Ana Huang</div>
          <div className="infoComment">"SOLD OUT" King of Sin - 6</div>
        </div>

        <div className="noOfComment">View All 8.1K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>


      {/* ---------------------- POST 2 ---------------------- */}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://tse1.mm.bing.net/th/id/OIP.DyDWMqSH9rW_rFWVQfxxGAHaNK?w=187&h=333&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            alt="vfv"
          />
          <div className="postInfousername">jujutsukaisen</div>
          <div className="timingInfo">· 15 January</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://tse4.mm.bing.net/th/id/OIP.4xgJHKJbyskSlXjnAKbUfgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://tse4.explicit.bing.net/th/id/OIP.TsD6DyqdbzuiR_92pv3l-gHaJN?w=794&h=988&rs=1&pid=ImgDetMain&o=7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://tse3.mm.bing.net/th/id/OIP.fgwQeb80Hne3dmnV_v6cjQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
            />
          </div>
          <div className="noOfLikes">113k likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">jujutsukaisen</div>
          <div className="infoComment">Ep1.The Culling Game Part 1 </div>
        </div>

        <div className="noOfComment">View All 3.2K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>

      {/* ---------------------- POST 3 ---------------------- */}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://th.bing.com/th/id/OIP.3WNPKC75xiuLrceOrmehFgHaHa?w=215&h=215&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            alt="vfv"
          />
          <div className="postInfousername">Netflix</div>
          <div className="timingInfo">· 36 min</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/61d801133672135.61c301c3b05cd.jpg"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://expertphotography.b-cdn.net/wp-content/uploads/2018/10/cool-profile-pictures-retouching-1.jpg"
            />
            <img
              className="likeImg2"
              src="https://img.republicworld.com/all_images/ashish-chanchlani-1752318795689-16_9.webp?w=1280&h=720&q=75&format=webp"
            />
          </div>
          <div className="noOfLikes">112,426 likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">Netflix</div>
          <div className="infoComment">Binge-watch starts NOW.</div>
        </div>

        <div className="noOfComment">View All 572 Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>

      {/* ---------------------- POST 4 ---------------------- */}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://avatarfiles.alphacoders.com/375/375208.png"
            alt="vfv"
          />
          <div className="postInfousername">harrypotter</div>
          <div className="timingInfo">· 4 hours ago</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://tse4.mm.bing.net/th/id/OIP.ORXDYwimEMidoOsk_Dor7AHaHZ?rs=1&pid=ImgDetMain&o=7&rm=3"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://th.bing.com/th/id/OIP.3WNPKC75xiuLrceOrmehFgHaHa?w=215&h=215&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://tse3.mm.bing.net/th/id/OIP.upinMmQ9rcLRuU6bIql0uwHaGs?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
          </div>
          <div className="noOfLikes">9.6M likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">harrypotter</div>
          <div className="infoComment">Nose for the win... #hp_got_no_chill</div>
        </div>

        <div className="noOfComment">View All 3.6K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>
      

      {/*------------------------POST 5 ----------------------*/}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://wallpapers.com/images/hd/anime-all-characters-hd-97nt9y3x21h6s8bz.jpg"
            alt="vfv"
          />
          <div className="postInfousername">demonSlayer</div>
          <div className="timingInfo">· 23 September</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://animenewsindia.com/wp-content/uploads/2025/03/PicsArt_03-06-02.46.31-1024x1024.jpg"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://tse1.mm.bing.net/th/id/OIP.DyDWMqSH9rW_rFWVQfxxGAHaNK?w=187&h=333&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://tse1.mm.bing.net/th/id/OIP.kMgdALHV2LBRBIE3KKTn9wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
          </div>
          <div className="noOfLikes">12.3M likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">demonSlayer</div>
          <div className="infoComment">The Final Battle Begins...12th Sept</div>
        </div>

        <div className="noOfComment">View All 42K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>


      {/* ----------------------POST 6 -----------------------*/}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://th.bing.com/th/id/OIP.VaIc6gGoe-VqGp1URS-v7QHaEo?w=205&h=150&c=6&o=7&dpr=1.5&pid=1.7&rm=3"
            alt="vfv"
          />
          <div className="postInfousername">StrangerThings</div>
          <div className="timingInfo">· 26 November</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://dnm.nflximg.net/api/v6/2DuQlx0fM4wd1nzqm5BFBi6ILa8/AAAAQeHSBosv8l2X9RZuaT3ygZYs0XLLqa8vrpyBf1dTH8cjYR6sQsL26uyTNujyLkzvZKz3OyFvkd0u6PS-ZGcpyuRHnDLuYXucxhVMJxQXmZLlz88mnJ_jX5UymYsghaBfcEGD2RbIifQR7j4N5gGkvBDQ.jpg?r=473"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://tse3.mm.bing.net/th/id/OIP.kLk_I43sOc_jiqVH-Pwm3gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://th.bing.com/th/id/OIP.3WNPKC75xiuLrceOrmehFgHaHa?w=215&h=215&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            />
          </div>
          <div className="noOfLikes">15.9M likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">StrangerThings</div>
          <div className="infoComment">One last adventure begins </div>
        </div>

        <div className="noOfComment">View All 64.3K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>

      {/* ----------------------POST 7 -----------------------*/}
      <div className="post">
        <div className="postInfo">
          <img
            className="postInfoImg"
            src="https://tse1.mm.bing.net/th/id/OIP.qmIP6VKQH5IypVx8-udGpAHaHa?w=202&h=202&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            alt="vfv"
          />
          <div className="postInfousername">thefigurehideout</div>
          <div className="timingInfo">· 7 November</div>
        </div>

        <div className="postImg">
          <img
            className="postImage"
            src="https://tse2.mm.bing.net/th/id/OIP.AnQSXZCjsmtDFEmWmcTrdgHaKs?rs=1&pid=ImgDetMain&o=7&rm=3"
          />
        </div>

        <div className="iconsBlock">
          <div className="leftIcon">
            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "25px" }} />
            <SendOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>

          <div className="rightIcon">
            <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
          </div>
        </div>

        <div className="likeSection">
          <div className="imagesLike">
            <img
              className="likeImg"
              src="https://tse4.mm.bing.net/th/id/OIP.4Pxyw9S5n_YJZWhCHogvZgHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
            <img
              className="likeImg2"
              src="https://tse4.mm.bing.net/th/id/OIP.btnVcB9cXLgCdvEe4R2rEwHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3"
            />
          </div>
          <div className="noOfLikes">14.5K likes</div>
        </div>

        <div className="postAbout">
          <div className="postAboutName">thefigurehideout</div>
          <div className="infoComment">It’s a Wednesday thing.</div>
        </div>

        <div className="noOfComment">View All 12.3K Comments</div>

        <div className="commentSection">
          <div className="addComment">Add a comment...</div>
          <div className="rightIcon">
            <TagFacesIcon sx={{ fontSize: "15px" }} />
          </div>
        </div>
      </div>

    </div>  // <-- parent wrapper end
  );
};

export default Post;
//https://tse3.mm.bing.net/th/id/OIP.sYrOg6ovSyIC5U5639UXiQHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3