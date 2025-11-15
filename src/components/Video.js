import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Video = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [videoData, setVideoData] = useState(null);
  const [suggested, setSuggested] = useState([]);

  useEffect(() => {
    if (!location.state || !location.state._id) {
      navigate("/");
      return;
    }

    // Fetch the selected video
    axios
      .get(`https://youtubeclone-api.onrender.com/video/${location.state._id}`)
      .then((res) => {
        console.log("🎥 Single Video Data:", res.data);
        setVideoData(res.data.video);
      })
      .catch((err) => {
        console.error("❌ Error fetching video details:", err);
      });

    // Fetch suggested videos
    axios
      .get("https://youtubeclone-api.onrender.com/video/all")
      .then((res) => {
        setSuggested(res.data.videos || []);
      })
      .catch((err) => console.error("❌ Error fetching suggested:", err));
  }, [location, navigate]);

  const openSuggestedVideo = (video) => {
    navigate("/video", { state: video });
  };

  if (!videoData) {
    return (
      <div className="loading-container">
        <p>Loading video...</p>
      </div>
    );
  }

  return (
    <div className="wrapper">
      {/* ---------- Main Video Section ---------- */}
      <div className="video-and-comment">
        <video
          className="video-box"
          src={videoData.videoUrl}
          controls
          autoPlay
        />

        {/* --- Video Info --- */}
        <div className="video-info">
          <h2 className="video-title">{videoData.title}</h2>
          <p className="video-description">{videoData.description}</p>

          <div className="video-stats">
            <span>👁 {videoData.views} views</span>
            <span>👍 {videoData.likes}</span>
            <span>👎 {videoData.dislike}</span>
          </div>

          {/* --- Channel Info --- */}
          <div className="channel-info">
            <img
              className="channel-logo"
              alt="channel logo"
              src={videoData.user_id?.logoUrl || "https://via.placeholder.com/80"}
            />
            <div>
              <p className="channel-name">
                {videoData.user_id?.channelName || "Unknown Channel"}
              </p>
              <p className="subscribers">
                {videoData.user_id?.subscribers || 0} Subscribers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Suggested Videos ---------- */}
      <div className="suggested-videos">
        <h3>Suggested Videos</h3>

        {suggested.length > 0 ? (
          suggested
            .filter((v) => v._id !== videoData._id) // exclude current
            .map((vid) => (
              <div
                key={vid._id}
                className="suggested-video-card"
                onClick={() => openSuggestedVideo(vid)}
              >
                <img
                  src={vid.thumbnailUrl || "https://via.placeholder.com/150"}
                  alt={vid.title}
                  className="suggested-thumbnail"
                />
                <div className="suggested-info">
                  <p className="suggested-title">{vid.title}</p>
                  <p className="suggested-channel">
                    {vid.user_id?.channelName || "Unknown Channel"}
                  </p>
                </div>
              </div>
            ))
        ) : (
          <p>No suggested videos found.</p>
        )}
      </div>
    </div>
  );
};

export default Video;
