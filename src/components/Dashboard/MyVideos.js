import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyVideos = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getOwnVideo();
  }, []);

  // ✅ Fetch all user's videos
  const getOwnVideo = () => {
    axios.get('https://youtubeclone-api.onrender.com/video/own-video', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    })
      .then((res) => {
        console.log("✅ Your Videos:", res.data);
        setVideos(res.data.videos || res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching videos:", err.response?.data || err);
      });
  };

  // 🗑️ Delete a video
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      await axios.delete(`https://youtubeclone-api.onrender.com/video/delete/${id}`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
      });
      alert("✅ Video deleted successfully!");
      setVideos(videos.filter((vid) => vid._id !== id));
    } catch (err) {
      console.error("❌ Error deleting video:", err.response?.data || err);
      alert("❌ Failed to delete video!");
    }
  };

  // ✏️ Edit (Update title)
  const handleEdit = async (id, oldTitle) => {
    const newTitle = prompt("Enter new title:", oldTitle);
    if (!newTitle || newTitle === oldTitle) return;

    try {
      await axios.put(
        `https://youtubeclone-api.onrender.com/video/update/${id}`,
        { title: newTitle },
        {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        }
      );
      alert("✅ Title updated successfully!");
      getOwnVideo();
    } catch (err) {
      console.error("❌ Error updating video:", err.response?.data || err);
      alert("❌ Failed to update video!");
    }
  };

  return (
    <div className="my-videos-container">
      <h2 className="text-xl font-bold mb-4">My Uploaded Videos</h2>

      <table className="videos-table border-collapse w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Video</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Like & Dislike</th>
            <th className="border p-2">Delete</th>
            <th className="border p-2">Edit</th>
          </tr>
        </thead>
        <tbody>
          {videos.length > 0 ? (
            videos.map((vid) => (
              <tr key={vid._id} className="text-center">
                <td className="border p-2">
                  <video width="120" controls>
                    <source src={vid.videoUrl} type="video/mp4" />
                  </video>
                </td>
                <td className="border p-2">{vid.title}</td>
                <td className="border p-2">{new Date(vid.createdAt).toLocaleDateString()}</td>
                <td className="border p-2">
                  {vid.likes} 👍 / {vid.dislikes} 👎
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(vid._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => handleEdit(vid._id, vid.title)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="border p-2 text-center">
                No videos found 😕
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyVideos;
