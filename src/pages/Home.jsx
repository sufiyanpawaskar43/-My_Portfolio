// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import "./Home.css"; // ✅ Import CSS file

const Home = () => {
  return (
    <section className="home-container">
      {/* Title */}
      <motion.h1
        className="home-title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I’m <span className="highlight">Sufiyan</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="home-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Full-Stack Developer ⚡ | React Enthusiast 💻 | Problem Solver 🧩
      </motion.p>

      {/* Button */}
      <motion.a
        href="#contact"
        className="home-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Get in Touch 🚀
      </motion.a>
    </section>
  );
};

export default Home;
