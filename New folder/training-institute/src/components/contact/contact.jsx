import { useState } from "react";
import "./contact.css";

import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  /* ==========================================
     FORM CHANGE
  ========================================== */

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  /* ==========================================
     WHATSAPP FORM SUBMIT
  ========================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.course
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const whatsappMessage = `Hello BEES Technologies,

I would like to book a FREE counselling session.

👤 Full Name: ${form.name}

📞 Phone: ${form.phone}

📧 Email: ${form.email}

🎓 Interested Course: ${form.course}

📝 Message:
${form.message || "No additional message."}

Please contact me. Thank you.`;

    const url = `https://wa.me/919886667060?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };


  return (
    <section className="contact-page">

      <div className="container">

        {/* ==========================================
            LEFT SECTION
        ========================================== */}

        <div className="contact-left">

          <span className="section-tag">
            TALK TO BEES
          </span>


          <h1>
            Book a free
            <br />
            counselling session.
          </h1>


          <p>
            Tell us about your goals and our career advisors
            will guide you toward the right program.
          </p>


          {/* ==========================================
              CONTACT INFORMATION
          ========================================== */}

          <div className="contact-info">


            {/* ========================================
                PHONE
            ======================================== */}

            <a
              href="tel:+919886667060"
              className="info-card"
            >

              <Phone />

              <div>

                <small>
                  Phone
                </small>

                <h4>
                  +91 98866 67060
                </h4>

              </div>

            </a>


            {/* ========================================
                WHATSAPP
            ======================================== */}

            <a
              href="https://wa.me/919886667060"
              target="_blank"
              rel="noopener noreferrer"
              className="info-card"
            >

              <MessageCircle />

              <div>

                <small>
                  WhatsApp
                </small>

                <h4>
                  +91 98866 67060
                </h4>

              </div>

            </a>


            {/* ========================================
                EMAIL
            ======================================== */}

            <a
              href="mailto:admin@beestechnologies.in"
              className="info-card"
            >

              <Mail />

              <div>

                <small>
                  Email
                </small>

                <h4>
                  admin@beestechnologies.in
                </h4>

              </div>

            </a>


            {/* ========================================
                LOCATION
            ======================================== */}

            <div className="info-card">

              <MapPin />

              <div>

                <small>
                  Visit
                </small>

                <h4>
                  9th Main Rd, opposite to Zudio,
                  Jayanagar 3rd Block, Jayanagar,
                  Bengaluru, Karnataka 560011
                </h4>

              </div>

            </div>


          </div>

        </div>


        {/* ==========================================
            RIGHT — CONTACT FORM
        ========================================== */}

        <div className="contact-form">

          <h2>
            Let's Plan Your Career
          </h2>


          <form onSubmit={handleSubmit}>


            {/* FULL NAME */}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />


            {/* PHONE */}

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />


            {/* EMAIL */}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />


            {/* COURSE */}

            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Course
              </option>

              <option value="Full Stack Development">
                Full Stack Development
              </option>

              <option value="Data Analytics">
                Data Analytics
              </option>

              <option value="AWS & DevOps">
                AWS & DevOps
              </option>

              <option value="Python Programming">
                Python Programming
              </option>

              <option value="Digital Marketing">
                Digital Marketing
              </option>

              <option value="UI/UX Design">
                UI/UX Design
              </option>

            </select>


            {/* MESSAGE */}

            <textarea
              rows="5"
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
            />


            {/* SUBMIT */}

            <button type="submit">
              Request Callback
            </button>


          </form>

        </div>

      </div>

    </section>
  );
}