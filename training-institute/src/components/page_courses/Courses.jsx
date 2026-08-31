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
  "Language",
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
            languages and career development.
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



          {/* ==================================
              COURSE GRID
          ================================== */}

          {filteredCourses.length > 0 ? (

            <div className="programs-grid">

              {filteredCourses.map((course) => (

                <article
                  className="program-card"
                  key={course.id}
                >


                  {/* ==========================
                      CARD TOP
                  ========================== */}

                  <div className="program-card-top">

                    <span className="program-id">
                      {course.id}
                    </span>

                    <span className="program-category">
                      {course.category}
                    </span>

                  </div>



                  {/* ==========================
                      TITLE
                  ========================== */}

                  <h2>
                    {course.title}
                  </h2>



                  {/* ==========================
                      COURSE DETAILS
                  ========================== */}

                  <div className="program-details">


                    {/* Duration */}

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



                    {/* Career Outcome */}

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



                  {/* ==========================
                      FOOTER
                  ========================== */}

                  <div className="program-card-footer">


                    {/* PRICE */}

                    <div className="program-price-section">

                      <span className="program-price-label">
                        Course Fee
                      </span>


                      <div className="program-price">

                        <span className="program-original-price">
                          ₹{course.price.toLocaleString("en-IN")}
                        </span>


                        <span className="program-discount">
                          {course.discount}% OFF
                        </span>

                      </div>


                      <strong className="program-discounted-price">
                        ₹{course.discountedPrice.toLocaleString("en-IN")}
                      </strong>


                      {/* Salary */}

                      <span className="program-salary-text">
                        Expected Salary: {course.salary}
                      </span>

                    </div>



                    {/* ENQUIRE BUTTON */}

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



          {/* ==================================
              SCHOLARSHIP TERMS
          ================================== */}

          <div className="programs-terms">

            <p>
              <strong>* Scholarship Terms:</strong>{" "}
              Course discounts are subject to eligibility
              based on academic performance. Students with
              a minimum CGPA of <strong>7.0</strong> are
              eligible for scholarship consideration.
              Students with a CGPA of <strong>9.0 or above</strong>
              are eligible for the maximum scholarship of
              <strong> 25%</strong>.
            </p>

            <p>
              Scholarship percentage is determined based
              on the student's verified academic records
              and applicable scholarship criteria.
            </p>

          </div>


        </div>

      </section>


    </main>
  );
}


export default Courses;