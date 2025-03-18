import React from "react";
import VideoItem from "../VideoItem/VideoItem";
import "./VideoList.scss";

const VideoList = (props) => (
  <div className="contents" data-testid="video-list">
    {props.items.map((item, index) => (
      <VideoItem {...item} key={`${item.id.videoId}-${index}`} />
    ))}
  </div>
);

export default VideoList;
