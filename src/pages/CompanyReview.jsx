import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../companyreview.css"; // ya agar alag login CSS ho to import "../styles/login.css"

import logo from "../assets/react.svg"; // replace with your logo path

const CompanyReview = () => {
  return (
    <div>
     

      {/* Reviews Hero */}
      <section className="reviews-hero">
        <div className="container">
          <div className="reviews-header">
            <h1>Company Reviews & Ratings</h1>
            <p>
              Read honest reviews from employees about company culture,
              salaries, benefits, and more.
            </p>
            <div className="search-reviews">
              <input type="text" placeholder="Search company reviews..." />
              <button>
                <i className="fas fa-search"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Content */}
      <section className="reviews-content">
        <div className="container">
          <div className="reviews-main">
            {/* Top Rated Companies */}
            <div className="top-companies">
              <h2>
                <i className="fas fa-trophy"></i> Top Rated Companies
              </h2>
              <div className="top-companies-grid">
                {/* Company 1 */}
                <div className="top-company">
                  <div className="company-rank">1</div>
                  <div className="company-info">
                    <h3>Google</h3>
                    <div className="company-rating">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="rating-score">4.8</span>
                    </div>
                    <p className="review-count">1,245 reviews</p>
                  </div>
                </div>

                {/* Company 2 */}
                <div className="top-company">
                  <div className="company-rank">2</div>
                  <div className="company-info">
                    <h3>Nvidia</h3>
                    <div className="company-rating">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star-half-alt"></i>
                      </div>
                      <span className="rating-score">4.6</span>
                    </div>
                    <p className="review-count">1,245 reviews</p>
                  </div>
                </div>

                {/* Company 3 */}
                <div className="top-company">
                  <div className="company-rank">3</div>
                  <div className="company-info">
                    <h3>Microsoft</h3>
                    <div className="company-rating">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star-half-alt"></i>
                      </div>
                      <span className="rating-score">4.5</span>
                    </div>
                    <p className="review-count">987 reviews</p>
                  </div>
                </div>

                {/* Company 4 */}
                <div className="top-company">
                  <div className="company-rank">4</div>
                  <div className="company-info">
                    <h3>Apple</h3>
                    <div className="company-rating">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                      </div>
                      <span className="rating-score">4.3</span>
                    </div>
                    <p className="review-count">856 reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Reviews */}
            <div className="recent-reviews">
              <h2>
                <i className="fas fa-clock"></i> Recent Reviews
              </h2>

              {/* Review Card Example */}
              <div className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <div className="reviewer-avatar">
                      <i className="fas fa-user"></i>
                    </div>
                    <div>
                      <h4>Software Engineer</h4>
                      <p>Abhay Sen · 2 days ago</p>
                    </div>
                  </div>
                  <div className="review-company">
                    <h4>Google</h4>
                    <div className="review-rating">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                  </div>
                </div>

                <div className="review-body">
                  <h5>Amazing work culture and growth opportunities</h5>
                  <p>
                    I've been working at Google for 3 years now and the
                    experience has been incredible. The work-life balance is
                    respected, benefits are excellent, and there are endless
                    opportunities to learn and grow. The compensation is
                    competitive and the people are brilliant.
                  </p>
                  <div className="review-tags">
                    <span className="tag">Great Benefits</span>
                    <span className="tag">Work-Life Balance</span>
                    <span className="tag">Career Growth</span>
                  </div>
                </div>
              </div>

              {/* Add other review cards similarly */}
            </div>

            {/* Write Review CTA */}
            <div className="write-review-cta">
              <h3>Share Your Experience</h3>
              <p>
                Help others make informed career decisions by sharing your
                company experience.
              </p>
              <a href="#" className="btn-primary">
                Write a Review <i className="fas fa-pen"></i>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="reviews-sidebar">
            {/* Filters, stats, tips */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            {/* Footer columns */}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CompanyReview;