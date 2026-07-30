import "./AboutUs.css";

import {
  Target,
  Lightbulb,
  Heart,
  Users,
  BadgeCheck,
  Globe2,
  ShieldCheck,
  Sparkles,
  CircleDot,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: <Target size={34} />,
    title: "Mission",
    desc: "Bridge the gap between academic education and global industry demand.",
  },
  {
    icon: <Lightbulb size={34} />,
    title: "Vision",
    desc: "Create globally competitive professionals from every corner of India.",
  },
  {
    icon: <Heart size={34} />,
    title: "Values",
    desc: "Empathy, excellence, transparency, and outcomes for every learner.",
  },
];

const pillars = [
  {
    icon: <Users size={28} />,
    title: "Industry Experts",
    desc: "Trainers from Oracle, Amazon, TCS and Google.",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "Outcome Obsessed",
    desc: "Placement-first learning with measurable career growth.",
  },
  {
    icon: <Globe2 size={28} />,
    title: "Global Standards",
    desc: "Curriculum benchmarked to international hiring expectations.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Transparent Fees",
    desc: "No hidden charges. Flexible payment and scholarship options.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Real Projects",
    desc: "Work on live projects that simulate real company environments.",
  },
  {
    icon: <CircleDot size={28} />,
    title: "1:1 Mentorship",
    desc: "Dedicated mentor supporting your journey from learning to placement.",
  },
];

function AboutUs() {
  return (
    <section className="about-page">
      {/* =====================================
          HERO
      ===================================== */}

      <section className="about-hero">
        <div className="container">
          <span className="section-tag">ABOUT BEES</span>

          <h1>
            An institute built
            <br />
            around outcomes.
          </h1>

          <p>
            BEES Technologies Institute exists to transform ambitious learners
            into globally employable professionals. We combine industry-focused
            training, real-world projects, expert mentorship, internships, and
            dedicated placement support to build successful careers.
          </p>
        </div>
      </section>

      {/* =====================================
          MISSION
      ===================================== */}

      <section className="mission-section">
        <div className="container mission-grid">
          {values.map((item, index) => (
            <div className="mission-card" key={index}>
              <div className="mission-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================
          PILLARS
      ===================================== */}

      <section className="pillars-section">
        <div className="container">
          <span className="section-tag">OUR PILLARS</span>

          <h2>What makes BEES different.</h2>

          <div className="pillars-grid">
            {pillars.map((pillar, index) => (
              <div className="pillar-card" key={index}>
                <div className="pillar-icon">{pillar.icon}</div>

                <h4>{pillar.title}</h4>

                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          CTA
      ===================================== */}

      <section className="about-cta">
        <div className="container">
          <h2>Ready to join the next cohort?</h2>

          <div className="cta-buttons">
            <button className="primary-btn">
              Browse Programs
              <ArrowRight size={18} />
            </button>

            <button className="secondary-btn">
              Book Counselling
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}

export default AboutUs;