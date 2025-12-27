import React, { useLayoutEffect } from "react";
import Marquee from "react-fast-marquee";
import "./Scrollslide.css";
import { gsap } from 'gsap';

const Scrollslide = () => {

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const scroller = document.querySelector(".scrolls");
      gsap.from(scroller, {
        duration: 2,
        opacity: 0,
        y: 50,
        ease: "expo.out(1)",
        delay: "4"
      })

    });

    return () => ctx.revert();
  })

  return (
    <div className="scrolls">
      <Marquee speed={70}>
        <div className="scrollslide">
          <span>iZONE TECHNOLOGY</span>
          <span>✹</span>
          <span>iZONE TECHNOLOGY</span>
          <span>✹</span>
          <span>iZONE TECHNOLOGY</span>
          <span>✹</span>
          <span>iZONE TECHNOLOGY</span>
          <span>✹</span>
        </div>
      </Marquee>
    </div>
  );
};

export default Scrollslide;
