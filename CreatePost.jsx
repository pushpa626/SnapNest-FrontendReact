import React, { useState, useRef } from "react";
import "../createpost/CreatePost.css";
import CapGenie from "../../assets/CapGenie.png";
import { usePosts } from "../../context/PostContext";  // ✅ NEW
import profileImg from "../../assets/Profile.png";     // ✅ NEW

function CreatePost() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);        // ✅ NEW
  const [captions, setCaptions] = useState([]);
  const [hashtags, setHashtags] = useState([]);
  const [captionBox, setCaptionBox] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Aesthetic");
  const [loading, setLoading] = useState(false);           // ✅ NEW
  const [shared, setShared] = useState(false);             // ✅ NEW

  const fileInputRef = useRef();
  const { addPost } = usePosts();                          // ✅ NEW

  const categories = [
    "Aesthetic", "Funny", "Relatable", "Motivational",
    "Sassy", "Emotional", "Love", "Travel",
    "Fashion", "Food", "Quote", "Chill",
    "Trendy", "Poetic", "Nostalgic"
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setImageFile(file);   // ✅ NEW
      setShared(false);     // ✅ reset shared state
    }
  };

  const handleChooseFile = () => {
    fileInputRef.current.click();
  };

  const generateAIContent = async () => {
    const file = fileInputRef.current.files[0];
    if (!file) { alert("Please upload an image first!"); return; }

    setLoading(true);  // ✅ NEW

    const formData = new FormData();
    formData.append("image", file);
    formData.append("category", selectedCategory);

    try {
      const res = await fetch("http://localhost:5000/generate-ai", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setCaptions(data.captions || []);
      setHashtags(data.hashtags || []);
    } catch (error) {
      console.error("AI Error:", error);
      alert("Error generating AI content");
    } finally {
      setLoading(false);  // ✅ NEW
    }
  };

  const handleCaptionClick = (text) => {
    setCaptionBox(text);
  };

  const handleHashtagClick = (tag) => {
    setCaptionBox((prev) => prev + " " + tag);
  };

  // ✅ NEW — Share Post handler
  const handleShare = () => {
    if (!selectedImage) { alert("Please upload an image!"); return; }
    if (!captionBox.trim()) { alert("Please write or select a caption!"); return; }

    const newPost = {
      id: Date.now(),
      image: selectedImage,
      caption: captionBox,
      username: "Jane",
      handle: "@eleven",
      userImg: profileImg,
      time: "Just now",
      likes: 0,
    };


    addPost(newPost);
    setShared(true);

    // Reset form
    setSelectedImage(null);
    setImageFile(null);
    setCaptions([]);
    setHashtags([]);
    setCaptionBox("");
    fileInputRef.current.value = "";
  };

  return (
    <div className="createPostContainer">

      <h2 className="createTitle">Create New Post</h2>

      <div className="postWrapper">

        {/* SUCCESS MESSAGE */}
        {shared && (
          <div style={{
            width: "500px",
            padding: "16px",
            background: "linear-gradient(90deg, rgba(0,102,255,0.1), rgba(216,206,14,0.1))",
            borderRadius: "14px",
            border: "1.5px solid #0066ff",
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "15px",
            fontWeight: "500",
            color: "#0066ff"
          }}>
            🎉 Post shared! Check your Home feed and Profile.
          </div>
        )}

        {/* IMAGE UPLOAD */}
        <div className="uploadBox" onClick={handleChooseFile}>
          {!selectedImage ? (
            <div className="uploadContent">
              <div className="uploadIcon">⬆️</div>
              <p>Click to upload image</p>
              <span>or drag & drop</span>
            </div>
          ) : (
            <img src={selectedImage} alt="preview" className="previewImage" />
          )}
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          hidden
        />

        {selectedImage && (
          <button className="changeBtn" onClick={handleChooseFile}>
            Change Image
          </button>
        )}

        {/* AI CAPTION CARD */}
        {selectedImage && (
          <div className="card">
            <h3 className="cardTitle">
              <img src={CapGenie} alt="genie" className="titleIcon" />
              CapGenie - AI Caption Suggestions
            </h3>

            <div className="chips">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className={selectedCategory === cat ? "chip active" : "chip"}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </span>
              ))}
            </div>

            <button
              className="gradientBtn"
              onClick={generateAIContent}
              disabled={loading}
            >
              {loading ? "✨ Generating..." : "✨ Generate AI Captions & Hashtags"}
            </button>

            <div className="suggestions">
              {captions.map((c, i) => (
                <div key={i} onClick={() => handleCaptionClick(c)}>{c}</div>
              ))}
            </div>
          </div>
        )}

        {/* HASHTAGS */}
        {selectedImage && hashtags.length > 0 && (
          <div className="card">
            <h3 className="cardTitle">
              <img src={CapGenie} alt="genie" className="titleIcon" />
              Generated Hashtags
            </h3>
            <div className="hashtags">
              {hashtags.map((tag, i) => (
                <span key={i} onClick={() => handleHashtagClick(tag)}>{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* CAPTION BOX */}
        {selectedImage && (
          <div className="card">
            <h3 className="cardTitle">Caption</h3>
            <textarea
              value={captionBox}
              onChange={(e) => setCaptionBox(e.target.value)}
              placeholder="Write a caption... or select from AI suggestions above"
            />
          </div>
        )}

        {/* SHARE BUTTON */}
        {selectedImage && (
          <button className="shareBtn" onClick={handleShare}>
            🚀 Share Post
          </button>
        )}

      </div>
    </div>
  );
}

export default CreatePost;


// -----Worked ----
// import React, { useState, useRef } from "react";
// import "../createpost/CreatePost.css";
// import CapGenie from "../../assets/CapGenie.png";

// function CreatePost() {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [captions, setCaptions] = useState([]);
//   const [hashtags, setHashtags] = useState([]);
//   const [captionBox, setCaptionBox] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("Aesthetic");
                                                                                                                                               
//   const fileInputRef = useRef();

//   const categories = [
//     "Aesthetic", "Funny", "Relatable", "Motivational",
//     "Sassy", "Emotional", "Love", "Travel",
//     "Fashion", "Food", "Quote", "Chill",
//     "Trendy", "Poetic", "Nostalgic"
//   ];

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setSelectedImage(URL.createObjectURL(file));
//     }
//   };

//   const handleChooseFile = () => {
//     fileInputRef.current.click();
//   };

//   // 🔥 NEW AI FUNCTION (image आधारित)
//   const generateAIContent = async () => {
//     const file = fileInputRef.current.files[0];

//     if (!file) {
//       alert("Please upload an image first!");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("image", file);
//     formData.append("category", selectedCategory);

//     try {
//       const res = await fetch("http://localhost:5000/generate-ai", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();

//       setCaptions(data.captions || []);
//       setHashtags(data.hashtags || []);

//     } catch (error) {
//       console.error("AI Error:", error);
//       alert("Error generating AI content");
//     }
//   };

//   const handleCaptionClick = (text) => {
//     setCaptionBox(text);
//   };

//   const handleHashtagClick = (tag) => {
//     setCaptionBox((prev) => prev + " " + tag);
//   };

//   return (
//     <div className="createPostContainer">

//       {/* 🔥 TOP TITLE */}
//       <h2 className="createTitle">Create New Post</h2>

//       {/* 🔥 DASHED WRAPPER */}
//       <div className="postWrapper">

//         {/* IMAGE */}
//         <div className="uploadBox" onClick={handleChooseFile}>
//           {!selectedImage ? (
//             <div className="uploadContent">
//               <div className="uploadIcon">⬆️</div>
//               <p>Click to upload image</p>
//               <span>or drag & drop</span>
//             </div>
//           ) : (
//             <img src={selectedImage} alt="preview" className="previewImage" />
//           )}
//         </div>

//         <input
//           type="file"
//           ref={fileInputRef}
//           onChange={handleFileChange}
//           hidden
//         />

//         {/* CHANGE IMAGE */}
//         {selectedImage && (
//           <button className="changeBtn" onClick={handleChooseFile}>
//             Change Image
//           </button>
//         )}

//         {/* CAPTION AI CARD */}
//         {selectedImage && (
//           <div className="card">
//             <h3 className="cardTitle">
//               <img src={CapGenie} alt="genie" className="titleIcon" />
//               CapGenie - AI Caption Suggestions
//             </h3>

//             <div className="chips">
//               {categories.map((cat) => (
//                 <span
//                   key={cat}
//                   className={selectedCategory === cat ? "chip active" : "chip"}
//                   onClick={() => setSelectedCategory(cat)}
//                 >
//                   {cat}
//                 </span>
//               ))}
//             </div>

//             {/* 🔥 ONE BUTTON FOR BOTH */}
//             <button className="gradientBtn" onClick={generateAIContent}>
//               ✨ Generate AI Captions & Hashtags
//             </button>

//             <div className="suggestions">
//               {captions.map((c, i) => (
//                 <div key={i} onClick={() => handleCaptionClick(c)}>
//                   {c}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* HASHTAG CARD */}
//         {selectedImage && hashtags.length > 0 && (
//           <div className="card">
//             <h3 className="cardTitle">
//               <img src={CapGenie} alt="genie" className="titleIcon" />
//               Generated Hashtags
//             </h3>

//             <div className="hashtags">
//               {hashtags.map((tag, i) => (
//                 <span key={i} onClick={() => handleHashtagClick(tag)}>
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* CAPTION BOX */}
//         {selectedImage && (
//           <div className="card">
//             <h3 className="cardTitle">Caption</h3>
//             <textarea
//               value={captionBox}
//               onChange={(e) => setCaptionBox(e.target.value)}
//               placeholder="Write a caption... or select from AI suggestions above"
//             />
//           </div>
//         )}

//         {/* SHARE */}
//         {selectedImage && (
//           <button className="shareBtn">Share Post</button>
//         )}

//       </div>
//     </div>
//   );
// }

// export default CreatePost;

// import React, { useState, useRef } from "react";
// import "../createpost/CreatePost.css";
// // import CapGenie from "../assets/CapGenie.png";

// function CreatePost() {
//   const [selectedImage, setSelectedImage] = useState(null);

//   // ✅ AI + FLOW STATES
//   const [prompt, setPrompt] = useState("");
//   const [caption, setCaption] = useState("");
//   const [hashtags, setHashtags] = useState("");
//   const [showNext, setShowNext] = useState(false);

//   const fileInputRef = useRef();

//   const handleChooseFile = () => {
//     fileInputRef.current.click();
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setSelectedImage(URL.createObjectURL(file));
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     const file = e.dataTransfer.files[0];
//     if (file) {
//       setSelectedImage(URL.createObjectURL(file));
//     }
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   // ✅ API FUNCTIONS
//   const generateCaption = async () => {
//     const res = await fetch("http://localhost:5000/generate-caption", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ prompt }),
//     });

//     const data = await res.json();
//     setCaption(data.caption);
//   };

//   const generateHashtags = async () => {
//     const res = await fetch("http://localhost:5000/generate-hashtags", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ prompt }),
//     });

//     const data = await res.json();
//     setHashtags(data.hashtags);
//   };

//   return (
//     <div className="createPostContainer">
//       <h2 className="createTitle">Create New Post</h2>

//       {/* ✅ UPLOAD */}
//       <div
//         className="uploadBox"
//         onClick={handleChooseFile}
//         onDrop={handleDrop}
//         onDragOver={handleDragOver}
//       >
//         {!selectedImage ? (
//           <div className="uploadContent">
//             <div className="uploadIcon">⬆️</div>
//             <p>Click to upload image</p>
//             <span className="smallText">or drag & drop</span>
//           </div>
//         ) : (
//           <img src={selectedImage} alt="preview" className="previewImage" />
//         )}
//       </div>

//       <input
//         type="file"
//         accept="image/*"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//         style={{ display: "none" }}
//       />

//       {/* ✅ NEXT BUTTON */}
//       {selectedImage && !showNext && (
//         <button
//           className="nextButton"
//           onClick={() => setShowNext(true)}
//         >
//           Next
//         </button>
//       )}

//       {/* ✅ STEP 2 UI (ONLY AFTER NEXT CLICK) */}
//       {selectedImage && showNext && (
//         <>
//           {/* PROMPT INPUT */}
//           <input
//             type="text"
//             placeholder="Describe your post (e.g. crochet sunflower keychain 🌻)"
//             value={prompt}
//             onChange={(e) => setPrompt(e.target.value)}
//             className="promptInput"
//           />

//           {/* AI BUTTONS */}
//           <div className="aiButtons">
//             <button onClick={generateCaption}>✨ Generate Caption</button>
//             <button onClick={generateHashtags}>🔥 Generate Hashtags</button>
//           </div>

//           {/* OUTPUT */}
//           {caption && <p className="aiOutput">{caption}</p>}
//           {hashtags && <p className="aiOutput">{hashtags}</p>}
//         </>
//       )}
//     </div>
//   );
// }

// export default CreatePost;
