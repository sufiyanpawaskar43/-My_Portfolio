// src/pages/Skills.jsx
import React from "react";
import { motion } from "framer-motion";
import "./Skills.css"; // ✅ Import CSS

const Skills = () => {
  const skills = [
    { skill: "React", percent: 95 },
    { skill: "JavaScript (ES6+)", percent: 90 },
    { skill: "Node.js", percent: 85 },
    { skill: "CSS & Styling", percent: 90 },
    { skill: "Python", percent: 80 },
    { skill: "SQL & MongoDB", percent: 85 },
  ];

  return (
    <section className="skills-section">
      {/* Heading */}
      <motion.h2
        className="skills-title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        ⚡ My Skills
      </motion.h2>

      {/* Skills List */}
      <div className="skills-container">
        {skills.map((s, i) => (
          <motion.div
            key={i}
            className="skill-card"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <div className="skill-header">
              <span className="skill-name">{s.skill}</span>
              <span className="skill-percent">{s.percent}%</span>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${s.percent}%` }}
                transition={{ duration: 1.2, delay: i * 0.3 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
