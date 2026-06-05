import React from "react";

import "../Employees.css"; // tumhari CSS

function Employees() {
  return (
    <div>
      

      {/* Employers Hero */}
      <section className="employers-hero">
        <div className="container">
          <div className="employers-header">
            <h1>Find Your Next Great Hire</h1>
            <p>Connect with qualified candidates, post jobs, and manage your hiring process all in one place.</p>
            <div className="hero-actions">
              <a href="#post-job" className="btn-primary">Post a Job <i className="fas fa-plus"></i></a>
              <a href="#pricing" className="btn-secondary">View Plans <i className="fas fa-crown"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* Employer Benefits */}
      <section className="employer-benefits">
        <div className="container">
          <h2 className="section-title">Why Job Seeker for Employers?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon"><i className="fas fa-users"></i></div>
              <h3>Access to Top Talent</h3>
              <p>Reach over 1 million active job Seekers with diverse skills and experience levels.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><i className="fas fa-bullseye"></i></div>
              <h3>Targeted Matching</h3>
              <p>Our AI-powered matching connects you with candidates who fit your requirements.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><i className="fas fa-tachometer-alt"></i></div>
              <h3>Easy Hiring Dashboard</h3>
              <p>Manage applications, schedule interviews, and track candidates in one intuitive dashboard.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><i className="fas fa-chart-line"></i></div>
              <h3>Analytics & Insights</h3>
              <p>Get detailed analytics on your job posts and candidate engagement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Post Job Form */}
      <section id="post-job" className="post-job">
        <div className="container">
          <h2 className="section-title">Post a Job Opening</h2>
          <p className="section-subtitle">Fill out the form below to post your job. Reach thousands of qualified candidates.</p>
          <div className="job-form-container">
            <form id="jobPostForm">
              {/* Job Details */}
              <div className="form-section">
                <h3><i className="fas fa-info-circle"></i> Job Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="jobTitle"><i className="fas fa-briefcase"></i> Job Title</label>
                    <input type="text" id="jobTitle" placeholder="e.g., Senior Software Engineer" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobType"><i className="fas fa-clock"></i> Job Type</label>
                    <select id="jobType" required>
                      <option value="">Select job type</option>
                      <option value="fulltime">Full-time</option>
                      <option value="parttime">Part-time</option>
                      <option value="contract">Contract</option>
                      <option value="internship">Internship</option>
                      <option value="remote">Remote</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="jobLocation"><i className="fas fa-map-marker-alt"></i> Location</label>
                    <input type="text" id="jobLocation" placeholder="e.g., New Delhi, India or Remote" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobSalary"><i className="fas fa-rupee-sign"></i> Salary Range</label>
                    <input type="text" id="jobSalary" placeholder="e.g., ₹90,000 - ₹120,000" />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="jobDescription"><i className="fas fa-file-alt"></i> Job Description</label>
                  <textarea id="jobDescription" rows="6" placeholder="Describe the role, responsibilities, and requirements..." required></textarea>
                  <div className="char-count">Characters: <span id="charCount">0</span>/2000</div>
                </div>
              </div>

              {/* Requirements */}
              <div className="form-section">
                <h3><i className="fas fa-graduation-cap"></i> Requirements</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="experienceLevel"><i className="fas fa-chart-line"></i> Experience Level *</label>
                    <select id="experienceLevel" required>
                      <option value="">Select experience</option>
                      <option value="entry">Entry Level (0-2 years)</option>
                      <option value="mid">Mid Level (3-5 years)</option>
                      <option value="senior">Senior (6-10 years)</option>
                      <option value="executive">Executive (10+ years)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="education"><i className="fas fa-university"></i> Education</label>
                    <select id="education">
                      <option value="">Select education</option>
                      <option value="highschool">High School</option>
                      <option value="associate">Associate Degree</option>
                      <option value="bachelor">Bachelor's Degree</option>
                      <option value="master">Master's Degree</option>
                      <option value="phd">PhD</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Company Information */}
              <div className="form-section">
                <h3><i className="fas fa-building"></i> Company Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="companyName"><i className="fas fa-building"></i> Company Name *</label>
                    <input type="text" id="companyName" placeholder="Your company name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="companyWebsite"><i className="fas fa-globe"></i> Website</label>
                    <input type="url" id="companyWebsite" placeholder="https://" />
                  </div>
                </div>
              </div>

              {/* Posting Options */}
              <div className="form-section">
                <h3><i className="fas fa-cog"></i> Posting Options</h3>
                <div className="posting-options">
                  <div className="option-group">
                    <h4>Posting Duration</h4>
                    <div className="radio-options">
                      <label>
                        <input type="radio" name="duration" value="30" defaultChecked />
                        <span className="radio-label"><strong>30 Days</strong><span>Standard posting</span></span>
                      </label>
                      <label>
                        <input type="radio" name="duration" value="60" />
                        <span className="radio-label"><strong>60 Days</strong><span>Extended visibility</span></span>
                      </label>
                      <label>
                        <input type="radio" name="duration" value="90" />
                        <span className="radio-label"><strong>90 Days</strong><span>Maximum exposure</span></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-submit">Post Job Now</button>
              </div>

            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2023 Job Seeker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Employees;