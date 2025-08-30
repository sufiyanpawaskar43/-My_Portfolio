// src/pages/Portfolio.jsx
import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import project1 from "../assets/Project1.jpeg";
import project2 from "../assets/project2.png";
import resumePDF from "../assets/resume.pdf";
import './ResumeProject.css';
// import { i } from "framer-motion/client";

const Portfolio = () => {
  const projects = [
    {
      title: "Edufinder",
      description:
        "A modern web platform to help users discover educational institutes and courses across India, built with React and Framer Motion.",
      image: project1,
      link: "https://github.com/",
    },
    {
      title: "Hand gesture controlled presentation",
      description:
        "An innovative presentation tool that lets you navigate slides and control content using hand gestures, built with React and computer vision.",
      image: project2,
      link: "https://github.com/",
    },
    {
      title: "Portfolio Website",
      description:
        "A sleek and modern personal portfolio built with React and Framer Motion to showcase projects, skills, and experience.",
      image: project2,
      link: "https://github.com/",
    },
  ];

  const education = [
    {
      degree: "B.Sc. Computer Science",
      institute: "University of Mumbai",
      duration: "2024-2025",
    },
    {
      degree: "Higher Secondary Education",
      institute: "A.E Kalsekar College",
      duration: "2021-2022",
    },
    {
      degree: "Full Stack Web Development with Java",
      institute: "A.E Kalsekar College",
      duration: "2025-On Going",
    },
  ];

  return (
    <div>
      {/* ===== Projects Section ===== */}
      <section className="projects-section">
        <motion.h2
          className="projects-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          🚀 Projects
        </motion.h2>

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

      {/* ===== Resume Section ===== */}
      <section className="resume-section">
        <motion.h2
          className="resume-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          📄 Resume
        </motion.h2>

        <div className="resume-grid">
          <div>
            <h3 className="resume-subtitle">Education</h3>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                className="resume-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <h4 className="resume-role">{edu.degree}</h4>
                <p className="resume-meta">
                  {edu.institute} | {edu.duration}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="resume-download">
          <a href={resumePDF} target="_blank" rel="noopener noreferrer">
            ⬇ Download Resume
          </a>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
