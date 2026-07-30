import "./CareerFinder.css";
import { useState } from "react";
import { degreeData, courseData } from "./careerData";
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  IndianRupee,
  Sparkles,
} from "lucide-react";

const CareerFinder = () => {
  const [mode, setMode] = useState("degree");
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState(null);

  const options =
    mode === "degree"
      ? Object.keys(degreeData)
      : Object.keys(courseData);

  const handleSearch = () => {
    if (!selected) {
      alert(`Please select a ${mode}.`);
      return;
    }

    if (mode === "degree") {
      setResult(degreeData[selected]);
    } else {
      setResult(courseData[selected]);
    }
  };

  return (
    <section className="career-finder">

      <div className="container">

        <div className="career-header">

          <span className="career-tag">
            Career Recommendation
          </span>

          <h2>
            Discover the Best Career for You
          </h2>

          <p>
            Select your completed degree or preferred course
            and explore the career opportunities that match
            your skills.
          </p>

        </div>

        {/* Toggle */}

        <div className="career-toggle">

          <button
            className={mode === "degree" ? "active" : ""}
            onClick={() => {
              setMode("degree");
              setSelected("");
              setResult(null);
            }}
          >
            <GraduationCap size={18} />
            By Degree
          </button>

          <button
            className={mode === "course" ? "active" : ""}
            onClick={() => {
              setMode("course");
              setSelected("");
              setResult(null);
            }}
          >
            <BookOpen size={18} />
            By Course
          </button>

        </div>

        {/* Search */}

        <div className="career-search">

          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >

            <option value="">
              Select {mode === "degree" ? "Degree" : "Course"}
            </option>

            {options.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <button onClick={handleSearch}>
            Find Careers
          </button>

        </div>

        {/* Results */}

        {result && (

          <div className="career-results">

            <h3>
              Recommended Career Opportunities
            </h3>

            <div className="jobs-grid">

              {result.jobs.map((job, index) => (

                <div className="job-card" key={index}>

                  <div className="job-icon">
                    <Briefcase size={26} />
                  </div>

                  <h4>{job}</h4>

                  {result.salary && (
                    <div className="salary">

                      <IndianRupee size={18} />

                      <span>{result.salary}</span>

                    </div>
                  )}

                  <div className="demand">
                    <Sparkles size={18} />
                    High Demand
                  </div>

                  {result.course && (
                    <div className="recommended-course">

                      Recommended Course

                      <strong>
                        {result.course}
                      </strong>

                    </div>
                  )}

                  <button className="explore-btn">
                    Explore Course
                  </button>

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