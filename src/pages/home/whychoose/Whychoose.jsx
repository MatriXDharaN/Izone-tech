import React from "react";
import AnimatedHeading from "./../../../components/animatedheading/AnimatedHeading";
import "./Whychoose.css";
import FeatureCard from "../../../components/featurecard/FeatureCard";
import DefaultIcon from "../../../components/featurecard/DefaultIcon";

const Whychoose = () => {
  return (
    <div className="why-choose">
      <AnimatedHeading text="Why Choose Us" />
      <div className="why-choose-cont">
        <FeatureCard
          title="High Quality"
          subtitle="Our Ultimate Aim is to Maintain High Quality Of Service to Our Customers"
          icon={<DefaultIcon />}
        />
      </div>
    </div>
  );
};

export default Whychoose;
