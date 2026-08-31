import "./PlacementStats.css";
import { Link } from "react-router-dom";
 
import {
  Users,
  BriefcaseBusiness,
  Building2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "3,000+",
    title: "Students Trained",
    description:
      "Successfully trained across multiple career domains.",
  },
  {
    icon: BriefcaseBusiness,
    number: "95%",
    title: "Placement Rate",
    description:
      "Students placed across growing and leading companies.",
  },
  {
    icon: Building2,
    number: "150+",
    title: "Hiring Partners",
    description:
      "Connections across startups and global enterprises.",
  },
  {
    icon: TrendingUp,
    number: "₹18 LPA",
    title: "Highest Package",
    description:
      "Highest salary package secured by our graduates.",
  },
];

export default function PlacementStats() {
  return (
    <section className="placement-section">

      <div className="container">

        {/* Header */}
        <div className="placement-header">

          <span className="placement-tag">
            Placement Success
          </span>

          <h2>
            Outcomes That Speak for Themselves
          </h2>

          <p>
            Our learners are building successful careers
            with startups, growing businesses and leading
            global companies.
          </p>

        </div>

        {/* Statistics */}
        <div className="placement-grid">

          {stats.map((item) => {

            const Icon = item.icon;

            return (
              <div
                className="placement-card"
                key={item.title}
              >

                <div className="placement-icon">
                  <Icon size={22} />
                </div>

                <h3>
                  {item.number}
                </h3>

                <h4>
                  {item.title}
                </h4>

                <p>
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* CTA */}
        <div className="placement-cta">

          <div className="placement-cta-text">

            <strong>
              Ready to build your career?
            </strong>

            <span>
              Start learning skills companies are hiring for.
            </span>

          </div>

          <Link
            to="/courses"
            className="placement-btn"
          >
            Explore Courses
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </section>
  );
}