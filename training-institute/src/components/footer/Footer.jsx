import "./Footer.css";
import logo from "../../assets/logos/logo.png";

import {
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        {/* Left Section */}

        <div className="footer-brand">

          <img src={logo} alt="BEES Technologies" className="footer-logo" />

          <p>
            Empowering Future Innovators Through Skills,
            Technology, and Career Excellence.
          </p>

          <h4>Learn. Build. Get Placed. Succeed.</h4>

          <div className="social-icons">

            <a href="#">
              <FaLinkedinIn size={20} />
            </a>

            <a href="#">
              <FaInstagram size={20} />
            </a>

            <a href="#">
              <FaYoutube size={20} />
            </a>

            <a href="#">
              <FaFacebookF size={20} />
            </a>

          </div>

        </div>

        {/* Institute */}

        <div className="footer-links">

          <h3>Institute</h3>

          <a href="#">About Us</a>
          <a href="#">Placements</a>
          <a href="#">Scholarships</a>
          <a href="#">Internship</a>

        </div>

        {/* Programs */}

        <div className="footer-links">

          <h3>Programs</h3>

          <a href="#">Data Science & AI</a>
          <a href="#">Full Stack Engineering</a>
          <a href="#">Cyber Security</a>
          <a href="#">Cloud & DevOps</a>
          <a href="#">Language Programs</a>

        </div>

        {/* Contact */}

        <div className="footer-links">

          <h3>Contact</h3>

          <div className="contact-item">

            

            <span>
              Global Learning Hub,
              Tech Park,
              India
            </span>

          </div>

          <div className="contact-item">

            {/* <Mail size={20} /> */}

            <span>
              contact@beestechnologies.edu
            </span>

          </div>

          <div className="contact-item">

            {/* <Phone size={20} /> */}

            <span>
              +91 98765 43210
            </span>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <div className="container bottom-container">

          <p>
            © 2026 BEES Technologies Institute.
            All rights reserved.
          </p>

          <div className="bottom-links">

            <a href="#">
              Privacy Policy
            </a>

            <a href="#">
              Terms of Service
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;