import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../App.css";

const categoriesList = [
  "All",
  "Music",
  "Gaming",
  "Technology",
  "Sports",
  "Comedy",
  "News",
  "Education",
  "Lifestyle",
  "Travel",
];

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showMyVideos, setShowMyVideos] = useState(false);
  const navigate = useNavigate();

  // Fetch videos (either all or user videos)
  const fetchVideos = () => {
    const userId = localStorage.getItem("userId"); // assuming you stored it on login
    const url = showMyVideos
      ? `https://youtubeclone-api.onrender.com/video/get-by-user/${userId}`
      : "https://youtubeclone-api.onrender.com/video/get-all";

    axios
      .get(url)
      .then((res) => {
        const vids = res.data.videos || res.data.allVideos || [];
        setVideos(vids);
        setFilteredVideos(vids);
      })
      .catch((err) => console.error("❌ Error fetching videos:", err));
  };

  useEffect(() => {
    fetchVideos();
  }, [showMyVideos]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    filterVideos(searchQuery, selectedCategory);
  };

  // Handle category change
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    filterVideos(searchQuery, category);
  };

  // Filtering logic
  const filterVideos = (query, category) => {
    const lowerQuery = query.toLowerCase();

    const filtered = videos.filter((v) => {
      const matchTitle = v.title?.toLowerCase().includes(lowerQuery);
      const matchChannel = v.user_id?.channelName
        ?.toLowerCase()
        .includes(lowerQuery);
      const matchCategory =
        category === "All" ||
        v.category?.toLowerCase() === category.toLowerCase();

      return (matchTitle || matchChannel) && matchCategory;
    });

    setFilteredVideos(filtered);
  };

  return (
    <div className="home-wrapper">
      {/* --- Search Bar --- */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search videos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* --- Toggle Buttons --- */}
      <div className="toggle-bar">
        <button
          className={!showMyVideos ? "active-toggle" : ""}
          onClick={() => setShowMyVideos(false)}
        >
          All Videos
        </button>
        <button
          className={showMyVideos ? "active-toggle" : ""}
          onClick={() => setShowMyVideos(true)}
        >
          My Videos
        </button>
      </div>

      {/* --- Categories --- */}
      <div className="categories-bar">
        {categoriesList.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- Videos Grid --- */}
      {filteredVideos.length > 0 ? (
        <div className="videos-grid">
          {filteredVideos.map((video) => (
            <div
              className="video-card"
              key={video._id}
              onClick={() => navigate("/video", { state: video })}
            >
              <div className="thumbnail-container">
                <img
                  src={video.thumbnailUrl || "https://via.placeholder.com/350x200"}
                  alt={video.title}
                  className="video-thumbnail"
                />
              </div>

              <div className="video-details">
                <img
                  src={video.user_id?.logoUrl || "https://via.placeholder.com/50"}
                  alt="channel logo"
                  className="channel-avatar"
                />

                <div className="video-meta">
                  <h3 className="video-title">{video.title}</h3>
                  <p className="channel-name">
                    {video.user_id?.channelName || "Unknown Channel"}
                  </p>
                  <p className="video-stats">
                    {video.views || 0} views • {video.createdAt?.slice(0, 10)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-videos">No videos found</p>
      )}
    </div>
  );
};

export default Home;
