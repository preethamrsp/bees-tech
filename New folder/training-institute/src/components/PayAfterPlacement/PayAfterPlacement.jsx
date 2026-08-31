import "./PayAfterPlacement.css";

import {
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  BadgeCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Learn",
    description:
      "Master your chosen specialization with industry experts and hands-on learning.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Train",
    description:
      "Build real-world projects, attend bootcamps, mock interviews and coding labs.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Interview",
    description:
      "Get matched with hiring partners and attend placement interviews.",
    icon: BriefcaseBusiness,
  },
  {
    number: "04",
    title: "Placed & Pay",
    description:
      "Pay your course fee only after receiving your confirmed job offer.",
    icon: BadgeCheck,
  },
];

export default function PayAfterPlacement() {
  return (
    <section className="pap-section">

      <div className="container">

        {/* Header */}
        <div className="pap-header">

          <span className="pap-tag">
            Pay After Placement
          </span>

          <h2>
            Learn Now. Pay Only
            <br />
            After You Get Hired.
          </h2>

          <p>
            Focus on building your career without worrying about
            the course fee upfront. Learn, get trained, secure a
            job and then pay.
          </p>

        </div>

        {/* Timeline */}
        <div className="pap-timeline">

          <div className="timeline-line"></div>

          {steps.map((step) => {

            const Icon = step.icon;

            return (
              <div
                className="pap-card"
                key={step.number}
              >

                {/* Step Indicator */}
                <div className="pap-step">

                  <div className="step-number">
                    {step.number}
                  </div>

                </div>

                {/* Icon */}
                <div className="pap-icon">
                  <Icon size={21} />
                </div>

                {/* Content */}
                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}