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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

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
${form.message}

Please contact me. Thank you.`;

    const url = `https://wa.me/919886667060?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="contact-page">

      <div className="container">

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

          <div className="contact-info">

            <div className="info-card">
              <Phone />
              <div>
                <small>Phone</small>
                <h4>+91 98866 67060</h4>
              </div>
            </div>

            <div className="info-card">
              <MessageCircle />
              <div>
                <small>WhatsApp</small>
                <h4>+91 98866 67060</h4>
              </div>
            </div>

            <div className="info-card">
              <Mail />
              <div>
                <small>Email</small>
                <h4>admin@beestechnologies.in</h4>
              </div>
            </div>

            <div className="info-card">
              <MapPin />
              <div>
                <small>Visit</small>
                <h4>9th Main Rd, opposite to Zudio, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011</h4>
              </div>
            </div>

          </div>

        </div>

        <div className="contact-form">

          <h2>Let's Plan Your Career</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <select
              name="course"
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              <option>Full Stack Development</option>
              <option>Data Analytics</option>
              <option>AWS & DevOps</option>
              <option>Python Programming</option>
              <option>Digital Marketing</option>
              <option>UI/UX Design</option>
            </select>

            <textarea
              rows="5"
              name="message"
              placeholder="Message"
              onChange={handleChange}
            />

            <button type="submit">
              Request Callback
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}