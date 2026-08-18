import "./Hero.css";
import heroImage from "../../assets/beestechgallery/10.jpeg";

import {
  ArrowRight,
  Play,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">

        {/* Left Content */}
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

          <p className="hero-description">
            Learn job-ready skills through industry-led training,
            live projects, internships and dedicated placement support.
          </p>

          {/* Features */}
          <div className="hero-features">

            <div className="hero-feature">
              <CheckCircle2 size={18} />
              <span>Live Projects</span>
            </div>

            <div className="hero-feature">
              <CheckCircle2 size={18} />
              <span>Placement Assistance</span>
            </div>

            <div className="hero-feature">
              <CheckCircle2 size={18} />
              <span>Industry Mentors</span>
            </div>

            <div className="hero-feature">
              <CheckCircle2 size={18} />
              <span>Internship Programs</span>
            </div>

          </div>

          {/* Buttons */}
          <div className="hero-buttons">

            <Link
              to="/scholarship"
              className="hero-btn hero-primary-btn"
            >
              Apply Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/courses"
              className="hero-btn hero-secondary-btn"
            >
              <Play size={17} />
              Explore Courses
            </Link>

          </div>

        </div>

        {/* Right Image */}
        <div className="hero-right">

          <div className="yellow-blob"></div>

          <img
            src={heroImage}
            alt="Student learning professional skills"
            className="hero-image"
          />

        </div>

      </div>
    </section>
  );
};

export default Hero;