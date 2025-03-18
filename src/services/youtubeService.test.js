import { getSearchedData } from "./youtubeService"; // Adjust import path as needed
import { API_KEY, BASE_URL } from "../constants/apiConstants";

global.fetch = jest.fn();
global.AbortController = jest.fn();

describe("getSearchedData", () => {
  const mockResponse = {
    items: [
      { id: { videoId: "1" }, snippet: { title: "Test Video" } },
      { id: { videoId: "2" }, snippet: { title: "Another Video" } },
    ],
    nextPageToken: "nextPageToken",
  };

  const mockErrorResponse = {
    message: "Network response was not ok",
  };

  beforeEach(() => {
    fetch.mockClear();
    AbortController.mockClear();
  });

  it("should return data when the API call is successful", async () => {
    fetch.mockResolvedValueOnce({
      status: 200,
      json: jest.fn().mockResolvedValue(mockResponse),
    });

    const abortControllerMock = {
      signal: {},
    };
    AbortController.mockImplementationOnce(() => abortControllerMock);

    const params = { query: "test" };
    const result = await getSearchedData(params);

    expect(fetch).toHaveBeenCalledTimes(1); // Ensure fetch is called once
    expect(fetch).toHaveBeenCalledWith(
      `${BASE_URL}/search?key=${API_KEY}&part=snippet&q=test&maxResults=20&pageToken=`,
      abortControllerMock
    ); // Ensure the URL is correctly formed
    expect(result).toEqual(mockResponse); // Ensure the result is the expected mock response
    expect(AbortController).toHaveBeenCalledTimes(1);
  });

  it("should throw an error if the API responds with a non-200 status code", async () => {
    // Mocking a failed fetch response
    fetch.mockResolvedValueOnce({
      status: 500,
      json: jest.fn().mockResolvedValue(mockErrorResponse),
    });

    const params = { query: "test" };

    await expect(getSearchedData(params)).rejects.toThrow(
      "Network response was not ok"
    );

    expect(fetch).toHaveBeenCalledTimes(1); // Ensure fetch is called once
  });

  it("should throw an error if there is a network failure", async () => {
    // Mocking a network failure
    fetch.mockRejectedValueOnce(new Error("Network Error"));

    const params = { query: "test" };

    await expect(getSearchedData(params)).rejects.toThrow("Network Error");

    expect(fetch).toHaveBeenCalledTimes(1); // Ensure fetch is called once
  });
});
