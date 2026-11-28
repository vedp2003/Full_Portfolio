import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";
import "./Navbar.scss";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    const introduction = document.querySelector(".introduction");
    if (!navbar || !introduction) return;

    const adjustIntroductionMargin = () => {
      introduction.style.marginTop = `${navbar.offsetHeight}px`;
    };

    adjustIntroductionMargin();
    const observer = new ResizeObserver(adjustIntroductionMargin);
    observer.observe(navbar);
    window.addEventListener("load", adjustIntroductionMargin);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", adjustIntroductionMargin);
    };
  }, []);

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="container">
        <div className="logo">
          <ScrollLink to="introduction" smooth={true} duration={500} onClick={closeMenu}>
            <motion.span
              whileHover={{ scale: 1.2, color: "#4A90E2" }}
              style={{ fontSize: "1.8rem", fontWeight: "bold" }}
            >
              Ved<span style={{ color: "#4A90E2" }}>Portfolio</span>
            </motion.span>
          </ScrollLink>
        </div>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <ScrollLink to="about-me" smooth={true} duration={500} offset={-80} onClick={closeMenu}>
              <motion.span whileHover={{ scale: 1.2, color: "#4A90E2" }}>
                About-Me
              </motion.span>
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="skills" smooth={true} duration={500} offset={-80} onClick={closeMenu}>
              <motion.span whileHover={{ scale: 1.2, color: "#4A90E2" }}>
                Skills & Certs
              </motion.span>
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="projects" smooth={true} duration={500} onClick={closeMenu}>
              <motion.span whileHover={{ scale: 1.2, color: "#4A90E2" }}>
                Projects
              </motion.span>
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="contact" smooth={true} duration={500} onClick={closeMenu}>
              <motion.span whileHover={{ scale: 1.2, color: "#4A90E2" }}>
                Contact
              </motion.span>
            </ScrollLink>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
