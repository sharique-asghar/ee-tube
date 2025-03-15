import { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import { getSearchedData } from "../services/youtubeService";
import VideoList from "../components/VideoList/VideoList";
import Spinner from "../components/Spinner/Spinner";

const Homepage = () => {
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [query, setQuery] = useState("travel destinations"); // Default search query

  const fetchVideos = useCallback(async () => {
    if (loading || !hasMore) return; // Avoid multiple requests
    setLoading(true);
    try {
      const data = await getSearchedData({ query });
      console.log(data);
      const newVideos = data.items;
      setVideos((prevVideos) => [...prevVideos, ...newVideos]);
      setNextPageToken(data.nextPageToken);

      // If no more videos are available, set hasMore to false
      if (!data.nextPageToken) {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, query, nextPageToken]);

  // This effect listens for query changes and fetches videos accordingly
  useEffect(() => {
    // Reset state and fetch new videos when the query changes
    setVideos([]);
    setNextPageToken(null);
    setHasMore(true);

    fetchVideos(); // Fetch videos when query changes
  }, [query]);

  // Handle scroll event to detect when the user reaches the bottom
  const handleScroll = () => {
    const scrollPosition =
      window.innerHeight + document.documentElement.scrollTop;
    const bottomPosition = document.documentElement.offsetHeight;

    if (scrollPosition >= bottomPosition - 100 && hasMore && !loading) {
      fetchVideos();
    }
  };

  // Handle query change
  const handleQueryChange = (newQuery) => {
    setQuery(newQuery);
  };

  useEffect(() => {
    // Listen to the scroll event
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll); // Clean up the listener on component unmount
    };
  }, [handleScroll]);

  const childProps = {
    query,
    handleQueryChange,
  };

  return (
    <Layout {...childProps}>
      <div id="video-list">
        {videos?.length ? <VideoList items={videos} /> : null}
        {loading && <Spinner />}
        {!hasMore && <div>No more videos to load</div>}
      </div>
    </Layout>
  );
};

export default Homepage;
