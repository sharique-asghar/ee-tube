import React from "react";
import VideoItem from "../VideoItem/VideoItem";
import "./VideoList.scss";

const VideoList = (props) => (
  <div className="contents">
    {props.items.map((item) => (
      <VideoItem {...item} key={item.id.videoId} />
    ))}
  </div>
);

export default VideoList;
