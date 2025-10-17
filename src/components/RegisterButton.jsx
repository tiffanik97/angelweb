import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const RegisterButton = ({ onShowForm }) => {
  const [buttonText, setButtonText] = useState("Speed");
  const buttonTexts = ["Speed", "Smart", "Secure", "Register Interest"];

  useEffect(() => {
    let currentIndex = 0;
    let timeoutId;
    
    const changeText = () => {
      currentIndex = (currentIndex + 1) % buttonTexts.length;
      setButtonText(buttonTexts[currentIndex]);
      
      const delay = buttonTexts[currentIndex] === "Register Interest" ? 6000 : 2000;
      timeoutId = setTimeout(changeText, delay);
    };
    
    timeoutId = setTimeout(changeText, 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="register-btn-wrapper">
      <motion.button
        onClick={onShowForm}
        className="register-btn shiny-radial-gradient"
        initial={{ "--x": "100%", scale: 1 }}
        animate={{ "--x": "-100%" }}
        whileTap={{ scale: 0.97 }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          repeatDelay: 1,
          type: "spring",
          stiffness: 20,
          damping: 15,
          mass: 2,
          scale: {
            type: "spring",
            stiffness: 10,
            damping: 5,
            mass: 0.1,
          },
        }}
      >
        <div className="button-text-animate">
          <AnimatePresence mode="wait">
            <motion.span
              key={buttonText}
              className="shiny-linear-mask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.4,
                ease: "easeInOut"
              }}
            >
              {buttonText}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="shiny-linear-overlay" style={{ position: 'absolute', inset: 0, borderRadius: 0, padding: '2px' }} />
      </motion.button>
    </div>
  );
};

export default RegisterButton;
