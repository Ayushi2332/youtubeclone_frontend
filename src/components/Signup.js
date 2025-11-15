// src/components/Signup.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logoImg from "../assets/youtube logo.webp";
import "../App.css";

const Signup = () => {
  const [channelName, setChannelName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const fileHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!logo) return alert("Please upload a channel logo");
    setIsLoading(true);

    try {
      const fd = new FormData();
      fd.append("channelName", channelName);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("password", password);
      fd.append("logo", logo);

      // Use your backend URL (local or deployed)
      const url = process.env.REACT_APP_API_URL || "http://localhost:3000";
      const res = await axios.post(`${url}/user/signup`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // store token + user for later use
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userId", res.data.user._id);
        localStorage.setItem("channelName", res.data.user.channelName);
        localStorage.setItem("logoUrl", res.data.user.logoUrl);
      }

      alert(res.data.message || "Account created");
      navigate("/login");
    } catch (err) {
      console.error("Signup Error:", err);
      alert(err.response?.data?.error || "Something went wrong while signing up");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="wrapper-header">
        <img className="logo-image" alt="logo" src={logoImg} />
        <h2 className="c-name">YouTube Clone</h2>
      </div>

      <form className="form-wrapper" onSubmit={submitHandler}>
        <input required value={channelName} onChange={e => setChannelName(e.target.value)} placeholder="Channel Name" />
        <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" />
        <input required value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
        <input required value={phone} onChange={e => setPhone(e.target.value)} type="tel" placeholder="Phone" />
        <input required onChange={fileHandler} type="file" accept="image/*" />

        {preview && <img className="preview-image" alt="preview" src={preview} />}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Sign Up"}
        </button>

        <Link to="/login" className="link">Already have an account? Login here</Link>
      </form>
    </div>
  );
};

export default Signup;
