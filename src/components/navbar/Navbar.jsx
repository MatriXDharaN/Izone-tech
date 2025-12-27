import React, { useLayoutEffect, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import gsap from "gsap";
import logo from "../../assets/izone.png";

const Navbar = () => {


  const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20); // Adjust threshold as needed
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const nav = document.querySelector("nav");
      const logo = document.querySelector(".logo");
      const links = document.querySelectorAll(".nav-links li");

      const tl = gsap.timeline();

      tl.from(nav, {
        minWidth: "10px",
        duration: 1.5,
        ease: "power3.out(2)",
      });

      tl.from(
        logo,
        {
          duration: 0.5,
          scale: 0,
          stagger: 0.2,
          ease: "power.out(2)",
        },
        "-=1"
      );

      tl.from(
        links,
        {
          duration: 0.5,
          scale: 0,
          stagger: 0.2,
          ease: "power.out(2)",
        },
        "-=.8"
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav className={`nav ${isScrolled ? "scrolled" : ""}`}>
      <div className="nav-items">
        <p className="logo">DialogHero</p>

        <div className={`ham-menu ${isOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active-link" : "")}
                onClick={handleLinkClick}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/section"
                className={({ isActive }) => (isActive ? "active-link" : "")}
                onClick={handleLinkClick}
              >
                Learn
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/leaderboard"
                className={({ isActive }) => (isActive ? "active-link" : "")}
                onClick={handleLinkClick}
              >
                Leaderboard
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? "active-link" : "")}
                onClick={handleLinkClick}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="hamburger">
          <svg
            viewBox="0 0 32 32"
            onClick={toggleMenu}
            className={` ${isOpen ? "open" : ""}`}
          >
            <path
              className={`line line-top-bottom ${isOpen ? "open" : ""}`}
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            ></path>
            <path className="line" d="M7 16 27 16"></path>
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
