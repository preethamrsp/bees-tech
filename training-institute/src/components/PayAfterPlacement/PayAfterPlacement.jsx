import "./PayAfterPlacement.css";

const steps = [
  {
    number: "01",
    title: "Learn",
    description:
      "Master your chosen specialization with industry experts and hands-on learning.",
  },
  {
    number: "02",
    title: "Train",
    description:
      "Build real-world projects, attend bootcamps, mock interviews and coding labs.",
  },
  {
    number: "03",
    title: "Interview",
    description:
      "Get matched with hiring partners and attend unlimited placement interviews.",
  },
  {
    number: "04",
    title: "Placed & Pay",
    description:
      "Pay your course fee only after receiving your confirmed job offer.",
  },
];

export default function PayAfterPlacement() {
  return (
    <section className="pap-section">

      <div className="container">

        <span className="pap-tag">
          PAY AFTER PLACEMENT
        </span>

        <h2>
          Learn now. Pay only
          <br />
          after you get hired.
        </h2>

        <div className="pap-timeline">

          <div className="timeline-line"></div>

          {steps.map((step) => (

            <div className="pap-card" key={step.number}>

              <div className="step-number">
                {step.number}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}