import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner Component", () => {
  it("should render the spinner", () => {
    render(<Spinner />);

    const spinnerContainer = screen.getByTestId("spinner-container");
    const spinnerElement = screen.getByTestId("spinner");
    expect(spinnerContainer).toBeInTheDocument();
    expect(spinnerElement).toBeInTheDocument();
  });
});
