import React from "react";
import aboutImg from "../assets/about.png";
import "./../custom.css";

const About = () => {
  return (
    <section id="about" className="about-section section">
      <div className="container about-container">
        <div className="about-text">
          <h2>About Cavola</h2>
          <p>
            Cavola is an AI-powered learning platform designed to make
            education more engaging and personalized. Our mission is to
            help students unlock their potential by combining adaptive
            technology with expert guidance.
          </p>
          <p>
            Whether you're preparing for exams or exploring career
            opportunities, Cavola ensures you stay ahead with tailored
            learning paths and real-time insights.
          </p>
        </div>
        <div className="about-image">
          <img src={aboutImg} alt="About Cavola" />
        </div>
      </div>
    </section>
  );
};

export default About;
