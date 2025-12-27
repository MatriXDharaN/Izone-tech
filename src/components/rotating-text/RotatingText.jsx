import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import SplitType from 'split-type';

const RotatingText = () => {
  const textRef = useRef(null);

  useEffect(() => {
    
    const split = new SplitType(textRef.current, { types: 'chars, words' });
    const chars = split.chars;

    gsap.from(chars, {
      duration: 1,
      opacity: 0,
      delay: 2.2,
      rotationX: 360,
      stagger: 0.18,
      ease: 'back.inout(1)',
      onComplete: () => {
        gsap.to(chars, {
          duration: 0.5,
          opacity: 1,
          rotationX: 0,
          stagger: 0.1,
          ease: 'back.out(1.7)'
        });
      }
    }).repeat(-1).repeatDelay(5);

    return () => split.revert();
  }, []);

  return (
    <span ref={textRef}>
        Innovation
    </span>
  );
};

export default RotatingText;
