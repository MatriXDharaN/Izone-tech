import React, { useLayoutEffect } from "react";
import ball from "../.../../../../assets/ball.svg";
import { NavLink } from "react-router-dom";
import "./Hero.css";
import SplitType from "split-type";
import Scrollslide from "./../../../components/Scrollslide/Scrollslide";
import gsap from "gsap";

const Hero = () => {
  useLayoutEffect(() => {
    const heading = document.querySelector(".hero-head");
    const subhead = document.querySelectorAll(".hero-subhead");
    const heroBtn = document.querySelectorAll(".hero-btn");
    const ball = document.querySelectorAll(".ball");

    const split = new SplitType(heading, { types: "chars, words" });
    const chars = split.chars;

    const animateChars = (chars) => {
      return gsap.from(chars, {
        duration: 1,
        opacity: 0,
        x: 30,
        stagger: 0.06,
        ease: "expo.out(1)",
      });
    };

    const animateSubhead = (subhead) => {
      return gsap.from(subhead, {
        duration: 2,
        opacity: 0,
        y: 50,
        ease: "expo.out(1)",
      });
    };

    const animateButton = (heroBtn) => {
      return gsap.from(heroBtn, {
        duration: 2,
        opacity: 0,
        y: 50,
        ease: "expo.out(1)",
      });
    };

    const animateBall = (ball) => {
  const tl = gsap.timeline();

  tl.from(ball, {
    duration: 2,
    opacity: 0,
    y: 300,
    ease: "power3.out",
  });

  tl.to(ball, {
    y: -30,
    repeat: -1,
    yoyo: true,
    duration: 3,
    ease: "sine.inOut",
  });

  return tl;
};


    let ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.add(animateChars(chars), "1.6")
        .add(animateSubhead(subhead), "-=1.6")
        .add(animateButton(heroBtn), "-=1.6")
        .add(animateBall(ball), "-=3");
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-page">
      <div className="ball-container">
        <img src={ball} alt="ball" className="ball" />
      </div>
      <div className="hero-container">
        <h1 className="hero-head">
          Your Trusted Partner in
          <br /> Digital Innovation
        </h1>
        <p className="hero-subhead">
          Innovative solutions for a digital world, crafted to
          <br /> move your business forward
        </p>
        <NavLink to="/contact" className="hero-btn">
          Contact Us
        </NavLink>
      </div>
      <Scrollslide />
    </div>
  );
};

export default Hero;
