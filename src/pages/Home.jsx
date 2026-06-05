import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

// Import images from assets
import logo from "../assets/react.svg"; // replace with your logo
import heroImage from "../assets/JobFinderPerson.jpg"; // your hero image
import microsoftlogo from "../assets/MIcrosoftLogo.png";
import googlelogo from "../assets/GoogleLogo.png";
import samsunglogo from "../assets/SamsungLogo.png";
import applelogo from "../assets/AppleLogo.png";
import amazonlogo from "../assets/AmazonLogo.png";
import metalogo from "../assets/MetaLogo.png";

const Home = () => {
  return (
    <>
      {/* Header with Navigation */}
      

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="quote-section">
            <h1>Give Yourself an Opportunity!</h1>
            <p>
              "Success isn't always about greatness. It's about consistency.
              Consistent hard work gains success. Greatness will come."
            </p>
            <a href="#featured-jobs" className="explore-btn">
              Explore Now <i className="fas fa-arrow-right"></i>
            </a>
          </div>
          <div className="image-section">
            <img src={heroImage} alt="Job Finding Person" />
          </div>
        </div>
      </section>

      {/* Featured Companies Section */}
      <section id="featured-jobs" className="featured-companies">
        <div className="container">
          <h2 className="section-title">Top Companies Hiring Now</h2>
          <p className="section-subtitle">
            Click on any company to explore their job openings
          </p>
          <div className="companies-grid">
            {/* Company cards */}
            <div className="company-card" id="microsoft">
              <div className="company-logo">
                <i className="fab fa-microsoft"></i>
                <img src={microsoftlogo} alt="MIcrosoftLogo" height={60}/>
              </div>
              
              <h3 className="company-name">Microsoft</h3>
              <p className="company-desc">
                Technology company focusing on software, devices, and cloud services
              </p>
              <div className="job-count">104 Open Positions</div>
            </div>
            <div className="company-card" id="google">
              <div className="company-logo">
                <i className="fab fa-google"></i>
                <img src={googlelogo} alt="GoogleLogo" height={70} />
              </div>
              
              <h3 className="company-name">Google</h3>
              <p className="company-desc">
                Multinational technology company specializing in internet-related services
              </p>
              <div className="job-count">89 Open Positions</div>
            </div>
            <div className="company-card" id="samsung">
              <div className="company-logo">
                <i className="fab fa-samsung"></i>
                <img src={samsunglogo} alt="SamsungLogo" height={40} />
              </div>
              <h3 className="company-name">Samsung</h3>
              <p className="company-desc">
                Global leader in technology, electronics, and digital media
              </p>
              <div className="job-count">90 Open Positions</div>
            </div>
            <div className="company-card" id="apple">
              <div className="company-logo">
                <i className="fab fa-apple"></i>
                <img src={applelogo} alt="AppleLogo" height={100}/>
                
              </div>
              <h3 className="company-name">Apple</h3>
              <p className="company-desc">
                Technology company designing consumer electronics and software
              </p>
              <div className="job-count">102 Open Positions</div>
            </div>
            <div className="company-card" id="amazon">
              <div className="company-logo">
                <i className="fab fa-amazon"></i>
                <img src={amazonlogo} alt="AmazonLogo" height={80} />
              </div>
              <h3 className="company-name">Amazon</h3>
              <p className="company-desc">
                Multinational technology company focusing on e-commerce and cloud computing
              </p>
              <div className="job-count">156 Open Positions</div>
            </div>
            <div className="company-card" id="meta">
              <div className="company-logo">
                <i className="fab fa-meta"></i>
                <img src={metalogo} alt="MetaLogo" height={50} />
              </div>
              <h3 className="company-name">Meta</h3>
              <p className="company-desc">
                Technology company building products that help people connect and share
              </p>
              <div className="job-count">78 Open Positions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose JobFinder?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Company Reviews</h3>
              <p>
                Get insights from employees about company culture, salaries, and work environment before you apply.
              </p>
              <Link to="/company-review" className="feature-link">
                Browse Reviews <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Salary Guide</h3>
              <p>
                Find out what you should be earning with our comprehensive salary data for thousands of positions.
              </p>
              <Link to="/salary-guide" className="feature-link">
                Check Salaries <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-briefcase"></i>
              </div>
              <h3>Employer Portal</h3>
              <p>
                Are you hiring? Post your job openings and find the perfect candidates for your organization.
              </p>
              <Link to="/employers" className="feature-link">
                Post a Job <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3><i className="fas fa-search"></i> JobFinder</h3>
              <p>
                Your gateway to finding the perfect job opportunity. We connect talented professionals with top employers worldwide.
              </p>
            </div>
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/company-review">Company Review</Link></li>
                <li><Link to="/salary-guide">Salary Guide</Link></li>
                <li><Link to="/employers">Employers/Post Job</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><Link to="/">Career Advice</Link></li>
                <li><Link to="/">Resume Builder</Link></li>
                <li><Link to="/">Interview Tips</Link></li>
                <li><Link to="/">Blog</Link></li>
                <li><Link to="/">FAQs</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Contact Us</h4>
              <p><i className="fas fa-map-marker-alt"></i> Khujraho/Rewa Road Street, Satna City, PIN Code 485001</p>
              <p><i className="fas fa-phone"></i> +919651279072</p>
              <p><i className="fas fa-envelope"></i> humanshuagrahari@hotmail.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2023-2027 Job Seeker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;