import "./CompanyLogos.css";

import google from "../../assets/logos/google.svg";
import amazon from "../../assets/logos/amazon.svg";
import microsoft from "../../assets/logos/microsoft.svg";
// import oracle from "../../assets/logos/oracle.svg";
import ibm from "../../assets/logos/ibm.svg";
import adobe from "../../assets/logos/adobe.svg";
import infosys from "../../assets/logos/infosys.svg";
// import tcs from "../../assets/logos/tcs.svg";
// import accenture from "../../assets/logos/accenture.svg";
// import wipro from "../../assets/logos/wipro.svg";

const logos = [
  google,
  amazon,
  microsoft,
//   oracle,
  ibm,
  adobe,
  infosys,
//   tcs,
//   accenture,
//   wipro,
];

const CompanyLogos = () => {
  return (
    <section className="company-section">

      <div className="container">

        <span className="section-tag">
          TRUSTED HIRING PARTNERS
        </span>

        <h2>
          Our learners are hired by leading companies.
        </h2>

        <p>
          Helping students launch careers at startups,
          unicorns and global enterprises.
        </p>

      </div>

      <div className="logo-slider">

        <div className="logo-track">

          {[...logos, ...logos].map((logo, index) => (
            <div className="logo-item" key={index}>
              <img src={logo} alt="Company Logo" />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default CompanyLogos;