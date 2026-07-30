import "./PlacementStats.css";
import {
  Users,
  Briefcase,
  Building2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    icon: <Users size={42} />,
    number: "10,000+",
    title: "Students Trained",
    description: "Successfully trained across multiple domains.",
  },
  {
    icon: <Briefcase size={42} />,
    number: "95%",
    title: "Placement Rate",
    description: "Students placed in top companies.",
  },
  {
    icon: <Building2 size={42} />,
    number: "500+",
    title: "Hiring Partners",
    description: "Trusted by startups and global enterprises.",
  },
  {
    icon: <TrendingUp size={42} />,
    number: "₹18 LPA",
    title: "Highest Package",
    description: "Top salary offered to our graduates.",
  },
];

export default function PlacementStats() {
  return (
    <section className="placement-section">
      <div className="container">

        <span className="placement-tag">
          PLACEMENT SUCCESS
        </span>

        <h2>
          Placement Statistics
        </h2>

        <p className="placement-description">
          Our students are building successful careers with
          India's leading startups and global companies.
        </p>

        <div className="placement-grid">
          {stats.map((item, index) => (
            <div className="placement-card" key={index}>

              <div className="placement-icon">
                {item.icon}
              </div>

              <h3>{item.number}</h3>

              <h4>{item.title}</h4>

              <p>{item.description}</p>

            </div>
          ))}
        </div>

        <div className="placement-cta">
          <button>
            Start Your Career
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}