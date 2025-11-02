import React from 'react';

function Hero() {
  return (
    <section className="support-hero">
      <div className="support-wrapper">
        <h3 className="support-title">Support Portal</h3>
        <a href="#" className="track-link">Track tickets</a>
      </div>
      <div className="search-section">
        <h1 className="search-heading">
          Search for an answer or browse help topics to create a ticket
        </h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Eg: how do I activate F&O, why is my order getting rejected.."
            className="search-input"
          />
        </div>
        <div className="links-container">
          <a href="#" className="browse-link">Track account opening</a>
          <a href="#" className="browse-link">Track segment activation</a>
          <a href="#" className="browse-link">Intraday margins</a>
          <a href="#" className="browse-link">Kite user manual</a>
        </div>
      </div>
      <div className="featured-section">
        <h2 className="featured-heading">Featured</h2>
        <ol>
          <li><a href="#" className="featured-link">Current Takeovers and Delisting - January 2025Latest</a></li>
          <li><a href="#" className="featured-link">Latest Intraday leverages - MIS & CO</a></li>
        </ol>
      </div>
    </section>
  );
}

export default Hero;