// src/components/ProjectCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import "./Projectcard.css"; // Import CSS

const ProjectCard = ({ title, description, image, link }) => {
  return (
    <motion.div
      className="project-card"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Project Image */}
      <div className="project-image">
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Project Content */}
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <a href={link} target="_blank" rel="noopener noreferrer">
          View Project <FiExternalLink className="icon" />
        </a>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
