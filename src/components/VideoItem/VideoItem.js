import React from "react";
import "./VideoItem.scss";

function VideoItem(props) {
  const { snippet } = props;
  const { thumbnails, title, channelTitle } = snippet;

  return (
    <div className="content">
      <div className="thumbnail">
        <a id="thumbnail" href="">
          <img src={thumbnails.high.url} alt="thumbnail" />
        </a>
      </div>
      <div className="details">
        <div className="meta">
          <div className="title">{title}</div>
          <div className="metadata">
            <div className="byline">{channelTitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoItem;
