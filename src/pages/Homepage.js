import { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import { getSearchedData } from "../services/youtubeService";
import VideoList from "../components/VideoList/VideoList";
import Spinner from "../components/Spinner/Spinner";

const Homepage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [query, setQuery] = useState("travel destinations"); // Default search query
  const [isSearchClicked, setIsSearchClicked] = useState(false);

  const fetchVideos = useCallback(async () => {
    if (loading || !hasMore || !query) return;
    setLoading(true);
    try {
      const data = await getSearchedData({ query });
      // console.log(data);
      const newVideos = data?.items || [];
      setVideos((prevVideos) => [...prevVideos, ...newVideos]);
      setNextPageToken(data?.nextPageToken || null);

      if (!data?.nextPageToken) {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, query, nextPageToken]);

  useEffect(() => {
    setVideos([]);
    setNextPageToken(null);
    setHasMore(true);

    fetchVideos();
  }, [query]);

  const handleScroll = () => {
    const scrollPosition =
      window.innerHeight + document.documentElement.scrollTop;
    const bottomPosition = document.documentElement.offsetHeight;

    if (scrollPosition >= bottomPosition - 100 && hasMore && !loading) {
      fetchVideos();
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  const handleQueryChange = (newQuery) => {
    setQuery(newQuery);
  };

  const handleSearchIconClick = () => {
    setIsSearchClicked(true);
  };

  const handleBackButtonClick = () => {
    setIsSearchClicked(false);
  };

  const childProps = {
    query,
    isSearchClicked,
    handleQueryChange,
    handleSearchIconClick,
    handleBackButtonClick,
  };

  return (
    <Layout {...childProps}>
      <div data-testid="homepage-container">
        {videos?.length ? <VideoList items={videos} /> : null}
        {loading && <Spinner />}
        {!hasMore && <div>No more videos to load</div>}
      </div>
    </Layout>
  );
};

export default Homepage;
