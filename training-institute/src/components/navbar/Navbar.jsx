import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

import logo from "../../assets/logos/logo.png";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Courses", href: "/courses" },
  { title: "Scholarship", href: "/scholarship" },
  // { title: "Blog", href: "#" },
  { title: "Contact", href: "/contact" },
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
        <a href="/" className="logo">
          <img src={logo} alt="Bees Technologies" />
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.title} href={link.href}>
              {link.title}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="desktop-actions">

          <a href="/scholarship" className="apply-btn">
            Apply Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle Menu"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenu ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.title}
            href={link.href}
            onClick={() => setMobileMenu(false)}
          >
            {link.title}
          </a>
        ))}

        <a href="/scholarship" className="apply-btn-mobile">
          Apply Now
        </a>
      </div>
    </header>
  );
}

export default Navbar;