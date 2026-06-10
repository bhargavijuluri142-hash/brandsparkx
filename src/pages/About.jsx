import { useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Monitor, TrendingUp, Users, BarChart3, Handshake } from "lucide-react";
import "./About.css";

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

const aboutPoints = [
  {
    icon: Bot,
    title: "AI Solutions",
    desc: "Smart AI agents and automation for businesses.",
  },
  {
    icon: Monitor,
    title: "Web & App Development",
    desc: "Modern websites and mobile applications.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "SEO, social media, and online growth strategies.",
  },
  {
    icon: Users,
    title: "Lead Generation",
    desc: "Helping businesses attract quality customers.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    desc: "Data-driven insights with Power BI solutions.",
  },
  {
    icon: Handshake,
    title: "Client-Focused Approach",
    desc: "Customized solutions designed for business growth.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = "brandsparkx — About";
  }, []);

  return (
    <section className="section about-page">
      <div className="container">
        <FadeIn>
          <div className="section-head">
            <h1 className="section-title">About BrandSparkX</h1>
            <p className="section-sub muted">
              Business-facing AI, development, and marketing solutions designed to help companies grow with smart technology.
            </p>
          </div>
        </FadeIn>
        <div className="about-grid">
          {aboutPoints.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <div className="about-card glass card-hover">
                <div className="about-icon">
                  <item.icon size={18} />
                </div>
                <h3 className="about-title">{item.title}</h3>
                <p className="about-desc muted">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
