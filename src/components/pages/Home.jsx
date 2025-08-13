import React from "react";
import "./Home.css"; // Make sure this CSS file exists or create it

export default function Home() {
  return (
    <div className="home-background">
      <div className="home-content">
        <h1>Welcome to Freakout Fitness</h1>
        <p>Unleash your potential. Train hard. Get results.</p>
        <button className="cta-btn">Get Started</button>
      </div>
    </div>
  );
}