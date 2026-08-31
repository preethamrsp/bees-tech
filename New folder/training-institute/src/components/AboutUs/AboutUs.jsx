import "./AboutUs.css";

import { Link } from "react-router-dom";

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
    icon: Target,
    title: "Mission",
    desc: "Bridge the gap between academic education and real-world industry requirements through practical, career-focused learning.",
  },
  {
    icon: Lightbulb,
    title: "Vision",
    desc: "Build confident, skilled and globally competitive professionals prepared for the careers of tomorrow.",
  },
  {
    icon: Heart,
    title: "Values",
    desc: "Empathy, excellence, transparency and measurable outcomes guide every learner's journey at BEES.",
  },
];


const pillars = [
  {
    icon: Users,
    title: "Industry Experts",
    desc: "Learn from experienced professionals with practical knowledge of modern industry environments.",
  },
  {
    icon: BadgeCheck,
    title: "Career Focused",
    desc: "Training designed around practical skills, interview preparation and career readiness.",
  },
  {
    icon: Globe2,
    title: "Industry Standards",
    desc: "Curriculum aligned with current technologies, tools and modern hiring expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Fees",
    desc: "Clear program pricing with flexible payment and scholarship options for eligible students.",
  },
  {
    icon: Sparkles,
    title: "Real Projects",
    desc: "Build practical projects that help you understand how skills are applied in real working environments.",
  },
  {
    icon: CircleDot,
    title: "Mentorship",
    desc: "Get guidance throughout your learning journey, from skill development to career preparation.",
  },
];


function AboutUs() {

  return (
    <main className="about-page">


      {/* =====================================
          HERO
      ===================================== */}

      <section className="about-hero">

        <div className="container about-hero-container">

          <span className="about-tag">
            About BEES
          </span>


          <h1>
            An Institute Built
            <br />
            Around <span>Outcomes.</span>
          </h1>


          <p>
            BEES Technologies Institute helps ambitious
            learners build industry-ready skills through
            practical training, real-world projects,
            mentorship and dedicated career support.
          </p>

        </div>

      </section>



      {/* =====================================
          MISSION / VISION / VALUES
      ===================================== */}

      <section className="about-purpose">

        <div className="container">


          <div className="about-purpose-header">

            <span className="about-tag">
              What Drives Us
            </span>

            <h2>
              Building careers with
              <br />
              purpose and direction.
            </h2>

          </div>


          <div className="about-purpose-grid">

            {values.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  className="about-purpose-item"
                  key={item.title}
                >

                  <div className="about-purpose-number">
                    0{index + 1}
                  </div>


                  <div className="about-purpose-icon">
                    <Icon size={21} />
                  </div>


                  <h3>
                    {item.title}
                  </h3>


                  <p>
                    {item.desc}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================
          PILLARS
      ===================================== */}

      <section className="about-pillars">

        <div className="container">


          <div className="about-pillars-header">

            <span className="about-tag about-tag-dark">
              Why BEES
            </span>


            <h2>
              What Makes
              <br />
              BEES Different.
            </h2>


            <p>
              Everything we do is designed to help students
              move from learning skills to confidently
              building their careers.
            </p>

          </div>



          <div className="about-pillars-grid">

            {pillars.map((pillar, index) => {

              const Icon = pillar.icon;

              return (

                <div
                  className="about-pillar"
                  key={pillar.title}
                >

                  <div className="about-pillar-top">

                    <div className="about-pillar-icon">
                      <Icon size={20} />
                    </div>

                    <span>
                      0{index + 1}
                    </span>

                  </div>


                  <h3>
                    {pillar.title}
                  </h3>


                  <p>
                    {pillar.desc}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================
          CTA
      ===================================== */}

      <section className="about-cta">

        <div className="container about-cta-container">

          <span className="about-tag">
            Start Your Journey
          </span>


          <h2>
            Ready to Build Your
            <br />
            Career With BEES?
          </h2>


          <p>
            Explore our industry-focused programs or speak
            with our team to find the right learning path
            for your career goals.
          </p>


          <div className="about-cta-actions">

            <Link
              to="/courses"
              className="about-primary-btn"
            >
              Explore Courses

              <ArrowRight size={16} />
            </Link>


            <Link
              to="/contact"
              className="about-secondary-btn"
            >
              Talk to Our Team
            </Link>

          </div>

        </div>

      </section>


    </main>
  );
}


export default AboutUs;