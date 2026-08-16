import React from 'react';

const TechPill = ({ text, light = false }) => {
  return (
    <span className={light ? "tech-pill tech-pill-light" : "tech-pill"}>
      {text}
    </span>
  );
};

export default TechPill;
