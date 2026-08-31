import "./CompanyLogos.css";

import google from "../../assets/logos/google.svg";
import amazon from "../../assets/logos/amazon.svg";
import microsoft from "../../assets/logos/microsoft.svg";
import ibm from "../../assets/logos/ibm.svg";
import adobe from "../../assets/logos/adobe.svg";
import infosys from "../../assets/logos/infosys.svg";

// Future logos
// import oracle from "../../assets/logos/oracle.svg";
// import tcs from "../../assets/logos/tcs.svg";
// import accenture from "../../assets/logos/accenture.svg";
// import wipro from "../../assets/logos/wipro.svg";

const logos = [
  {
    name: "Google",
    logo: google,
  },
  {
    name: "Amazon",
    logo: amazon,
  },
  {
    name: "Microsoft",
    logo: microsoft,
  },
  {
    name: "IBM",
    logo: ibm,
  },
  {
    name: "Adobe",
    logo: adobe,
  },
  {
    name: "Infosys",
    logo: infosys,
  },
];

const CompanyLogos = () => {
  const scrollingLogos = [...logos, ...logos];

  return (
    <section className="company-section">

      {/* Section Header */}
      <div className="container">

        <div className="company-header">

          <span className="company-tag">
            Trusted Hiring Partners
          </span>

          <h2>
            Our Learners Are Hired by Leading Companies
          </h2>

          <p>
            Helping students build successful careers at
            startups, growing companies and global enterprises.
          </p>

        </div>

      </div>

      {/* Logo Slider */}
      <div className="logo-slider">

        <div className="logo-track">

          {scrollingLogos.map((company, index) => (

            <div
              className="logo-item"
              key={`${company.name}-${index}`}
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
              />
            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default CompanyLogos;