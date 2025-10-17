import React from "react";

const Header = ({ isCollapsed, onToggleCollapse }) => {
  return (
    <div className="header-wrapper">
      <div className="logo-wrapper">
        <img src="/angel_logo_2.png?v=2" alt="Angel Logo" />
      </div>
      <button onClick={onToggleCollapse} className="close-btn">
        <img src="/icons/close.png" alt="Close" className="close-icon" />
      </button>
    </div>
  );
};

export default Header;
