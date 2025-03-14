import React, { useCallback } from "react";
import "./VideoItem.scss";
import { formatString } from "../../helpers/utils";

function VideoItem(props) {
  const { snippet } = props;
  const { thumbnails, title, channelTitle } = snippet;

  const formattedTitle = useCallback(() => formatString(title), [title])();
  const formattedChannelTitle = useCallback(
    () => formatString(channelTitle),
    [channelTitle]
  )();

  return (
    <div className="content" key={title}>
      <div className="thumbnail">
        <a id="thumbnail" href="">
          <img src={thumbnails.high.url} alt="thumbnail" />
        </a>
      </div>
      <div className="details">
        <div className="meta">
          <div className="title">{formattedTitle}</div>
          <div className="metadata">
            <div className="byline">{formattedChannelTitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoItem;
