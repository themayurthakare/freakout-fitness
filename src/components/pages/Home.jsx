import React from "react";
import "./Home.css"; // Make sure this CSS file exists or create it
import { Navigate } from "react-router-dom";

export default function Home() {
  function dashboard() {
    Navigate("/dashboard");
  }

  return (
    <div className="home-background">
      <div className="home-content">
        <h1>Welcome to Freakout Fitness</h1>
        <p>Unleash your potential. Train hard. Get results.</p>
        <button
          className="cta-btn"
          onClick={() => {
            dashboard;
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
