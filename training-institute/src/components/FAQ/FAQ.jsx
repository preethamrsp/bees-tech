import "./FAQ.css";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the BEES placement model?",
    answer:
      "Our placement model prepares students through live projects, interview preparation, resume building, and connects them with our hiring partners for placement opportunities.",
  },
  {
    question: "How does Pay After Placement work?",
    answer:
      "Students can join eligible programs and pay the course fee only after receiving a qualifying job offer, subject to the institute's terms and conditions.",
  },
  {
    question: "Who is eligible for the merit scholarship?",
    answer:
      "Students who perform well in the scholarship assessment or satisfy the institute's eligibility criteria can receive partial or full fee waivers.",
  },
  {
    question: "Are internships provided?",
    answer:
      "Yes. Depending on the program, students may receive internship opportunities with startups and industry partners to gain practical experience.",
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
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="container">

        <span className="faq-tag">
          FAQ
        </span>

        <h2>
          Everything you wanted to ask.
        </h2>

        <div className="faq-list">

          {faqs.map((item, index) => (

            <div
              className={`faq-item ${
                active === index ? "active" : ""
              }`}
              key={index}
            >

              <button
                className="faq-question"
                onClick={() => toggle(index)}
              >

                <span>{item.question}</span>

                <div className="faq-icon">

                  {active === index ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}

                </div>

              </button>

              <div
                className={`faq-answer ${
                  active === index ? "show" : ""
                }`}
              >
                <p>{item.answer}</p>
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}