// src/components/FeatureCard/FeatureCard.jsx
import React from "react";
import "./FeatureCard.css";
import ArrowIcon from './ArrowIcon';

const FeatureCard = ({
  title,
  subtitle,
  linkText = "Learn More",
  onClick,
  icon,
  className = "",
}) => {
  return (
    <div className={`card sweeperCard o-hidden ${className}`}>
      <div className="containers">
        <div className="icon">
          {icon}
        </div>

        <div className="title my-3">{title}</div>

        <div className="subtitle">{subtitle}</div>

        <div className="linkMore mt-3" onClick={onClick}>
          {linkText}
          <ArrowIcon />
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
