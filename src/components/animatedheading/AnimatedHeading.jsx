// src/components/AnimatedHeading/AnimatedHeading.jsx
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const AnimatedHeading = ({
  text,
  as: Tag = "h1",
  className = "",
  start = "top 60%",
  end = "top 30%",
  stagger = 0.06,
  yPercent = 100,
  ease = "power3.out",
}) => {
  const headRef = useRef(null);

  useLayoutEffect(() => {
    const el = headRef.current;
    if (!el) return;

    const split = new SplitType(el, { types: "chars" });

    gsap.from(split.chars, {
      scrollTrigger: {
        trigger: el,
        start,
        end,
      },
      opacity: 0,
      yPercent,
      stagger,
      ease,
    });

    return () => {
      split.revert(); // 🔥 very important cleanup
    };
  }, [start, end, stagger, yPercent, ease]);

  return (
    <Tag ref={headRef} className={className}>
      {text}
    </Tag>
  );
};

export default AnimatedHeading;
