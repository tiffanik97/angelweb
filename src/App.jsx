import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Colors
import { Colors } from "./utils/colors";

// Components
import Header from "./components/Header";
import MainHeading from "./components/MainHeading";
import RegisterButton from "./components/RegisterButton";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzfrKFo2sURkIdkJ_4zEcWquX6-YlMVCXFE4e86VFpw_E-7qmHNQe8t_x0N_NSswoOXdg/exec";

  // Handle form submission
  const handleFormSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      setSubmitStatus(null);

      const fd = new FormData();
      fd.append("name", values.name);
      fd.append("email", values.email);
      fd.append("company", values.company);
      fd.append("mobile", values.mobile);
      fd.append("newsletter", values.newsletter ? "Yes" : "No");

      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: fd,
      });

      // Wait 1 second before showing success message with confetti
      setTimeout(() => {
        setSubmitStatus("success");
        resetForm();
      }, 1000);
    } catch (err) {
      setSubmitStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  // Auto-redirect after successful submission
  useEffect(() => {
    if (submitStatus === "success") {
      const timer = setTimeout(() => {
        setSubmitStatus(null);
        setShowForm(false);
      }, 5000); // 5 seconds

      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Hamburger Menu Button */}
        {isCollapsed && (
          <button onClick={() => setIsCollapsed(false)} className="hamburger-btn">
            ☰
          </button>
        )}

        {/* Left Panel */}
        <div className={`left-panel-wrapper text-white ${isCollapsed ? "collapsed" : ""}`}>
          <div className="left-panel-content">
            <Header isCollapsed={isCollapsed} onToggleCollapse={() => setIsCollapsed(!isCollapsed)} />
            
            <div>
              {showForm && submitStatus !== "success" && (
                <div className="back-btn-row">
                  <button onClick={() => setShowForm(false)} type="button" className="back-btn">
                    <span className="back-btn-arrow">←</span>
                  </button>
                </div>
              )}
              <MainHeading showForm={showForm} submitStatus={submitStatus} />
              
              {!showForm && submitStatus !== "success" && (
                <div className="subtitle-row">
                  <p className="subtitle">& stay ahead in the future of law</p>
                </div>
              )}

              {!showForm ? (
                <RegisterButton onShowForm={() => setShowForm(true)} />
              ) : (
                <ContactForm submitStatus={submitStatus} onSubmit={handleFormSubmit} />
              )}
            </div>

            <Footer />
          </div>
        </div>

        {/* Right Panel */}
        <div className={`right-panel ${isCollapsed ? "expanded" : ""}`}>
          <div className="video-container">
            <video autoPlay loop muted playsInline>
              <source src="/videobg/angelofficialbg.mp4" type="video/mp4" />
            </video>
            <div className="video-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
