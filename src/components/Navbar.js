
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ activeSection, scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <a
        href="#home"
        className="logo"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation("home");
        }}
      >
        Aryan<span>.</span>ENGINEER
      </a>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={
              activeSection === item.id ? "nav-link active" : "nav-link"
            }
            onClick={() => handleNavigation(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <a href="mailto:yourmail@example.com" className="nav-cta">
        LET'S TALK <span>↗</span>
      </a>
    </header>
  );
}
