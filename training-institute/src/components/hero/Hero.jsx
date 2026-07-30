import "./Hero.css";
import heroImage from "../../assets/images/hero-image.jpg";

import {
  ArrowRight,
  Play,
  CheckCircle,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="hero">

      <div className="container hero-container">

        {/* Left */}

        <div className="hero-left">

          <h1>
            Unemployment isn't
            <br />
            a lack of talent.
          </h1>

          <h2>
            It's the gap between
            <span> outdated skills </span>
            and today's
            <span> high-demand opportunities.</span>
          </h2>

          <p>
            Learn job-ready skills through industry-led
            training, live projects, internships and
            dedicated placement support.
          </p>

          <div className="hero-features">

            <div>
              <CheckCircle size={18}/>
              Live Projects
            </div>

            <div>
              <CheckCircle size={18}/>
              Placement Assistance
            </div>

            <div>
              <CheckCircle size={18}/>
              Industry Mentors
            </div>

            <div>
              <CheckCircle size={18}/>
              Internship Programs
            </div>

          </div>

          <div className="hero-buttons">

            <button className="primary-btn">
             <a href="/scholarship">Apply Now</a>
              <ArrowRight size={18}/>
            </button>

            <button className="secondary-btn">
              <Play size={18}/>
              <a href="/courses">Explore Courses</a>
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="hero-right">

          <div className="yellow-blob"></div>

          <img
            src={heroImage}
            alt="Student"
            className="hero-image"
          />
{/* 
          <div className="placement-card">

            <span>Highest Package</span>

            <h3>₹18.4L</h3>

            <p>Software Engineer</p>

          </div> */}

        </div>

      </div>

    </section>
  );
};

export default Hero;