import { API_KEY, BASE_URL } from "../constants/apiConstants";

export const getSearchedData = async (params = {}) => {
  const controller = new AbortController();
  const { query, pageToken = "" } = params;
  const maxResults = 20;
  const url = `${BASE_URL}/search?key=${API_KEY}&part=snippet&q=${query}&maxResults=${maxResults}&pageToken=${pageToken}`;

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });
    if (response.status !== 200) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in getting searched data", err);
    throw Error(err.message);
  }
};
