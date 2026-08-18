import { useMemo, useState } from "react";
import "./ScholarshipPage.css";

import courses from "../page_courses/coursesData";

import {
  Award,
  CheckCircle2,
} from "lucide-react";

const COURSE_FEE = 40000;

function ScholarshipPage() {
  /* ==========================================
     STUDENT DETAILS
  ========================================== */

  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
  });

  const [cgpa, setCgpa] = useState(7.5);

  /* ==========================================
     FORM CHANGE
  ========================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ==========================================
     SCHOLARSHIP CALCULATION
  ========================================== */

  const scholarship = useMemo(() => {
    if (cgpa >= 9) return 25;
    if (cgpa >= 8.5) return 20;
    if (cgpa >= 8) return 18;
    if (cgpa >= 7.5) return 15;
    if (cgpa >= 7) return 10;

    return 0;
  }, [cgpa]);

  const amountSaved = Math.round(
    (COURSE_FEE * scholarship) / 100
  );

  const payable = COURSE_FEE - amountSaved;

  /* ==========================================
     APPLY FOR SCHOLARSHIP
  ========================================== */

  const applyScholarship = () => {
    if (
      !student.name.trim() ||
      !student.phone.trim() ||
      !student.email.trim() ||
      !student.course
    ) {
      alert("Please fill all the details.");
      return;
    }

    if (cgpa < 7) {
      alert(
        "A minimum CGPA of 7.0 is required to apply for the merit scholarship."
      );
      return;
    }

    const message = `Hello BEES Technologies,

I would like to apply for the Merit Scholarship.

━━━━━━━━━━━━━━━━━━━━

👤 Name
${student.name}

📞 Phone
${student.phone}

📧 Email
${student.email}

🎓 Course
${student.course}

━━━━━━━━━━━━━━━━━━━━

SCHOLARSHIP DETAILS

CGPA:
${cgpa.toFixed(1)}

Program Fee:
₹${COURSE_FEE.toLocaleString("en-IN")}

Scholarship:
${scholarship}%

Scholarship Amount:
₹${amountSaved.toLocaleString("en-IN")}

Final Payable Fee:
₹${payable.toLocaleString("en-IN")}

━━━━━━━━━━━━━━━━━━━━

Please contact me regarding the scholarship process.

Thank you.`;

    const whatsappURL = `https://wa.me/919886667060?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="scholarship-page">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section className="scholarship-hero">

        <div className="container">

          <span className="section-tag">
            MERIT SCHOLARSHIP
          </span>

          <h1>
            Talent deserves
            <br />
            opportunities.
          </h1>

          <p>
            BEES Technologies provides scholarships
            of up to <strong>25%</strong> for deserving
            students based on academic performance.
            Estimate your scholarship instantly and
            apply in less than a minute.
          </p>

        </div>

      </section>


      {/* ==========================================
          ELIGIBILITY + CALCULATOR
      ========================================== */}

      <section className="eligibility-section">

        <div className="container scholarship-grid">

          {/* ======================================
              LEFT SIDE
          ====================================== */}

          <div className="eligibility-left">

            <span className="section-tag">
              ELIGIBILITY
            </span>

            <h2>
              Scholarship Eligibility
            </h2>


            {/* ====================================
                ELIGIBILITY LIST
            ==================================== */}

            <div className="eligibility-list">

              <div className="eligibility-item">

                <CheckCircle2 />

                <span>
                  Students with a CGPA of
                  <strong> 7.0 or above</strong>
                </span>

              </div>


              <div className="eligibility-item">

                <CheckCircle2 />

                <span>
                  Applicable for all BEES
                  Technologies programs
                </span>

              </div>


              <div className="eligibility-item">

                <CheckCircle2 />

                <span>
                  Valid academic documents
                  must be submitted
                </span>

              </div>


              <div className="eligibility-item">

                <CheckCircle2 />

                <span>
                  Scholarship is granted based
                  on merit and availability
                </span>

              </div>

            </div>


            {/* ====================================
                MERIT RECOGNITION
            ==================================== */}

            <div className="recognition-box">

              <Award />

              <div>

                <h4>
                  Merit Recognition
                </h4>

                <p>
                  Students receiving scholarships
                  also receive priority placement
                  assistance, internship guidance,
                  and a merit recognition certificate.
                </p>

              </div>

            </div>

          </div>


          {/* ======================================
              RIGHT SIDE - CALCULATOR
          ====================================== */}

          <div className="calculator">

            <span className="section-tag">
              SCHOLARSHIP CALCULATOR
            </span>

            <h2>
              Estimate your Scholarship
            </h2>


            {/* ====================================
                STUDENT FORM
            ==================================== */}

            <div className="student-form">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={student.name}
                onChange={handleChange}
                autoComplete="name"
              />


              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={student.phone}
                onChange={handleChange}
                autoComplete="tel"
              />


              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={student.email}
                onChange={handleChange}
                autoComplete="email"
              />


              <select
                name="course"
                value={student.course}
                onChange={handleChange}
              >

                <option value="">
                  Select Course
                </option>

                {courses.map((course) => (

                  <option
                    key={course.id}
                    value={course.title}
                  >
                    {course.title}
                  </option>

                ))}

              </select>

            </div>


            {/* ====================================
                CGPA SLIDER
            ==================================== */}

            <div className="slider-box">

              <div className="slider-header">

                <span>
                  Your CGPA
                </span>

                <strong>
                  {cgpa.toFixed(1)}
                </strong>

              </div>


              <input
                type="range"
                min="0"
                max="10"
                step="0.1"
                value={cgpa}
                aria-label="Your CGPA"
                onChange={(e) =>
                  setCgpa(Number(e.target.value))
                }
              />

            </div>


            {/* ====================================
                PROGRAM FEE
            ==================================== */}

            <div className="slider-box">

              <div className="slider-header">

                <span>
                  Program Fee
                </span>

                <strong>
                  ₹{COURSE_FEE.toLocaleString("en-IN")}
                </strong>

              </div>


              <div className="program-fee-box">
                Standard Course Fee
              </div>

            </div>


            {/* ====================================
                RESULTS
            ==================================== */}

            <div className="result-grid">


              {/* Scholarship */}

              <div className="result-card highlight">

                <small>
                  Scholarship
                </small>

                <h3>
                  {scholarship}%
                </h3>

              </div>


              {/* Savings */}

              <div className="result-card">

                <small>
                  You Save
                </small>

                <h3>
                  ₹{amountSaved.toLocaleString("en-IN")}
                </h3>

              </div>


              {/* Final Fee */}

              <div className="result-card">

                <small>
                  Final Fee
                </small>

                <h3>
                  ₹{payable.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>


            {/* ====================================
                APPLY BUTTON
            ==================================== */}

            <button
              type="button"
              className="apply-btn"
              onClick={applyScholarship}
            >
              Apply for Scholarship
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ScholarshipPage;