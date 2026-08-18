import "./PopularCourses.css";
import { Link } from "react-router-dom";

import {
  Code2,
  Database,
  Cloud,
  Palette,
  BarChart3,
  Brain,
  ArrowRight,
  Check,
  Clock3,
} from "lucide-react";

const courses = [
  {
    icon: Code2,
    title: "Full Stack Development",
    duration: "6 Months",
  },
  {
    icon: Cloud,
    title: "AWS & DevOps",
    duration: "5 Months",
  },
  {
    icon: Database,
    title: "Data Analytics",
    duration: "4 Months",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    duration: "4 Months",
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    duration: "3 Months",
  },
  {
    icon: Brain,
    title: "Python Programming",
    duration: "4 Months",
  },
];

const courseFeatures = [
  "Live Projects",
  "Industry Mentors",
  "Placement Support",
];

export default function PopularCourses() {
  return (
    <section className="courses-section">

      <div className="container">

        {/* Header */}
        <div className="courses-header">

          <span className="courses-tag">
            Our Courses
          </span>

          <h2>
            Popular Job-Ready Courses
          </h2>

          <p>
            Industry-designed programs that prepare you with
            practical skills for today's most in-demand careers.
          </p>

        </div>

        {/* Courses */}
        <div className="courses-grid">

          {courses.map((course) => {

            const Icon = course.icon;

            return (
              <div
                className="course-card"
                key={course.title}
              >

                {/* Top */}
                <div className="course-card-top">

                  <div className="course-icon">
                    <Icon size={25} />
                  </div>

                  <div className="course-duration">
                    <Clock3 size={13} />
                    {course.duration}
                  </div>

                </div>

                {/* Course Title */}
                <h3>
                  {course.title}
                </h3>

                {/* Features */}
                <ul className="course-features">

                  {courseFeatures.map((feature) => (
                    <li key={feature}>

                      <span className="course-check">
                        <Check size={12} />
                      </span>

                      {feature}

                    </li>
                  ))}

                </ul>

                {/* CTA */}
                <Link
                  to="/courses"
                  className="course-learn-btn"
                >
                  Learn More
                  <ArrowRight size={15} />
                </Link>

              </div>
            );
          })}

        </div>

        {/* View All */}
        <div className="all-courses">

          <Link
            to="/courses"
            className="view-courses-btn"
          >
            View All Courses
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </section>
  );
}