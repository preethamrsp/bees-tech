import "./CareerFinder.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { degreeData, courseData } from "./careerData";

import {
  GraduationCap,
  BookOpen,
  BriefcaseBusiness,
  IndianRupee,
  TrendingUp,
  Search,
  ArrowRight,
} from "lucide-react";

const CareerFinder = () => {
  const [mode, setMode] = useState("degree");
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState(null);

  const options =
    mode === "degree"
      ? Object.keys(degreeData)
      : Object.keys(courseData);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setSelected("");
    setResult(null);
  };

  const handleSearch = () => {
    if (!selected) {
      alert(
        `Please select a ${
          mode === "degree" ? "degree" : "course"
        }.`
      );
      return;
    }

    const selectedResult =
      mode === "degree"
        ? degreeData[selected]
        : courseData[selected];

    setResult(selectedResult);
  };

  return (
    <section className="career-finder">
      <div className="container">

        {/* Header */}
        <div className="career-header">

          <span className="career-tag">
            Career Recommendation
          </span>

          <h2>
            Discover the Best Career for You
          </h2>

          <p>
            Select your completed degree or preferred course
            and discover career opportunities that match your
            skills and interests.
          </p>

        </div>

        {/* Finder */}
        <div className="career-finder-box">

          {/* Toggle */}
          <div className="career-toggle">

            <button
              type="button"
              className={mode === "degree" ? "active" : ""}
              onClick={() => handleModeChange("degree")}
            >
              <GraduationCap size={18} />
              By Degree
            </button>

            <button
              type="button"
              className={mode === "course" ? "active" : ""}
              onClick={() => handleModeChange("course")}
            >
              <BookOpen size={18} />
              By Course
            </button>

          </div>

          {/* Search */}
          <div className="career-search">

            <div className="career-select-wrapper">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
              >
                <option value="">
                  Select{" "}
                  {mode === "degree"
                    ? "your degree"
                    : "a course"}
                </option>

                {options.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="career-search-btn"
              onClick={handleSearch}
            >
              <Search size={17} />
              Find Careers
            </button>

          </div>

        </div>

        {/* Results */}
        {result && (
          <div className="career-results">

            <div className="career-results-header">
              <span>Based on your selection</span>

              <h3>
                Recommended Career Opportunities
              </h3>
            </div>

            <div className="jobs-grid">

              {result.jobs.map((job, index) => (

                <div className="job-card" key={index}>

                  <div className="job-card-top">

                    <div className="job-icon">
                      <BriefcaseBusiness size={22} />
                    </div>

                    <div className="demand">
                      <TrendingUp size={14} />
                      High Demand
                    </div>

                  </div>

                  <h4>{job}</h4>

                  {result.salary && (
                    <div className="salary">

                      <IndianRupee size={16} />

                      <div>
                        <span>Expected Salary</span>
                        <strong>{result.salary}</strong>
                      </div>

                    </div>
                  )}

                  {result.course && (
                    <div className="recommended-course">

                      <span>Recommended Course</span>

                      <strong>
                        {result.course}
                      </strong>

                    </div>
                  )}

                  <Link
                    to="/courses"
                    className="explore-btn"
                  >
                    Explore Course
                    <ArrowRight size={16} />
                  </Link>

                </div>

              ))}

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default CareerFinder;