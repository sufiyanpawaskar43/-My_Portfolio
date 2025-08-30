// src/pages/Projects.jsx
import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import project1 from "../assets/Project1.jpeg";
import project2 from "../assets/project2.png";
import "./Project.css";

const Projects = () => {
  const projects = [
    {
      title: "Edufinder",
        description:
          "A modern web platform to help users discover educational institutes and courses across India, built with React and Framer Motion.",

      image: project1,
      link: "https://sufiyanpawaskar43.github.io/EduFinder/",
    },
    {
      title: "Hand gesture controlled presentation",
      description:
        "An innovative presentation tool that lets you navigate slides and control content using hand gestures, built with React and computer vision.",
      image: project2,
      link: "https://github.com/sufiyanpawaskar43/Hand-gesture-controlled-presentaion",

    },
     {
      title: "Portfolio Website",
      description:
        "A sleek and modern personal portfolio built with React and Framer Motion to showcase projects, skills, and experience.",
      image: project2,
      link: "https://github.com/",

    },
  ];

  return (
    <section className="projects-section">
      {/* Section Heading */}
      <motion.h2
        className="projects-title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        🚀 Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
