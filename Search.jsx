import React, { useState } from "react";
import "./Search.css";

const Search = () => {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("Posts");

  // FILTER OPTIONS
  const filters = ["Posts", "People", "Audio", "Hashtags", "Reels"];

  // STATIC IMAGE URLS (you can replace/add your own)
  const images = [
    "https://tse3.mm.bing.net/th/id/OIP.X_zWzZA-k814ufdoORrZkwHaJL?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse1.mm.bing.net/th/id/OIP.ygBWSSl4mMpaYxRH1mEAhgHaEL?w=321&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    "https://static.wikia.nocookie.net/e75c04be-b7b5-42a9-8060-63aad339a0b5/scale-to-width/755",
    "https://images.news9live.com/wp-content/uploads/2023/03/cropped-2..jpg",
    "https://tse4.mm.bing.net/th/id/OIP.FwR7nMNqXt2dQ9v3DgqbUwHaHa?w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse2.mm.bing.net/th/id/OIP.rWfCKU3-WniTziZE7jzXgQHaHQ?w=202&h=198&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/4d04d46d-481e-452a-9bfd-75a8c1cc65a3/dfky9as-4506380c-e830-4a1c-9c58-c038dee1de06.png",
    "https://images.unsplash.com/photo-1521354719423-661a3204204f?w=600&auto=format&fit=crop&q=60",
    "https://tse3.mm.bing.net/th/id/OIP.8WFGdpMGYqtUgUd3r8UxwgHaHZ?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse4.mm.bing.net/th/id/OIP.NgDOQWzeP1xH9tWhFDPUCAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse3.mm.bing.net/th/id/OIP.jIBLUFF1dIlDYmtyg-sQCwHaLH?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    "https://tse4.mm.bing.net/th/id/OIP.a0ydysC83yf-HSHnV2n4hgHaKe?rs=1&pid=ImgDetMain&o=7&rm=3",
  ];

  return (
    <div className="searchContainer">
      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="🔍 Search"
        className="searchInput"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {/* FILTER BLOCKS */}
      <div className="searchFilters">
        {filters.map((item) => (
          <div
            key={item}
            className={`filterChip ${activeFilter === item ? "active" : ""}`}
            onClick={() => setActiveFilter(item)}
          >
            {item}
          </div>
        ))}
      </div>

      {/* IMAGE GRID */}
      <div className="searchPostGrid">
        {images.map((img, index) => (
          <div className="searchPost" key={index}>
            <img src={img} alt="post" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;

