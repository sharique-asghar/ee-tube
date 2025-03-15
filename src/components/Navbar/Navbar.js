import React, { useState, useEffect } from "react";
import YoutubeLogo from "../../assets/youtube.svg";
import Searchbar from "../Searchbar/Searchbar";
import "./Navbar.scss";

const Navbar = (props) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 2) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${isSticky ? "sticky" : ""}`}>
      <div id="left" className="logo">
        <img className="brand-logo" src={YoutubeLogo} alt="Logo" />
      </div>
      <div id="center" className="">
        <Searchbar {...props} />
      </div>
      <div id="right"></div>
    </nav>
  );
};

export default Navbar;
