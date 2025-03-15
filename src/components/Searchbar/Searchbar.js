import React, { useEffect, useState } from "react";
import SearchSvg from "../../assets/search.svg";
import "./Searchbar.scss";

const Searchbar = (props) => {
  const { handleQueryChange } = props;
  const [isSearchClicked, setIsSearchClicked] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const handleSearchIconClick = (e) => {
    console.log(e.target);
    setIsSearchClicked(true);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputKeyPress = (e) => {
    if (e.key === "Enter") {
      handleQueryChange(e.target.value);
    }
  };

  const handleFormOnSubmit = (e) => e.preventDefault();

  return (
    <>
      <div
        id="search-bar-container"
        className={`search-bar ${
          isSearchClicked ? "d-flex-clicked-mobile" : ""
        }`}
      >
        <div className="search-input-box" role="search">
          <form className="search-form" onSubmit={handleFormOnSubmit}>
            <input
              className="search-input"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyPress}
              type="text"
              placeholder="Search"
            />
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
