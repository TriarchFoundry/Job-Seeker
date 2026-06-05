import React from "react";
import "../about.css";


const About = () => {
  return (
    <>
      

      {/* About Hero */}
      <section className="about-hero">
        <div className="container">
          <div className="about-header">
            <h1>Connecting Talent with Opportunity</h1>

            <p>
              Job Seeker is more than just a job board. We're a career platform
              that empowers job seekers and employers to find their perfect
              match.
            </p>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">1M+</span>
                <span className="stat-label">Job Seekers</span>
              </div>

              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Companies</span>
              </div>

              <div className="stat">
                <span className="stat-number">200K+</span>
                <span className="stat-label">Jobs Posted</span>
              </div>

              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>

              <p>
                Founded in 2018, Job Seeker began with a simple mission: to make
                job searching more transparent, efficient, and human-centered.
              </p>

              <p>
                Job seekers struggled to find reliable information about company
                cultures and realistic salary expectations, while employers
                found it difficult to connect with qualified candidates.
              </p>

              <p>
                Today, we've grown into a comprehensive career platform that
                combines job listings with company reviews, salary data, and
                career resources.
              </p>
            </div>

            <div className="story-image">
              <div className="image-placeholder">
                <i className="fas fa-rocket"></i>
                <p>Our journey from startup to industry leader</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-values">
        <div className="container">
          <h2 className="section-title">Our Mission & Values</h2>

          <div className="mission-grid">
            <div className="mission-card">
              <h3>Our Mission</h3>

              <p>
                To empower individuals to build meaningful careers and help
                organizations find exceptional talent through transparency,
                technology, and human connection.
              </p>
            </div>

            <div className="values-grid">
              <div className="value-card">
                <h4>Transparency</h4>
                <p>
                  We believe in open access to information about companies,
                  salaries, and career paths.
                </p>
              </div>

              <div className="value-card">
                <h4>Inclusion</h4>
                <p>
                  We're committed to creating opportunities for people from all
                  backgrounds and experiences.
                </p>
              </div>

              <div className="value-card">
                <h4>Innovation</h4>
                <p>
                  We continuously improve our platform to better serve our
                  community's evolving needs.
                </p>
              </div>

              <div className="value-card">
                <h4>Empathy</h4>
                <p>
                  We understand that career journeys are personal and approach
                  everything with compassion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Leadership Team</h2>

          <div className="team-grid">
            <div className="team-member">
              <h3>Himanshu Agrahari</h3>
              <p className="member-title">CEO & Founder</p>
            </div>

            <div className="team-member">
              <h3>Prinsh Singh Baghel</h3>
              <p className="member-title">Chief Technology Officer</p>
            </div>

            <div className="team-member">
              <h3>Rupesh Pratap Singh</h3>
              <p className="member-title">Head of Product</p>
            </div>

            <div className="team-member">
              <h3>Anchal Singh Patel</h3>
              <p className="member-title">Head of Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="faq-grid">
            <div className="faq-item">
              <h3>Is Job Seeker free for job seekers?</h3>
              <p>
                Yes! Job Seeker is completely free for job seekers. You can
                search jobs, read reviews, and apply for positions.
              </p>
            </div>

            <div className="faq-item">
              <h3>How accurate is the salary data?</h3>
              <p>
                Our salary data comes from verified user submissions and employer
                reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Have Questions? Get in Touch!</h2>

            <p>
              Whether you're a job seeker, employer, or just curious about our
              platform, we're here to help.
            </p>

            <div className="cta-buttons">
              <a
                href="mailto:contact@jobseeker.com"
                className="btn-primary"
              >
                Email Us
              </a>

              <a href="#" className="btn-secondary">
                Live Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;