import React from "react";
import TopNewsStory from "./TopNewsStory";
import NewsHeadlines from "./NewsHeadlines";
import NewsCard from "./NewsCard";
import "../css/app.css";

function Home() {
  const headlines = [
    "Headline 1: Market hits record high",
    "Headline 2: Sports team wins championship",
    "Headline 3: New tech gadget released",
    "Headline 4: Local festival announced",
  ];

  const moreStories = [
    { photo: "pic1.jpg", headline: "Story 1" },
    { photo: "pic2.jpg", headline: "Story 2" },
    { photo: "pic3.jpg", headline: "Story 3" },
    { photo: "pic4.jpg", headline: "Story 4" },
    { photo: "pic5.jpg", headline: "Story 5" },
    { photo: "pic6.jpg", headline: "Story 6" },
  ];

  const handleCardClick = (headline) => alert(`Clicked: ${headline}`);

  return (
    <main className="content">
          <div className="news-section">
            <TopNewsStory />
            <NewsHeadlines headlines={headlines} />
          </div>

          <h2 style={{ marginTop: "40px", marginBottom: "20px" }}>More Stories</h2>

          <div className="more-stories-grid">
            {moreStories.map((story, index) => (
              <NewsCard
                key={index}
                photo={story.photo}
                headline={story.headline}
                onClick={() => handleCardClick(story.headline)}
              />
            ))}
          </div>
        </main>
  );
}

export default Home;
