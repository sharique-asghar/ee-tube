import { fireEvent, render, screen } from "@testing-library/react";
import Searchbar from "./Searchbar";

describe("Searchbar Component", () => {
  it("should render Searchbar with all elements", () => {
    render(<Searchbar />);

    const searchBar = screen.getByTestId("searchbar");
    expect(searchBar).toBeInTheDocument();

    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toBeInTheDocument();

    const searchButton = screen.getByTestId("input-search-button");
    expect(searchButton).toBeInTheDocument();

    const clearButton = screen.getByTestId("clear-button-wrapper");
    expect(clearButton).toHaveClass("d-none");
  });

  it("should render the search bar input box when isSearchClicked is true", () => {
    render(<Searchbar isSearchClicked={true} />);

    const searchBar = screen.getByTestId("searchbar");
    expect(searchBar).toHaveClass("d-flex-clicked-mobile"); // Check for class name when clicked

    const searchIconContainer = screen.queryByTestId("search-icon-container");
    expect(searchIconContainer).toHaveClass("d-none-clicked-mobile"); // Check if the search icon is hidden
  });

  it("should render the search bar with search icon and not with input bar when isSearchClicked is false", () => {
    render(<Searchbar isSearchClicked={false} />);

    const searchBar = screen.getByTestId("searchbar");
    expect(searchBar).not.toHaveClass("d-flex-clicked-mobile"); // Check if the clicked class is not there

    const searchIconContainer = screen.queryByTestId("search-icon-container");
    expect(searchIconContainer).not.toHaveClass("d-none-clicked-mobile"); // Check if search icon is visible
  });

  it("should update the input value when typing", () => {
    render(<Searchbar />);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test query" } });

    expect(searchInput.value).toBe("test query");
  });

  it("should clear the input value when clear button is clicked", () => {
    render(<Searchbar />);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test query" } });

    const clearButton = screen.getByTestId("clear-button");
    fireEvent.click(clearButton);

    expect(searchInput.value).toBe("");
  });

  it("should call handleQueryChange when Enter is pressed", () => {
    const mockHandleQueryChange = jest.fn();
    render(<Searchbar handleQueryChange={mockHandleQueryChange} />);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test query" } });

    fireEvent.keyDown(searchInput, { key: "Enter", code: "Enter" });

    expect(mockHandleQueryChange).toHaveBeenCalledWith("test query");
  });

  it("should call handleQueryChange when search button is clicked", () => {
    const mockHandleQueryChange = jest.fn();
    render(<Searchbar handleQueryChange={mockHandleQueryChange} />);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test query" } });

    const searchButton = screen.getByTestId("input-search-button");
    fireEvent.click(searchButton);

    expect(mockHandleQueryChange).toHaveBeenCalledWith("test query");
  });

  it("should call handleSearchIconClick when search icon button is clicked", () => {
    const mockHandleSearchIconClick = jest.fn();
    render(<Searchbar handleSearchIconClick={mockHandleSearchIconClick} />);

    const searchIconButton = screen.getByTestId("search-icon-button");
    fireEvent.click(searchIconButton);

    expect(mockHandleSearchIconClick).toHaveBeenCalled();
  });
});
