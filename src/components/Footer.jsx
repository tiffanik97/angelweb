import React from "react";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <span className="footer-text">Join the Conversation:</span>
      <div className="social-icons">
        <a href="https://www.linkedin.com/in/angel-397941388/" target="_blank" rel="noopener noreferrer" className="social-link">
          <Linkedin className="social-icon" />
        </a>
      </div>
    </div>
  );
};

export default Footer;
