import { useMemo, useState } from "react";
import "./ScholarshipPage.css";

import courses from "../page_courses/coursesData";

import {
  Award,
  CheckCircle2,
} from "lucide-react";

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
  const COURSE_FEE = 40000;
const fee = COURSE_FEE;

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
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
    (fee * scholarship) / 100
  );

  const payable = fee - amountSaved;

  /* ==========================================
      APPLY
  ========================================== */

  const applyScholarship = () => {
    if (
      !student.name ||
      !student.phone ||
      !student.email ||
      !student.course
    ) {
      alert("Please fill all the details.");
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

Scholarship Details

CGPA : ${cgpa}

Program Fee :
₹${fee.toLocaleString("en-IN")}

Scholarship :
${scholarship}%

Scholarship Amount :
₹${amountSaved.toLocaleString("en-IN")}

Final Payable Fee :
₹${payable.toLocaleString("en-IN")}

Please contact me regarding the scholarship process.`;

    window.open(
      `https://wa.me/918217703077?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <section className="scholarship-page">

      {/* ==========================================
          HERO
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
          CONTENT
      ========================================== */}

      <section className="eligibility-section">

        <div className="container scholarship-grid">

          {/* ==========================
              LEFT
          ========================== */}

          <div className="eligibility-left">

            <span className="section-tag">
              ELIGIBILITY
            </span>

            <h2>
              Scholarship Eligibility
            </h2>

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
                  Scholarship is granted
                  based on merit and
                  availability
                </span>

              </div>

            </div>

            <div className="recognition-box">

              <Award size={34} />

              <div>

                <h4>
                  Merit Recognition
                </h4>

                <p>
                  Students receiving scholarships
                  also receive priority placement
                  assistance, internship guidance,
                  and a merit recognition
                  certificate.
                </p>

              </div>

            </div>

          </div>

          {/* Calculator starts here in Part 1B */}

                    {/* ==========================
              RIGHT
          ========================== */}

          <div className="calculator">

            <span className="section-tag">
              SCHOLARSHIP CALCULATOR
            </span>

            <h2>Estimate your Scholarship</h2>

            {/* ==========================
                STUDENT DETAILS
            ========================== */}

            <div className="student-form">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={student.name}
                onChange={handleChange}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={student.phone}
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={student.email}
                onChange={handleChange}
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

            {/* ==========================
                CGPA
            ========================== */}

            <div className="slider-box">

              <div className="slider-header">

                <span>Your CGPA</span>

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
                onChange={(e) =>
                  setCgpa(Number(e.target.value))
                }
              />

            </div>
{/* ==========================
    PROGRAM FEE
========================== */}

<div className="slider-box">

  <div className="slider-header">

    <span>Program Fee</span>

    <strong>
      ₹40,000
    </strong>

  </div>

  <div
    style={{
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,.12)",
      padding: "18px",
      borderRadius: "12px",
      textAlign: "center",
      color: "#fff",
      fontWeight: "600",
      fontSize: "18px",
    }}
  >
    Standard Course Fee
  </div>

</div>

            {/* ==========================
                RESULT
            ========================== */}

            <div className="result-grid">

              <div className="result-card highlight">

                <small>Scholarship</small>

                <h3>
                  {scholarship}%
                </h3>

              </div>

              <div className="result-card">

                <small>You Save</small>

                <h3>
                  ₹{amountSaved.toLocaleString("en-IN")}
                </h3>

              </div>

              <div className="result-card">

                <small>Final Fee</small>

                <h3>
                  ₹{payable.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

            {/* ==========================
                BUTTON
            ========================== */}

            <button
              className="apply-btn"
              onClick={applyScholarship}
            >
              Apply for Scholarship
            </button>

          </div>

        </div>

      </section>

    </section>
  );
}

export default ScholarshipPage;