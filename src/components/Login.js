// src/components/Login.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logoImg from "../assets/youtube logo.webp";
import "../App.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = process.env.REACT_APP_API_URL || "http://localhost:3000";
      const res = await axios.post(`${url}/user/login`, { email, password });

      // set localStorage for other pages
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);
      localStorage.setItem("channelName", res.data.user.channelName);
      localStorage.setItem("logoUrl", res.data.user.logoUrl);

      alert(res.data.message || "Logged in");
      navigate("/dashboard/home"); // or wherever you want to go
    } catch (err) {
      console.error("Login error:", err);
      alert(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="wrapper-header">
        <img className="logo-image" alt="logo" src={logoImg} />
        <h2 className="c-name">YouTube Clone</h2>
      </div>

      <form className="form-wrapper" onSubmit={submitHandler}>
        <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" />
        <input required value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
        <button type="submit" disabled={isLoading}>{isLoading ? "Logging in..." : "Login"}</button>
        <Link to="/signup" className="link">Create an account</Link>
      </form>
    </div>
  );
};

export default Login;
