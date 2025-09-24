import React from "react";
import { useNavigate } from "react-router-dom";
import bg from '../assets/img/contactlist.png';
import "../index.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="home-landing"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textShadow: "1px 1px 4px #000",
      }}
    >
      <h1 className="welcome-text">
        Welcome to Contact List
      </h1>

      <button onClick={() => navigate("/add-contact")} className="btn-home">
        Add New Contact
      </button>

    </div>
  );
};

export default Home;
