// src/pages/Contact.jsx
import React, { useRef } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import "./Contact.css"; // ✅ Import custom CSS

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
        },
        () => {
          alert("❌ Failed to send message.");
        }
      );
    e.target.reset();
  };

  return (
    <section className="contact-section">
      {/* Section Heading */}
      <motion.h2
        className="contact-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Contact <span>Me</span>
      </motion.h2>

      {/* Form Container */}
      <motion.form
        ref={form}
        onSubmit={sendEmail}
        className="contact-form"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" rows="5" required />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send Message 🚀
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;
