import { render, screen } from "@testing-library/react";
import VideoItem from "./VideoItem";
import { formatDateTime } from "../../helpers/utils";

jest.mock("../../helpers/utils", () => ({
  formatString: jest.fn((str) => str.toUpperCase()),
  formatDateTime: jest.fn(),
}));

describe("VideoItem Component", () => {
  const mockSnippet = {
    title: "Test Video Title",
    channelTitle: "Test Channel Title",
    publishedAt: "2023-04-18T05:56:02Z",
    thumbnails: {
      high: { url: "https://test.com/thumbnail.jpg" },
    },
  };

  it("should render the VideoItem component correctly", () => {
    render(<VideoItem snippet={mockSnippet} />);

    const titleElement = screen.getByTestId("title");
    expect(titleElement).toBeInTheDocument();

    const channelTitleElement = screen.getByTestId("channel-title");
    expect(channelTitleElement).toBeInTheDocument();

    const publishedAtElement = screen.getByTestId("published-time");
    expect(publishedAtElement).toBeInTheDocument();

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

  it("should format the publishedAt using formatDateTime function", () => {
    render(<VideoItem snippet={mockSnippet} />);

    expect(formatDateTime).toHaveBeenCalledWith(mockSnippet.publishedAt);
  });

  it("should render the link around the thumbnail", () => {
    render(<VideoItem snippet={mockSnippet} />);

    const thumbnailLink = screen.getByTestId("thumbnail");
    expect(thumbnailLink).toHaveAttribute("href", "");
  });
});
