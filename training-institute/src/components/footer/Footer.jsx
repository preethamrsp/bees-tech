import "./Footer.css";

import { Link } from "react-router-dom";

import logo from "../../assets/logos/logo.png";

import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa6";


const instituteLinks = [
  {
    label: "About Us",
    path: "/about",
  },
  {
    label: "Courses",
    path: "/courses",
  },
  {
    label: "Scholarship",
    path: "/scholarship",
  },
  {
    label: "Contact Us",
    path: "/contact",
  },
];


const programLinks = [
  "Full Stack Development",
  "AWS & DevOps",
  "Data Analytics",
  "UI / UX Design",
  "Digital Marketing",
];


const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "#",
    icon: FaYoutube,
  },
  {
    label: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
];


function Footer() {

  const currentYear = new Date().getFullYear();


  return (
    <footer className="footer">

      <div className="container footer-container">


        {/* ==================================
            BRAND
        ================================== */}

        <div className="footer-brand">

          <Link
            to="/"
            className="footer-logo-link"
          >

            <img
              src={logo}
              alt="BEES Technologies"
              className="footer-logo"
            />

          </Link>


          <p>
            Empowering future professionals with
            industry-ready skills, practical training
            and career-focused education.
          </p>


          <span className="footer-brand-line">
            Learn. Build. Get Placed. Succeed.
          </span>


          {/* Social Media */}

          <div className="footer-socials">

            {socialLinks.map((social) => {

              const Icon = social.icon;

              return (

                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <Icon size={15} />

                </a>

              );

            })}

          </div>

        </div>


        {/* ==================================
            INSTITUTE
        ================================== */}

        <div className="footer-column">

          <h3>
            Institute
          </h3>

          <nav className="footer-nav">

            {instituteLinks.map((link) => (

              <Link
                key={link.label}
                to={link.path}
              >
                {link.label}
              </Link>

            ))}

          </nav>

        </div>


        {/* ==================================
            PROGRAMS
        ================================== */}

        <div className="footer-column">

          <h3>
            Popular Programs
          </h3>

          <nav className="footer-nav">

            {programLinks.map((program) => (

              <Link
                key={program}
                to="/courses"
              >
                {program}
              </Link>

            ))}

          </nav>

        </div>


        {/* ==================================
            CONTACT
        ================================== */}

        <div className="footer-column footer-contact">

          <h3>
            Contact
          </h3>


          {/* Address */}

          <div className="footer-contact-item">

            <div className="footer-contact-icon">
              <MapPin size={15} />
            </div>

            <span>
              9th Main Rd, opposite to Zudio, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011
            </span>

          </div>


          {/* Email */}

          <a
            href="mailto:admin@beestechnologies.in"
            className="footer-contact-item"
          >

            <div className="footer-contact-icon">
              <Mail size={15} />
            </div>

            <span>
              admin@beestechnologies.in
            </span>

          </a>


          {/* Phone */}

          <a
            href="tel:+919886667060"
            className="footer-contact-item"
          >

            <div className="footer-contact-icon">
              <Phone size={15} />
            </div>

            <span>
              +91 98866 67060
            </span>

          </a>


          {/* Contact CTA */}

          <Link
            to="/contact"
            className="footer-contact-link"
          >

            Get in Touch

            <ArrowUpRight size={14} />

          </Link>

        </div>


      </div>


      {/* ==================================
          FOOTER BOTTOM
      ================================== */}

      <div className="footer-bottom">

        <div className="container footer-bottom-container">

          <p>
            © {currentYear} BEES Technologies.
            All rights reserved.
          </p>


          <div className="footer-legal">

            <Link to="/privacy">
              Privacy Policy
            </Link>

            <Link to="/terms">
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}


export default Footer;