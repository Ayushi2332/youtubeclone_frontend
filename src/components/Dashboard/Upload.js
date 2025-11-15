import React, { useState } from 'react';
import axios from 'axios';

const Upload = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const videoHandler = (e) => {
    setVideo(e.target.files[0]);
  };

  const thumbnailHandler = (e) => {
    const file = e.target.files[0];
    setThumbnail(file);
    setImageUrl(URL.createObjectURL(file));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('tags', tags);
    formData.append('video', video);
    formData.append('thumbnail', thumbnail);

    axios.post('https://youtubeclone-api.onrender.com/video/upload', formData, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    })
      .then((res) => {
        setLoading(false);
        console.log(res.data);
        alert('✅ Video uploaded successfully!');
        setTitle('');
        setDescription('');
        setCategory('');
        setTags('');
        setVideo(null);
        setThumbnail(null);
        setImageUrl(null);
      })
      .catch((err) => {
        setLoading(false);
        console.error(err);
        alert(err.response?.data?.error || 'Something went wrong while uploading');
      });
  };

  return (
    <div className="upload-container">
      <h2>Upload Video</h2>
      <form onSubmit={submitHandler} className="upload-form">
        <input
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          placeholder="Title"
          required
        />
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Description"
          required
        ></textarea>

        <select
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          required
        >
          <option value="">Select Category</option>
          <option value="Music">Music</option>
          <option value="Movies">Movies</option>
          <option value="Technology">Technology</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
          <option value="Jobs">Jobs</option>
          <option value="Others">Others</option>
        </select>

        <textarea
          onChange={(e) => setTags(e.target.value)}
          value={tags}
          placeholder="Tags (comma separated)"
        ></textarea>

        <label>Select Video:</label>
        <input onChange={videoHandler} type="file" accept="video/*" required />

        <label>Select Thumbnail:</label>
        <input onChange={thumbnailHandler} type="file" accept="image/*" required />
        {imageUrl && (
          <img className="thumbnail" alt="thumbnail" src={imageUrl} />
        )}

        <button type="submit" disabled={isLoading}>
          {isLoading ? <i className="fa fa-spinner fa-spin"></i> : 'Upload'}
        </button>
      </form>
    </div>
  );
};

export default Upload;
