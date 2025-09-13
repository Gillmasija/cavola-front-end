import React from "react";
import heroImg from "../assets/hero.png";
import "./../custom.css";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-content">
        <h1 className="hero-title">Learn Smarter with Cavola</h1>
        <p className="hero-subtitle">
          Personalized AI-driven learning and career guidance to help you
          achieve your goals faster.
        </p>
        <button className="hero-btn">Get Started</button>
      </div>
      <div className="hero-image">
        <img src={heroImg} alt="Learning Illustration" />
      </div>
    </section>
  );
};

export default Hero;
