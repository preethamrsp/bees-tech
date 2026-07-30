import { useMemo, useState } from "react";
import "./Courses.css";
import courses from "./coursesData";
import { Search, ArrowUpRight } from "lucide-react";

const categories = [
  "All",
  "Data & AI",
  "Software",
  "Cloud",
  "Security",
  "Emerging",
  "Language",
  "Career",
];

function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All" ||
        course.category === activeCategory;

      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.outcome.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="courses-page">
      {/* =========================
            HERO
      ========================= */}

      <section className="courses-hero">
        <div className="container">

          <span className="section-tag">
            PROGRAMS
          </span>

          <h1>
            Career-defining
            <br />
            programs.
          </h1>

          <p>
            Choose from 30+ industry-aligned programs across AI,
            Software, Cloud, Cyber Security, Emerging Technologies,
            Languages and Career Development.
          </p>

        </div>
      </section>

      {/* =========================
            FILTER BAR
      ========================= */}

      <section className="filter-section">

        <div className="container filter-wrapper">

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search programs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="category-list">

            {categories.map((category) => (

              <button
                key={category}
                className={
                  activeCategory === category
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveCategory(category)
                }
              >
                {category.toUpperCase()}
              </button>

            ))}

          </div>

        </div>

      </section>

      {/* =========================
            COURSES
      ========================= */}

      <section className="courses-grid-section">

        <div className="container">

          <div className="course-count">
            {filteredCourses.length} Programs
          </div>

          <div className="courses-grid">

            {filteredCourses.map((course) => (

              <div
                className="course-card"
                key={course.id}
              >
                <div className="course-top">

                  <span className="course-id">
                    {course.id}
                  </span>

                  <span className="course-category">
                    {course.category}
                  </span>

                </div>

                <h3>{course.title}</h3>

                <div className="course-details">

                  <div>

                    <small>Duration</small>

                    <strong>
                      {course.duration}
                    </strong>

                  </div>

                  <div>

                    <small>Outcome</small>

                    <strong>
                      {course.outcome}
                    </strong>

                  </div>

                </div>

                <div className="course-footer">

                  <span className="salary">
                    {course.salary}
                  </span>

                  <button className="enquire-btn">
                    ENQUIRE

                    <ArrowUpRight size={16} />

                  </button>

                </div>

              </div>

            ))}

          </div>

          {filteredCourses.length === 0 && (

            <div className="no-course">

              <h3>No courses found.</h3>

              <p>
                Try another keyword or category.
              </p>

            </div>

          )}

        </div>

      </section>

    </section>
  );
}

export default Courses;