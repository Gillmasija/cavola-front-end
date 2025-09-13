import React from "react";
import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.png";
import blog3 from "../assets/blog3.png";
import "./../custom.css";

const Blog = () => {
  const blogs = [
    {
      img: blog1,
      title: "5 Ways AI is Changing Education",
      desc: "Explore how artificial intelligence is reshaping the learning experience for students.",
    },
    {
      img: blog2,
      title: "Choosing the Right Career Path",
      desc: "Tips and insights to help you make informed decisions about your future career.",
    },
    {
      img: blog3,
      title: "Personalized Learning: The Future",
      desc: "Why personalization matters and how Cavola makes learning smarter and more effective.",
    },
  ];

  return (
    <section id="blog" className="blog-section section">
      <div className="container">
        <h2>Latest from Our Blog</h2>
        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <div key={index} className="blog-card">
              <img src={blog.img} alt={blog.title} className="blog-img" />
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-desc">{blog.desc}</p>
              <a href="#" className="blog-link">Read More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
