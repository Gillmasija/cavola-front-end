import React from "react";
import feature1 from "../assets/feature1.png";
import feature2 from "../assets/feature2.png";
import feature3 from "../assets/feature3.png";
import "./../custom.css";

const Features = () => {
  const features = [
    {
      img: feature1,
      title: "Adaptive Learning",
      desc: "Our AI customizes lessons based on your unique pace and style of learning.",
    },
    {
      img: feature2,
      title: "Career Guidance",
      desc: "Get personalized career paths, resources, and skill recommendations.",
    },
    {
      img: feature3,
      title: "Progress Tracking",
      desc: "Monitor your progress with interactive dashboards and real-time feedback.",
    },
  ];

  return (
    <section className="features-section section">
      <div className="container">
        <h2>Why Choose Cavola?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <img src={feature.img} alt={feature.title} className="feature-icon" />
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
