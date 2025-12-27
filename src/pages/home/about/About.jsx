import React, { useLayoutEffect, useRef } from "react";
import "./About.css";
import gsap from "gsap";
import { Flip, ScrollTrigger } from "gsap/all";
import SplitType from "split-type";
import AnimatedHeading from "../../../components/animatedheading/AnimatedHeading";

gsap.registerPlugin(ScrollTrigger, Flip);

const About = () => {
  const aboutContainerRef = useRef(null);
  const aboutTxtRef = useRef(null);
  const highlightStackRef = useRef(null);

  useLayoutEffect(() => {
    const aboutContainer = aboutContainerRef.current;
    const aboutTxt = aboutTxtRef.current;
    const highlightStack = highlightStackRef.current;

    /* -----------------------------
       Split paragraph into words
    ------------------------------*/
    const split = new SplitType(aboutTxt, { types: "words" });

    const allWords = split.words;
    const highlights = gsap.utils.toArray(
      aboutTxt.querySelectorAll(".highlight")
    );

    const normalWords = allWords.filter((word) => !word.closest(".highlight"));

    /* -----------------------------
       Create placeholders
    ------------------------------*/
    const highlightData = highlights.map((el) => {
      const placeholder = document.createElement("span");
      placeholder.className = "highlight-placeholder";
      el.parentNode.insertBefore(placeholder, el);

      return { el, placeholder };
    });

    let stacked = false;

    /* -----------------------------
       MAIN PINNED TIMELINE
    ------------------------------*/
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutContainer,
        start: "top top",
        end: "+=400%",
        scrub: true,
        pin: true,

        onUpdate: (self) => {
          /* ---- STACK ---- */
          if (self.progress > 0.95 && !stacked) {
            stacked = true;

            const state = Flip.getState(highlights);

            highlightData.forEach(({ el }) => {
              highlightStack.appendChild(el);
            });

            Flip.from(state, {
              duration: 0.6,
              ease: "power2.inOut",
              stagger: 0.15,
            });
          }

          /* ---- UNSTACK ---- */
          if (self.progress <= 0.75 && stacked) {
            stacked = false;

            const state = Flip.getState(highlights);

            highlightData.forEach(({ el, placeholder }) => {
              placeholder.parentNode.insertBefore(el, placeholder);
            });

            Flip.from(state, {
              duration: 0.6,
              ease: "power2.inOut",
              stagger: 0.15,
            });
          }
        },
      },
    });

    /* -----------------------------
       0–30% → Hold
    ------------------------------*/
    tl.to({}, { duration: 0.3 });

    /* -----------------------------
       30–65% → Hide normal words
    ------------------------------*/
    tl.to(normalWords, {
      opacity: 0,
      y: -20,
      stagger: 0.04,
      ease: "none",
    });
    /* -----------------------------
       CLEANUP
    ------------------------------*/

    tl.to({}, { duration: 0.5 });


    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      tl.kill();
    };
  }, []);

  return (
    <section className="about-sec">
      <div className="about-container" ref={aboutContainerRef}>
        <AnimatedHeading text="About Us" />

        <p className="about-txt" ref={aboutTxtRef}>
  IZONE TECHNOLOGY WAS ESTABLISHED IN 2016 AT TRICHY WITH A DIVERSE
  RANGE OF KNOWLEDGE. IZONE TECHNOLOGY IS AN IT HUB OFFERING A WIDE
  RANGE OF SERVICES INCLUDING WEB
  {" "}<span className="highlight">DESIGN</span> AND
  {" "}<span className="highlight">DEVELOPMENT</span>, SOFTWARE AND MOBILE
  APPLICATION DEVELOPMENT, AND
  {" "}<span className="highlight">DIGITAL MARKETING</span> SERVICES SUCH AS
  BULK SMS, BULK VOICE CALL, AND BULK WHATSAPP. WE ALSO SUPPORT
  STUDENTS THROUGH {" "}<span className="highlight">CAREER DEVELOPMENT</span> PROGRAMS AND FINAL YEAR
  {" "}<span className="highlight">PROJECT GUIDANCE</span>.
</p>


        {/* Final stacked container */}
        <div className="highlight-stack" ref={highlightStackRef}></div>
      </div>
    </section>
  );
};

export default About;
