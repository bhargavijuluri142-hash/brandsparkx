import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
  Bot,
  Workflow,
  Target,
  Monitor,
  TrendingUp,
  Users,
  Handshake,
} from "lucide-react";
import "./Home.css";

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

const features = [
  { icon: Bot, title: "AI Diagnosis", desc: "Deep AI analysis of your business challenges, goals, and operations." },
  { icon: Zap, title: "Instant Insights", desc: "Get actionable recommendations and a priority action plan in seconds." },
  { icon: Workflow, title: "Automation Roadmap", desc: "Identify processes to automate and the right tools for your business." },
  { icon: Shield, title: "Technology Matching", desc: "Personalized tech stack suggestions based on your budget and timeline." },
  { icon: BarChart3, title: "Benefits Forecast", desc: "Estimated ROI, time savings, and growth projections." },
  { icon: Target, title: "Goal Tracking", desc: "Track your digital transformation journey with analytics and history." },
];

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

const steps = [
  { num: "01", title: "Fill the Form", desc: "Share your business details, challenges, and goals." },
  { num: "02", title: "AI Analyzes", desc: "Our AI engine diagnoses your business in real-time." },
  { num: "03", title: "Get Your Plan", desc: "Receive a custom roadmap with solutions and tech recommendations." },
];

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    document.title = "brandsparkx — AI Business Diagnosis";
  }, []);

  useEffect(() => {
    if (location.hash === "#about") {
      const section = document.getElementById("about");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <FadeIn>
            <div className="hero-chip">
              <Sparkles size={14} />
              AI-Powered Business Intelligence
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="hero-title">
              AI-Powered <span className="text-gradient">Business Diagnosis</span> for Digital Transformation
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="hero-desc muted">
              Uncover hidden opportunities, automate operations, and build a tech roadmap tailored
              to your business — powered by artificial intelligence.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="hero-actions">
              <Link to="/generate" className="btn btn-brand">
                Generate AI Diagnosis <ArrowRight size={16} />
              </Link>
              <Link to="/analytics" className="btn btn-outline">
                View Analytics
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container">
          <FadeIn>
            <div className="section-head">
              <h2 className="section-title">About BrandSparkX</h2>
              <p className="section-sub muted">
                Business-facing AI, development, and marketing services that help companies grow faster with modern technology.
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

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-head">
              <h2 className="section-title">Powerful Features</h2>
              <p className="section-sub muted">Everything you need to diagnose, plan, and transform your business.</p>
            </div>
          </FadeIn>
          <div className="feature-grid">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.06}>
                <div className="feature-card glass card-hover">
                  <div className="feature-icon">
                    <f.icon size={20} />
                  </div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc muted">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-head">
              <h2 className="section-title">How It Works</h2>
              <p className="section-sub muted">Three simple steps to your business transformation.</p>
            </div>
          </FadeIn>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.1}>
                <div className="step-card glass">
                  <span className="step-num">{s.num}</span>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc muted">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <FadeIn>
          <div className="cta bg-gradient-brand">
            <h2 className="cta-title">Ready to Transform Your Business?</h2>
            <p className="cta-desc">Get your free AI-powered business diagnosis in under 5 minutes.</p>
            <Link to="/generate" className="btn cta-btn">
              Generate AI Diagnosis <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
