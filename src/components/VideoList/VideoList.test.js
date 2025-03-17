import { render, screen } from "@testing-library/react";
import VideoList from "./VideoList";

describe("VideoList Component", () => {
  const mockItems = [
    {
      id: { videoId: "1" },
      snippet: {
        title: "Test Video 1",
        channelTitle: "Channel 1",
        thumbnails: {
          high: { url: "https://example.com/thumbnail1.jpg" },
        },
      },
    },
    {
      id: { videoId: "2" },
      snippet: {
        title: "Test Video 2",
        channelTitle: "Channel 2",
        thumbnails: {
          high: { url: "https://example.com/thumbnail2.jpg" },
        },
      },
    },
  ];

  it("should render a list of VideoItem components", () => {
    render(<VideoList items={mockItems} />);

    const videoItems = screen.getAllByTestId("video-item");
    expect(videoItems).toHaveLength(mockItems.length);
  });

  it("should render nothing when items are empty", () => {
    render(<VideoList items={[]} />);

    const videoItems = screen.queryAllByTestId("video-item");
    expect(videoItems).toHaveLength(0);
  });
});
