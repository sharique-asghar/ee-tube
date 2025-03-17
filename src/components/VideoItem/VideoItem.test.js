import { render, screen } from "@testing-library/react";
import VideoItem from "./VideoItem";

jest.mock("../../helpers/utils", () => ({
  formatString: jest.fn((str) => str.toUpperCase()),
}));

describe("VideoItem Component", () => {
  const mockSnippet = {
    title: "Test Video Title",
    channelTitle: "Test Channel Title",
    thumbnails: {
      high: { url: "https://test.com/thumbnail.jpg" },
    },
  };

  it("should render the VideoItem component correctly", () => {
    render(<VideoItem snippet={mockSnippet} />);

    const titleElement = screen.getByTestId("title");
    expect(titleElement).toBeInTheDocument();

    const channelTitleElement = screen.getByTestId("byline");
    expect(channelTitleElement).toBeInTheDocument();

    const thumbnailImage = screen.getByAltText("thumbnail");
    expect(thumbnailImage).toBeInTheDocument();
    expect(thumbnailImage).toHaveAttribute(
      "src",
      "https://test.com/thumbnail.jpg"
    );
  });

  it("should format the title and channel title using formatString function", () => {
    render(<VideoItem snippet={mockSnippet} />);

    const { formatString } = require("../../helpers/utils");
    expect(formatString).toHaveBeenCalledWith("Test Video Title");
    expect(formatString).toHaveBeenCalledWith("Test Channel Title");
  });

  it("should render the link around the thumbnail", () => {
    render(<VideoItem snippet={mockSnippet} />);

    const thumbnailLink = screen.getByTestId("thumbnail");
    expect(thumbnailLink).toHaveAttribute("href", "");
  });
});
