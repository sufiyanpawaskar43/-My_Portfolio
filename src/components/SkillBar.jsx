// src/components/SkillBar.jsx
import React from "react";
import { motion } from "framer-motion";
import "./SkillBar.css"; // Import CSS

const SkillBar = ({ skill, percent }) => {
  return (
    <div className="skill-bar-container">
      {/* Skill Header */}
      <div className="skill-header">
        <span className="skill-name">{skill}</span>
        <span className="skill-percent">{percent}%</span>
      </div>

      {/* Progress Bar */}
      <div className="skill-progress">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
