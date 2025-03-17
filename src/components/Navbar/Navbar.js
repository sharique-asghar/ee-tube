import React, { useState, useEffect } from "react";
import YoutubeLogo from "../../assets/youtube.svg";
import Searchbar from "../Searchbar/Searchbar";
import BackSvg from "../../assets/back.svg";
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
    <nav className={`navbar ${isSticky ? "sticky" : ""}`} data-testid="navbar">
      <div id="left">
        <div
          className={`logo ${props.isSearchClicked ? "d-none-imp" : ""}`}
          data-testid="logo-container"
        >
          <img className="brand-logo" src={YoutubeLogo} alt="Logo" />
        </div>
        <div
          className={`d-none ${
            props.isSearchClicked ? "back-button-wrapper" : ""
          }`}
          data-testid="back-button-wrapper"
        >
          <button
            className="back-button"
            onClick={props.handleBackButtonClick}
            data-testid="back-button"
          >
            <img src={BackSvg} alt="Back" />
          </button>
        </div>
      </div>
      <div id="center" className="">
        <Searchbar {...props} />
      </div>
      <div id="right"></div>
    </nav>
  );
};

export default Navbar;
