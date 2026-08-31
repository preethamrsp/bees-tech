import "./CEOSection.css";

import { ArrowRight, Quote } from "lucide-react";

import founderImage from "../../assets/Founder.png";
import ceoImage from "../../assets/cofounder.png";

export default function CEOSection() {
  return (
    <section className="leadership-section">

      <div className="container">


        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="leadership-header">

          <span className="leadership-tag">
            OUR LEADERSHIP
          </span>

          <h2>
            The people behind
            <br />
            <span>BEES Technologies.</span>
          </h2>

          <p>
            Guided by vision, driven by purpose, and committed
            to building better careers for every learner.
          </p>

        </div>


        {/* ==================================================
            FOUNDER
        ================================================== */}

        <div className="leader-block founder-block">


          {/* IMAGE */}

          <div className="leader-image-wrapper">

            <div className="leader-image">

              <img
                src={founderImage}
                alt="Sharan Alva - Founder and Managing Director"
              />

            </div>

            <div className="leader-image-label">
              <span>FOUNDER</span>
            </div>

          </div>


          {/* CONTENT */}

          <div className="leader-content">

            <span className="leader-tag">
              FOUNDER'S MESSAGE
            </span>

            <div className="quote-icon">
              <Quote size={22} />
            </div>

            <h3>
              Welcome to
              <br />
              Bees Technologies.
            </h3>

            <p>
              Just as a strong tree grows from deep roots, a
              successful career is built on a strong foundation
              of knowledge and skills. Inspired by honeybees
              that build their hive layer by layer, we believe
              lasting success comes through continuous learning
              and steady growth.
            </p>

            <p>
              At Bees Technologies, we bridge the gap between
              academics and industry through practical training,
              real-world projects, and career-focused guidance.
              Our goal is to help every learner build the skills,
              confidence, and experience needed for success.
            </p>


            {/* SIGNATURE */}

            <div className="leader-signature">

              <strong>
                Sharan Alva
              </strong>

              <span>
                Founder & Managing Director
              </span>

              <small>
                BEES Technologies
              </small>

            </div>

          </div>

        </div>


        {/* ==================================================
            CEO
        ================================================== */}

        <div className="leader-block ceo-block">


          {/* CONTENT */}

          <div className="leader-content">

            <span className="leader-tag">
              CEO MESSAGE
            </span>

            <div className="quote-icon">
              <Quote size={22} />
            </div>

            <h3>
              Welcome to
              <br />
              BEES Technologies.
            </h3>

            <p>
              Every great success story begins with a dream.
              Dr. A.P.J. Abdul Kalam started his journey as a
              newspaper boy in Rameswaram and rose to become
              the President of India through education,
              perseverance, and hard work. His life reminds us
              that no dream is too big when supported by
              determination.
            </p>

            <p>
              At BEES Technologies, we are inspired by this
              vision. Our mission is to empower students with
              industry-relevant skills and career-focused
              mentorship that transforms potential into success.
            </p>

            <p>
              We believe today's learners are tomorrow's
              innovators, leaders, and changemakers.
            </p>


            {/* SIGNATURE */}

            <div className="leader-signature">

              <strong>
                Jenney Jaffrin
              </strong>

              <span>
                Co-founder & CEO
              </span>

              <small>
                BEES Technologies
              </small>

            </div>


            {/* LINK */}

            <a
              href="https://beestechnologies.in/ceo.html"
              className="leader-link"
            >
              Know more about our CEO
              <ArrowRight size={17} />
            </a>

          </div>


          {/* IMAGE */}

          <div className="leader-image-wrapper">

            <div className="leader-image">

              <img
                src={ceoImage}
                alt="Jenney Jaffrin - Co-founder and CEO"
              />

            </div>

            <div className="leader-image-label">
              <span>CO-FOUNDER & CEO</span>
            </div>

          </div>

        </div>


      </div>

    </section>
  );
}