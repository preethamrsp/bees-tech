import "./PopularCourses.css";
import {
  Code2,
  Database,
  Cloud,
  Palette,
  BarChart3,
  Brain,
  ArrowRight,
} from "lucide-react";

const courses = [
  {
    icon: <Code2 size={42} />,
    title: "Full Stack Development",
    duration: "6 Months",
  },
  {
    icon: <Cloud size={42} />,
    title: "AWS & DevOps",
    duration: "5 Months",
  },
  {
    icon: <Database size={42} />,
    title: "Data Analytics",
    duration: "4 Months",
  },
  {
    icon: <Palette size={42} />,
    title: "UI / UX Design",
    duration: "4 Months",
  },
  {
    icon: <BarChart3 size={42} />,
    title: "Digital Marketing",
    duration: "3 Months",
  },
  {
    icon: <Brain size={42} />,
    title: "Python Programming",
    duration: "4 Months",
  },
];

export default function PopularCourses() {
  return (
    <section className="courses-section">
      <div className="container">

        <span className="section-tag">
          OUR COURSES
        </span>

        <h2>
          Popular Job-Ready Courses
        </h2>

        <p className="section-description">
          Industry-designed programs that prepare you for
          today's most in-demand careers.
        </p>

        <div className="courses-grid">

          {courses.map((course, index) => (

            <div className="course-card" key={index}>

              <div className="course-icon">
                {course.icon}
              </div>

              <h3>{course.title}</h3>

              <span className="duration">
                {course.duration}
              </span>

              <ul>
                <li>✔ Live Projects</li>
                <li>✔ Industry Mentors</li>
                <li>✔ Placement Support</li>
              </ul>

              <button>
                Learn More
                <ArrowRight size={18} />
              </button>

            </div>

          ))}

        </div>

        <div className="all-courses">

          <button>
            View All Courses
            <ArrowRight size={18} />
          </button>

        </div>

      </div>
    </section>
  );
}