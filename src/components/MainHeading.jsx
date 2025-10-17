import React from "react";

const MainHeading = ({ showForm, submitStatus }) => {
  // Hide the heading when form is successfully submitted
  if (submitStatus === "success") {
    return null;
  }

  if (showForm) {
    return (
      <h1 className="main-heading compact">
        <div className="heading-line-1">Discover the</div>
        <div className="heading-line-2">Power of Legal AI</div>
      </h1>
    );
  }

  return (
    <h1 className={`main-heading ${showForm ? "compact" : ""}`}>
      <div className="heading-line-1">Be the first</div>
      <div className="heading-line-2">to know</div>
    </h1>
  );
};

export default MainHeading;
