import React from "react";
import "../css/news.css";

function NewsCard({ photo, headline, onClick }) {
  return (
    <div className="news-card" onClick={onClick}>
      <img src={`/images/${photo}`} alt={headline} className="news-card-photo" />
      <div className="news-card-headline">{headline}</div>
    </div>
  );
}

export default NewsCard;

