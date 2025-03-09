import React, { useEffect, useState } from "react";
import SearchSvg from "../../assets/search.svg";
import "./Searchbar.scss";

const Searchbar = () => {
  const [isSearchClicked, setIsSearchClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if the window width is less than 576px (for mobile view)
  const checkIfMobile = () => {
    const isMobileWidth = window.innerWidth < 576;
    setIsMobile(isMobileWidth);
    if (!isMobileWidth) setIsSearchClicked(false);
  };

  // Add event listener for window resizing
  useEffect(() => {
    checkIfMobile(); // Check initial window size
    window.addEventListener("resize", checkIfMobile); // Listen for resize events

    return () => {
      window.removeEventListener("resize", checkIfMobile); // Cleanup on component unmount
    };
  }, []);
  const handleSearchIconClick = (e) => {
    console.log(e.target);
    setIsSearchClicked(true);
  };

  return (
    <>
      <div
        id="search-bar-container"
        className={`search-bar ${
          isSearchClicked ? "d-flex-clicked-mobile" : ""
        }`}
      >
        <div className="search-input-box" role="search">
          <form className="search-form">
            <input className="search-input" type="text" placeholder="Search" />
          </form>
        </div>
        <button className="input-search-button">
          <span className="search-icon-container">
            <img src={SearchSvg} alt="search-icon" />
          </span>
        </button>
      </div>
      <div
        id="search-icon-container"
        className={`search-icon-box ${
          isSearchClicked ? "d-none-clicked-mobile" : ""
        }`}
      >
        <button
          className="search-icon-button"
          aria-label="Search"
          onClick={handleSearchIconClick}
        >
          <span className="icon-container">
            <img className="search-image" src={SearchSvg} alt="Search" />
          </span>
        </button>
      </div>
    </>
  );
};

export default Searchbar;
