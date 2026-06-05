import React from "react";
import "../Jobs.css";

const jobsData = [
  {
    title: "Position - Internship",
    company: "Alexander Balvis Productions",
    locations: "Hyderabad, Chennai, Jaipur, Kolkata",
    duration: "No fixed duration",
    stipend: "Unpaid",
    start: "1-3 months",
  },
  {
    title: "HR Intern",
    company: "Paytm",
    rating: 3.2,
    locations: "Chandigarh",
    duration: "3 months duration",
    stipend: "Unpaid",
    start: "1-3 months",
  },
  {
    title: "Apprentice",
    company: "Starbucks",
    rating: 4.0,
    locations: "Kolkata, Mumbai, New Delhi, Hyderabad",
    duration: "6 months duration",
    stipend: "Unpaid",
    start: "1-3 months",
  },
];

function Jobs() {
  return (
    <div className="jobs-container">
      <div className="search-filter">
        <input type="text" placeholder="Search jobs" />
        <div className="filters">
          <button>Department</button>
          <button>Stipend</button>
          <button>Duration</button>
          <button>Industry</button>
        </div>
      </div>

      <div className="jobs-list">
        {jobsData.map((job, index) => (
          <div className="job-card" key={index}>
            <div className="job-header">
              <h3>{job.title}</h3>
              {job.rating && <span className="rating">⭐ {job.rating}</span>}
            </div>
            <p className="company">{job.company}</p>
            <p className="location">📍 {job.locations}</p>
            <p className="duration">⏱ {job.duration}</p>
            <p className="stipend">💰 {job.stipend}</p>
            <p className="start">Starts in {job.start}</p>
            <button className="apply-btn">Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;