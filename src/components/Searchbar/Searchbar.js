import React, { useEffect, useState } from "react";
import SearchSvg from "../../assets/search.svg";
import ClearSvg from "../../assets/close.svg";
import "./Searchbar.scss";

const Searchbar = (props) => {
  const { isSearchClicked, handleQueryChange, handleSearchIconClick } = props;
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputKeyPress = (e) => {
    if (e.key === "Enter") {
      handleQueryChange(e.target.value.trim());
    }
  };

  const handleClearButtonClick = () => {
    setInputValue("");
  };

  const handleFormOnSubmit = (e) => e.preventDefault();

  const handleSearchButtonClick = () => {
    inputValue.trim() && handleQueryChange(inputValue.trim());
  };

  return (
    <>
      <div
        id="search-bar-container"
        className={`search-bar ${
          isSearchClicked ? "d-flex-clicked-mobile" : ""
        }`}
        data-testid="searchbar"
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
              data-testid="search-input"
            />
          </form>
          <div
            className={`d-none ${inputValue ? "clear-button-wrapper" : ""}`}
            data-testid="clear-button-wrapper"
          >
            <button
              className="clear-button"
              onClick={handleClearButtonClick}
              data-testid="clear-button"
            >
              <img src={ClearSvg} alt="clear" className="clear-icon" />
            </button>
          </div>
        </div>
        <button
          className="input-search-button"
          onClick={handleSearchButtonClick}
          data-testid="input-search-button"
        >
          <span className="search-icon">
            <img src={SearchSvg} alt="search-icon" />
          </span>
        </button>
      </div>
      <div
        data-testid="search-icon-container"
        className={`search-icon-box ${
          isSearchClicked ? "d-none-clicked-mobile" : ""
        }`}
      >
        <button
          className="search-icon-button"
          aria-label="Search"
          onClick={handleSearchIconClick}
          data-testid="search-icon-button"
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
