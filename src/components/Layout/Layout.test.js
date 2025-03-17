import { render, screen } from "@testing-library/react";
import Layout from "./Layout";

jest.mock("../Navbar/Navbar", () => {
  return {
    __esModule: true,
    default: () => (
      <div data-testid="navbar" q="travel">
        Navbar
      </div>
    ),
  };
});

describe("Layout Component", () => {
  it("should render Layout component correctly", () => {
    render(
      <Layout>
        <div>Test Child</div>
      </Layout>
    );
    const layoutElement = screen.getByTestId("layout");
    expect(layoutElement).toBeInTheDocument();
  });

  it("should render Navbar component inside Layout", () => {
    render(
      <Layout>
        <div>Test Child</div>
      </Layout>
    );
    const navbarElement = screen.getByTestId("navbar");
    expect(navbarElement).toBeInTheDocument();
  });
});
