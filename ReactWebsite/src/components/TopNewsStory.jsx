import React from "react";
import NewsCard from "./NewsCard";

function TopNewsStory() {
  const handleClick = () => alert("Top story clicked!");

  return (
    <div className="top-news-story">
      <NewsCard
        photo="pic7.jpg"
        headline="Top News Story"
        onClick={handleClick}
      />
    </div>
  );
}

export default TopNewsStory;
