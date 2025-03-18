import React, { useCallback } from "react";
import { formatDateTime, formatString } from "../../helpers/utils";
import "./VideoItem.scss";

function VideoItem(props) {
  const { snippet, id } = props;
  const {
    thumbnails,
    title = "",
    channelTitle = "",
    publishedAt = "",
  } = snippet;

  const formattedTitle = useCallback(() => formatString(title), [title]);
  const formattedChannelTitle = useCallback(
    () => formatString(channelTitle),
    [channelTitle]
  );

  const publishedTime = formatDateTime(publishedAt);

  return (
    <div
      className="content"
      key={`${title}-${id?.videoId || ""}`}
      data-testid="video-item"
    >
      <div className="thumbnail">
        <a data-testid="thumbnail" href="">
          <img src={thumbnails?.high?.url || ""} alt="thumbnail" />
        </a>
      </div>
      <div className="details">
        <div className="meta">
          <div className="title" data-testid="title">
            {formattedTitle()}
          </div>
          <div className="metadata">
            <div className="byline">
              <span data-testid="channel-title">{formattedChannelTitle()}</span>
              <span className="separator">•</span>
              <span className="published" data-testid="published-time">
                {publishedTime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoItem;
