import { useState } from "react";
import "./contact.css";

import courses from "../page_courses/coursesData";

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


    const url =
      `https://wa.me/919886667060?text=${encodeURIComponent(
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

            <a
              href="https://www.google.com/maps/place/BEES+TECHNOLOGIES/@12.9320736,77.5838285,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1520360a39cb:0x2e1cfd167bdc4d3d!8m2!3d12.9320736!4d77.5838285!16s%2Fg%2F11z9r2p5yw"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
            >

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

            </a>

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


            {/* ======================================
                FULL NAME
            ====================================== */}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />



            {/* ======================================
                PHONE
            ====================================== */}

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />



            {/* ======================================
                EMAIL
            ====================================== */}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />



            {/* ======================================
                COURSE — FROM coursesData.js
            ====================================== */}

            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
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



            {/* ======================================
                MESSAGE
            ====================================== */}

            <textarea
              rows="5"
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
            />



            {/* ======================================
                SUBMIT
            ====================================== */}

            <button type="submit">
              Request Callback
            </button>


          </form>

        </div>

      </div>

    </section>

  );

}