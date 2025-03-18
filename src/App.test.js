import { render, screen } from "@testing-library/react";
import App from "./App";
import Homepage from "./pages/Homepage";

describe("App Component", () => {
  it("should render Homepage component", () => {
    render(<App />);

    const homepageElement = screen.getByTestId("homepage-container");
    expect(homepageElement).toBeInTheDocument();
  });

  it("should render App without crashing", () => {
    render(<App />);

    // Simply ensure that no errors are thrown during rendering
    expect(() => render(<App />)).not.toThrow();
  });
});
