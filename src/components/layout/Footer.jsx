import { Sparkles } from "lucide-react";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <div className="footer-logo bg-gradient-brand">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="footer-brand-name">brandsparkx</p>
                <p className="footer-brand-tag muted">AI-powered business diagnosis</p>
              </div>
            </div>
            <p className="footer-desc muted">
              Helping businesses uncover challenges, opportunities and the right tech roadmap to
              accelerate digital transformation.
            </p>
          </div>
          <div>
            <p className="footer-heading">Product</p>
            <ul className="footer-list muted">
              <li>Diagnosis</li>
              <li>Analytics</li>
              <li>History</li>
            </ul>
          </div>
          <div>
            <p className="footer-heading">Company</p>
            <ul className="footer-list muted">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
        <p className="footer-copy muted">
          &copy; {new Date().getFullYear()} brandsparkx. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
