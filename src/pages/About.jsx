// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import profileImage from "../assets/profile.jpg"; // update path if needed
import "./About.css"; // import CSS file

const About = () => {
  return (
    <section className="about-section">
      {/* Section Heading */}
      <motion.h2
        className="about-heading"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About <span className="highlight">Me</span>
      </motion.h2>

      <div className="about-container">
        {/* Profile Image */}
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img src={profileImage} alt="Profile" />
        </motion.div>

        {/* About Content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p>
            Hi! I'm <span className="name">Sufiyan Pawaskar</span>, a passionate{" "}
            <span className="highlight">Full-Stack Developer</span> with expertise
            in building modern, responsive, and user-friendly web applications
            using <span className="react">React</span>,{" "}
            <span className="node">Node.js</span>, and modern CSS frameworks.
          </p>

          <p>
            I love creating elegant solutions to complex problems, optimizing
            performance, and delivering professional-grade applications that
            provide seamless user experiences.
          </p>

          <ul>
            <li>
              <strong className="highlight">📍 Location:</strong> Mumbai, India
            </li>
            <li>
              <strong className="highlight">📧 Email:</strong> sufiyanpawaskar43@gmail.com
            </li>
            <li>
              <strong className="highlight">📱 Phone:</strong> +91-7378621832
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
