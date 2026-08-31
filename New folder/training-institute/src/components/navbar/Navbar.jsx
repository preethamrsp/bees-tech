import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../../assets/logos/logo.png";

const navLinks = [
  { title: "HOME", path: "/" },
  { title: "ABOUT", path: "/about" },
  { title: "COURSES", path: "/courses" },
  { title: "SCHOLARSHIP", path: "/scholarship" },
  { title: "GALLERY", path: "/gallery" },
  { title: "CONTACT", path: "/contact" },
];

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${sticky ? "sticky" : ""}`}>
      <div className="container navbar-container">

        {/* Logo */}
        <NavLink to="/" className="logo">
          <img src={logo} alt="Bees Technologies" />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.title}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="desktop-actions">
          <NavLink to="/scholarship" className="apply-btn">
            Apply Now
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenu ? "active" : ""}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.title}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              isActive ? "mobile-nav-link active" : "mobile-nav-link"
            }
            onClick={() => setMobileMenu(false)}
          >
            {link.title}
          </NavLink>
        ))}

        <NavLink
          to="/scholarship"
          className="apply-btn-mobile"
          onClick={() => setMobileMenu(false)}
        >
          Apply Now
        </NavLink>
      </div>
    </header>
  );
}

export default Navbar;