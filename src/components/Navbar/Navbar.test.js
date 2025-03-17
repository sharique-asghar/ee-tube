import { act, fireEvent, render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

describe("Navbar Component", () => {
  it("should render Navbar with all elements", () => {
    render(<Navbar />);

    const navbarElement = screen.getByTestId("navbar");
    expect(navbarElement).toBeInTheDocument();

    const logoImage = screen.getByAltText("Logo");
    expect(logoImage).toBeInTheDocument();

    const searchbar = screen.getByTestId("searchbar"); // Assuming Searchbar has test-id
    expect(searchbar).toBeInTheDocument();

    expect(screen.getByTestId("back-button-wrapper")).toHaveClass("d-none");
  });

  it("should hide the logo when isSearchClicked is true", () => {
    render(<Navbar isSearchClicked={true} />);

    expect(screen.getByTestId("logo-container")).toHaveClass("d-none-imp");
  });

  it("should display the logo when isSearchClicked is false", () => {
    render(<Navbar isSearchClicked={false} />);

    expect(screen.getByTestId("logo-container")).toHaveClass("logo");
  });

  it('should add "sticky" class when scrollY > 2', () => {
    // Mock window.scrollY
    Object.defineProperty(window, "scrollY", {
      value: 3,
      writable: true,
    });

    render(<Navbar />);

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    const navbarElement = screen.getByTestId("navbar");
    expect(navbarElement).toHaveClass("sticky");
  });

  it('should remove "sticky" class when scrollY <= 2', () => {
    Object.defineProperty(window, "scrollY", {
      value: 0,
      writable: true,
    });

    render(<Navbar />);

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    const navbarElement = screen.getByTestId("navbar");
    expect(navbarElement).not.toHaveClass("sticky");
  });

  it("should call handleBackButtonClick when the back button is clicked", () => {
    const mockHandleBackButtonClick = jest.fn();

    render(
      <Navbar
        handleBackButtonClick={mockHandleBackButtonClick}
        isSearchClicked={true}
      />
    );

    const backButton = screen.getByTestId("back-button");
    fireEvent.click(backButton);

    expect(mockHandleBackButtonClick).toHaveBeenCalled();
  });

  it("should render Searchbar component", () => {
    render(<Navbar />);

    const searchbar = screen.getByTestId("searchbar");
    expect(searchbar).toBeInTheDocument();
  });
});
