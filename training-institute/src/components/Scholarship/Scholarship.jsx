import "./Scholarship.css";
import {
  BadgeCheck,
  CircleDollarSign,
  Briefcase,
  ArrowRight,
} from "lucide-react";

export default function Scholarship() {
  return (
    <section className="scholarship-section">

      <div className="container">

        <div className="scholarship-left">

          <span className="section-tag">
            MERIT SCHOLARSHIP
          </span>

          <h2>
            Talent shouldn't be
            <br />
            limited by capital.
          </h2>

          <p>
            Students with a CGPA of 7.0 or above can
            receive up to 25% tuition fee waiver under
            the BEES Merit Scholarship Program.
          </p>

          <div className="benefits">

            <div>
              <BadgeCheck size={20}/>
              Up to 25% Fee Waiver
            </div>

            <div>
              <CircleDollarSign size={20}/>
              Merit Recognition Certificate
            </div>

            <div>
              <Briefcase size={20}/>
              Priority Placement Support
            </div>

          </div>

          <div className="scholarship-buttons">

            <button className="primary-btn">
              Apply Scholarship
            </button>

            <button className="secondary-btn">
              Check Eligibility
              <ArrowRight size={18}/>
            </button>

          </div>

        </div>

        <div className="scholarship-right">

          <h1>25%</h1>

          <span>
            SCHOLARSHIP CAP
          </span>

        </div>

      </div>

    </section>
  );
}