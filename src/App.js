import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  // Replace with your keys from Adzuna
  const APP_ID = "db896968";
  const APP_KEY = "3f6d59b896e7046c19289e1fc580ae14";

  const searchJobs = async () => {
    if (!keyword) return;

    try {
      const res = await fetch(
        `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${APP_ID}&app_key=${APP_KEY}&results_per_page=10&what=${keyword}&where=${location}`
      );

      if (!res.ok) throw new Error("Error fetching jobs");

      const data = await res.json();
      setJobs(data.results);
      setError("");
    } catch (err) {
      setError(err.message);
      setJobs([]);
    }
  };

  return (
    <div className="app">
      <h1>💼 Job Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Keyword (e.g. Developer)"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location (e.g. Delhi)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={searchJobs}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="jobs-list">
        {jobs.length === 0 && !error && <p>No jobs found. Try a search.</p>}

        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h2>{job.title}</h2>
            <p><b>Company:</b> {job.company.display_name}</p>
            <p><b>Location:</b> {job.location.display_name}</p>
            <p><b>Category:</b> {job.category.label}</p>
            <p><b>Salary:</b> {job.salary_min ? `₹${job.salary_min} - ₹${job.salary_max}` : "Not disclosed"}</p>
            <a href={job.redirect_url} target="_blank" rel="noreferrer">
              View Job →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
