import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import "./Courses.css";
import courses from "./coursesData";

import {
  Search,
  ArrowUpRight,
  Clock3,
  BriefcaseBusiness,
} from "lucide-react";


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


  /* ==========================================
     FILTER COURSES
  ========================================== */

  const filteredCourses = useMemo(() => {

    const query = search.trim().toLowerCase();

    return courses.filter((course) => {

      const matchesCategory =
        activeCategory === "All" ||
        course.category === activeCategory;


      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.outcome.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);


      return matchesCategory && matchesSearch;

    });

  }, [activeCategory, search]);


  /* ==========================================
     RESET FILTERS
  ========================================== */

  const resetFilters = () => {

    setActiveCategory("All");
    setSearch("");

  };


  return (
    <main className="programs-page">


      {/* ======================================
          HERO
      ====================================== */}

      <section className="programs-hero">

        <div className="container programs-hero-container">

          <span className="programs-tag">
            Our Programs
          </span>


          <h1>
            Career-Defining
            <br />
            <span>Programs.</span>
          </h1>


          <p>
            Explore industry-aligned programs across AI,
            software development, cloud, cyber security,
            emerging technologies, languages and career
            development.
          </p>

        </div>

      </section>



      {/* ======================================
          FILTER
      ====================================== */}

      <section className="programs-filter-section">

        <div className="container programs-filter-wrapper">


          {/* Search */}

          <div className="programs-search">

            <Search size={16} />

            <input
              type="search"
              placeholder="Search programs..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              aria-label="Search programs"
            />

          </div>



          {/* Categories */}

          <div className="programs-categories">

            {categories.map((category) => {

              const isActive =
                activeCategory === category;

              return (

                <button
                  type="button"
                  key={category}
                  className={
                    isActive ? "active" : ""
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  aria-pressed={isActive}
                >
                  {category}
                </button>

              );

            })}

          </div>

        </div>

      </section>



      {/* ======================================
          PROGRAMS
      ====================================== */}

      <section className="programs-list-section">

        <div className="container">


          {/* Results Header */}

          <div className="programs-results-header">

            <p>
              <strong>
                {filteredCourses.length}
              </strong>

              {filteredCourses.length === 1
                ? " program found"
                : " programs found"}
            </p>


            {(search || activeCategory !== "All") && (

              <button
                type="button"
                onClick={resetFilters}
              >
                Clear filters
              </button>

            )}

          </div>



          {/* Course Grid */}

          {filteredCourses.length > 0 ? (

            <div className="programs-grid">

              {filteredCourses.map((course) => (

                <article
                  className="program-card"
                  key={course.id}
                >


                  {/* Card Top */}

                  <div className="program-card-top">

                    <span className="program-id">
                      {course.id}
                    </span>

                    <span className="program-category">
                      {course.category}
                    </span>

                  </div>



                  {/* Title */}

                  <h2>
                    {course.title}
                  </h2>



                  {/* Details */}

                  <div className="program-details">


                    <div className="program-detail">

                      <div className="program-detail-icon">
                        <Clock3 size={14} />
                      </div>


                      <div>

                        <span>
                          Duration
                        </span>

                        <strong>
                          {course.duration}
                        </strong>

                      </div>

                    </div>



                    <div className="program-detail">

                      <div className="program-detail-icon">
                        <BriefcaseBusiness size={14} />
                      </div>


                      <div>

                        <span>
                          Career Outcome
                        </span>

                        <strong>
                          {course.outcome}
                        </strong>

                      </div>

                    </div>


                  </div>



                  {/* Footer */}

                  <div className="program-card-footer">


                    <div className="program-salary">

                      <span>
                        Expected Salary
                      </span>

                      <strong>
                        {course.salary}
                      </strong>

                    </div>



                    <Link
                      to="/contact"
                      className="program-enquire"
                    >
                      Enquire

                      <ArrowUpRight size={15} />
                    </Link>


                  </div>


                </article>

              ))}

            </div>

          ) : (

            /* ==================================
               EMPTY STATE
            ================================== */

            <div className="programs-empty">

              <div className="programs-empty-icon">
                <Search size={20} />
              </div>

              <h2>
                No programs found
              </h2>

              <p>
                Try another search term or select a
                different category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
              >
                View All Programs
              </button>

            </div>

          )}

        </div>

      </section>


    </main>
  );
}


export default Courses;