import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import "./custom.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Blog />
      <Footer />
    </>
  );
}

export default App;
