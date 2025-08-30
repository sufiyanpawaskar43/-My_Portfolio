import React from "react"; 
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const icons = [
    { icon: <FaGithub />, link: "https://github.com/" },
    { icon: <FaLinkedin />, link: "https://linkedin.com/" },
    { icon: <FaEnvelope />, link: "mailto:example@gmail.com" },
  ];

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-glow"></div>
      <div className="footer-container">
        {/* Copyright */}
        <p className="footer-text">
          &copy; {new Date().getFullYear()}{" "}
          <span className="footer-name">Sufiyan Pawaskar</span>. All Rights Reserved.
        </p>

        {/* Links */}
        <div className="footer-links">
          {icons.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
            >
              {item.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
