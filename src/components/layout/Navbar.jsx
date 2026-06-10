import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext.jsx";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/generate", label: "Generate" },
  { to: "/history", label: "History" },
  { to: "/analytics", label: "Analytics" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="nav-header">
      <div className="nav-bar glass">
        <Link to="/" className="nav-brand">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            className="nav-logo bg-gradient-brand"
          >
            <Sparkles size={20} />
          </motion.div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">brandsparkx</span>
            <span className="nav-brand-tag">AI Diagnosis</span>
          </div>
        </Link>

        <nav className="nav-links">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{l.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button onClick={toggle} aria-label="Toggle theme" className="nav-icon-btn">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link to="/generate" className="btn btn-brand nav-cta">
            Get Started
          </Link>
          <button
            className="nav-icon-btn nav-menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="nav-mobile glass"
        >
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`nav-mobile-link ${pathname === l.to ? "nav-mobile-link-active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
