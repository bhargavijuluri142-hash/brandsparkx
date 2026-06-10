import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  useEffect(() => { document.title = "Page Not Found — brandsparkx"; }, []);
  return (
    <div className="notfound">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="notfound-inner"
      >
        <h1 className="notfound-code text-gradient">404</h1>
        <h2 className="notfound-title">Page not found</h2>
        <p className="notfound-desc muted">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="btn btn-brand notfound-btn">
          <ArrowLeft size={16} /> Go Home
        </Link>
      </motion.div>
    </div>
  );
}
