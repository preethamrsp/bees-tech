import "./FAQ.css";

import { useState } from "react";

import {
  Plus,
  Minus,
  HelpCircle,
} from "lucide-react";


const faqs = [
  {
    question: "What is the BEES placement model?",
    answer:
      "Our placement model prepares students through live projects, interview preparation, resume building, and connects them with our hiring partners for placement opportunities.",
  },
  {
    question: "How does Pay After Placement work?",
    answer:
      "Students can join eligible programs and pay the course fee only after receiving a qualifying job offer, subject to the institute's eligibility requirements and terms.",
  },
  {
    question: "Who is eligible for the merit scholarship?",
    answer:
      "Eligible students can receive up to a 25% tuition fee waiver under the BEES Merit Scholarship Program, subject to the institute's scholarship eligibility criteria.",
  },
  {
    question: "Are internships provided?",
    answer:
      "Depending on the program, students may receive internship opportunities with startups and industry partners to gain practical, real-world experience.",
  },
  {
    question: "Do I get certifications?",
    answer:
      "Yes. Students receive course completion certificates along with project experience that can strengthen their professional portfolio.",
  },
  {
    question: "How long are the programs?",
    answer:
      "Programs typically range from 3 to 8 months depending on the course and specialization you choose.",
  },
];


export default function FAQ() {

  const [active, setActive] = useState(0);


  const toggle = (index) => {

    setActive(
      active === index
        ? null
        : index
    );

  };


  return (
    <section className="faq-section">

      <div className="container faq-container">


        {/* Header */}

        <div className="faq-header">

          <span className="faq-tag">
            <HelpCircle size={13} />
            Frequently Asked Questions
          </span>

          <h2>
            Everything You
            <br />
            Wanted to Ask.
          </h2>

          <p>
            Find answers to common questions about our
            courses, placements, scholarships and training
            programs.
          </p>

        </div>


        {/* FAQ List */}

        <div className="faq-list">

          {faqs.map((item, index) => {

            const isActive = active === index;

            const answerId =
              `faq-answer-${index}`;

            const questionId =
              `faq-question-${index}`;

            return (

              <div
                className={`faq-item ${
                  isActive ? "active" : ""
                }`}
                key={item.question}
              >

                {/* Question */}

                <button
                  id={questionId}
                  className="faq-question"
                  onClick={() => toggle(index)}
                  aria-expanded={isActive}
                  aria-controls={answerId}
                >

                  <span className="faq-question-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {item.question}
                  </span>


                  <span className="faq-icon">

                    {isActive ? (
                      <Minus size={16} />
                    ) : (
                      <Plus size={16} />
                    )}

                  </span>

                </button>


                {/* Answer */}

                <div
                  id={answerId}
                  className={`faq-answer ${
                    isActive ? "show" : ""
                  }`}
                  role="region"
                  aria-labelledby={questionId}
                >

                  <div className="faq-answer-inner">

                    <p>
                      {item.answer}
                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>


      </div>

    </section>
  );
}