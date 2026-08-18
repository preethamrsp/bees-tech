import "./Scholarship.css";

import { Link } from "react-router-dom";

import {
  BadgeCheck,
  CircleDollarSign,
  BriefcaseBusiness,
  ArrowRight,
  GraduationCap,
} from "lucide-react";


const scholarshipBenefits = [
  {
    icon: CircleDollarSign,
    text: "Up to 25% Tuition Fee Waiver",
  },
  {
    icon: BadgeCheck,
    text: "Merit Recognition Certificate",
  },
  {
    icon: BriefcaseBusiness,
    text: "Priority Placement Support",
  },
];


export default function Scholarship() {
  return (
    <section className="scholarship-section">

      <div className="container scholarship-container">


        {/* Left Content */}

        <div className="scholarship-content">

          <span className="scholarship-tag">
            Merit Scholarship
          </span>


          <h2>
            Talent Shouldn't Be
            <br />
            Limited by Capital.
          </h2>


          <p className="scholarship-description">
            Students with a CGPA of 7.0 or above can receive
            up to a 25% tuition fee waiver through the BEES
            Merit Scholarship Program.
          </p>


          {/* Benefits */}

          <div className="scholarship-benefits">

            {scholarshipBenefits.map((benefit) => {

              const Icon = benefit.icon;

              return (
                <div
                  className="scholarship-benefit"
                  key={benefit.text}
                >

                  <div className="scholarship-benefit-icon">
                    <Icon size={16} />
                  </div>

                  <span>
                    {benefit.text}
                  </span>

                </div>
              );
            })}

          </div>


          {/* Buttons */}

          <div className="scholarship-actions">

            <Link
              to="/scholarship"
              className="scholarship-primary-btn"
            >
              Apply for Scholarship

              <ArrowRight size={16} />
            </Link>


            <Link
              to="/scholarship"
              className="scholarship-secondary-btn"
            >
              Check Eligibility
            </Link>

          </div>

        </div>


        {/* Right */}

        <div className="scholarship-highlight">

          <div className="scholarship-badge">

            <div className="scholarship-badge-icon">
              <GraduationCap size={22} />
            </div>

            <span className="scholarship-up-to">
              UP TO
            </span>

            <strong>
              25%
            </strong>

            <span className="scholarship-waiver">
              Tuition Fee Waiver
            </span>

          </div>

          <p>
            Available for eligible students
          </p>

        </div>


      </div>

    </section>
  );
}