import React from "react";
import "../css/headlines.css";
function NewsHeadlines({ headlines }) {
  return (
    <div className="news-headlines">
      {headlines.map((headline, index) => (
        <div key={index} className="headline">
          {headline}
        </div>
      ))}
    </div>
  );
}

export default NewsHeadlines;
