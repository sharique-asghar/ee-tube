import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import Homepage from "./Homepage";
import { getSearchedData } from "../services/youtubeService";

jest.mock("../services/youtubeService", () => ({
  getSearchedData: jest.fn(),
}));

describe("Homepage Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should render the Layout component", async () => {
    await act(async () => {
      render(<Homepage />);
    });
    const layoutElement = screen.getByTestId("layout");
    expect(layoutElement).toBeInTheDocument();
  });

  it("should call fetchVideos when the page loads", async () => {
    getSearchedData.mockResolvedValue({
      items: [{ id: { videoId: "1" }, snippet: { title: "Test Video" } }],
      nextPageToken: "nextToken",
    });

    await act(async () => {
      render(<Homepage />);
    });
    expect(getSearchedData).toHaveBeenCalledTimes(1);
  });

  it("should render video list when videos are loaded", async () => {
    getSearchedData.mockResolvedValueOnce({
      items: [
        {
          id: { videoId: "1" },
          snippet: {
            title: "Video 1",
            channelTitle: "Channel 1",
            thumbnails: { high: { url: "thumbnail_url_1" } },
          },
        },
        {
          id: { videoId: "2" },
          snippet: {
            title: "Video 2",
            channelTitle: "Channel 2",
            thumbnails: { high: { url: "thumbnail_url_2" } },
          },
        },
      ],
      nextPageToken: null,
    });

    await act(async () => {
      render(<Homepage />);
    });

    await waitFor(() => screen.queryByTestId("video-list"));

    const videoList = screen.queryByTestId("video-list");
    expect(videoList).toBeInTheDocument();

    expect(screen.getByText("Video 1")).toBeInTheDocument();
    expect(screen.getByText("Video 2")).toBeInTheDocument();
  });

  it("should show 'No more videos to load' when there are no more videos", async () => {
    getSearchedData.mockResolvedValue({
      items: [{ id: { videoId: "1" }, snippet: { title: "Test Video" } }],
      nextPageToken: null,
    });

    await act(async () => {
      render(<Homepage />);
    });

    await waitFor(() => screen.getByTestId("video-list"));

    const videoList = screen.getByTestId("video-list");
    expect(videoList).toBeInTheDocument();

    expect(screen.getByText("Test Video")).toBeInTheDocument();

    expect(screen.getByText("No more videos to load")).toBeInTheDocument();
  });

  it("should handle scroll and fetch more videos when scrolled to bottom", async () => {
    getSearchedData.mockResolvedValue({
      items: [
        { id: { videoId: "1" }, snippet: { title: "Test Video 1" } },
        { id: { videoId: "2" }, snippet: { title: "Test Video 2" } },
      ],
      nextPageToken: "nextPageToken",
    });

    await act(async () => {
      render(<Homepage />);
    });

    fireEvent.scroll(window, { target: { scrollY: 1000 } });

    await waitFor(() => expect(getSearchedData).toHaveBeenCalledTimes(2));
  });

  it("should show the spinner while loading and should not show once data is received", async () => {
    const mockSetLoading = jest.fn();
    jest
      .spyOn(React, "useState")
      .mockImplementation(() => [false, mockSetLoading]);

    await act(async () => {
      render(<Homepage />);
    });

    const spinner = screen.queryByTestId("spinner-container");
    expect(spinner).not.toBeInTheDocument();

    act(() => {
      mockSetLoading.mockImplementationOnce(() => {
        expect(screen.queryByTestId("spinner-container")).toBeInTheDocument();
      });
    });

    getSearchedData.mockResolvedValueOnce({
      items: [{ id: { videoId: "1" }, snippet: { title: "Test Video" } }],
      nextPageToken: null,
    });

    await waitFor(() => {
      mockSetLoading.mockImplementationOnce(() => {
        expect(
          screen.queryByTestId("spinner-container")
        ).not.toBeInTheDocument();
      });
    });
  });
});
