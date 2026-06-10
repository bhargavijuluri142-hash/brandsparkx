import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2, Send, RotateCcw, AlertCircle, ChevronDown, ChevronUp,
  Search, AlertTriangle, Lightbulb, ListChecks, Cpu, TrendingUp, Award,
  Copy, Download, FileText, Share2, Star,
} from "lucide-react";
import { toast } from "@/components/Toast.jsx";
import { api } from "@/services/api.js";
import { useLocalHistory } from "@/hooks/useLocalHistory.js";
import {
  BUSINESS_TYPES, GOALS, CUSTOMER_METHODS, EXISTING_TOOLS,
  PROCESSES, BUDGETS, TIMELINES, TEAM_SIZES,
} from "@/utils/constants.js";
import "./Generate.css";

const DEFAULT_FORM = {
  businessType: "",
  businessDescription: "",
  challenges: "",
  goals: [],
  customerManagement: "",
  existingTools: [],
  processesToAutomate: [],
  marketingProblems: "",
  budget: "",
  timeline: "",
  techPreferences: "",
  teamSize: "",
  expectedOutcome: "",
  name: "",
  email: "",
  phone: "",
};

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ title, children, openDefault = true }) {
  const [open, setOpen] = useState(openDefault);
  return (
    <div className="gen-section glass">
      <button type="button" onClick={() => setOpen((v) => !v)} className="gen-section-head">
        <h3 className="gen-section-title">{title}</h3>
        {open ? <ChevronUp size={16} className="muted" /> : <ChevronDown size={16} className="muted" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: "hidden" }}
          >
            <div className="gen-section-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, children, required }) {
  return (
    <div className="gen-field">
      <label className="gen-label">
        {label} {required && <span className="gen-required">*</span>}
      </label>
      {children}
      {error && <p className="gen-error">{error}</p>}
    </div>
  );
}

function SelectField({ value, onChange, options, placeholder }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="select">
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function TextArea({ value, onChange, placeholder, maxLength }) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={4}
        className="textarea"
      />
      {maxLength && (
        <p className="gen-char-count muted">{value.length} / {maxLength}</p>
      )}
    </div>
  );
}

function ChipGroup({ options, selected, onToggle }) {
  return (
    <div className="gen-chips">
      {options.map((opt) => {
        const isSelected = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`gen-chip ${isSelected ? "gen-chip-active" : ""}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="gen-loading">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}>
        <Loader2 size={40} className="gen-loading-icon" />
      </motion.div>
      <p className="gen-loading-text">Analyzing your business...</p>
      <p className="muted gen-loading-sub">This may take a moment</p>
    </div>
  );
}

function ErrorState({ onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="gen-error-state glass"
    >
      <div className="gen-error-icon"><AlertCircle size={28} /></div>
      <h3 className="gen-error-title">Backend / API Not Connected</h3>
      <p className="muted gen-error-desc">
        We couldn&apos;t reach the AI diagnosis server. Please make sure the backend is running or try again later.
      </p>
      <button onClick={onRetry} className="btn btn-brand gen-error-btn">
        <RotateCcw size={16} /> Retry
      </button>
    </motion.div>
  );
}

function ResultCard({ title, icon: Icon, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="result-card glass"
    >
      <div className="result-card-head">
        <div className="result-card-icon"><Icon size={16} /></div>
        <h3 className="result-card-title">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function DiagnosisOutput({ data, onRegenerate, onRate, rating }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Copied to clipboard");
  };

  const handleDownload = () => {
    const text = JSON.stringify(data, null, 2);
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "diagnosis.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded diagnosis.txt");
  };

  const handleDownloadPDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 48;
      const maxWidth = pageWidth - margin * 2;
      let y = margin;

      const ensureSpace = (lh) => {
        if (y + lh > pageHeight - margin) { doc.addPage(); y = margin; }
      };
      const writeText = (text, { size = 11, bold = false, color = [40, 40, 40], gap = 6 } = {}) => {
        doc.setFont("helvetica", bold ? "bold" : "normal");
        doc.setFontSize(size);
        doc.setTextColor(...color);
        const lines = doc.splitTextToSize(String(text ?? ""), maxWidth);
        const lh = size * 1.35;
        lines.forEach((ln) => { ensureSpace(lh); doc.text(ln, margin, y); y += lh; });
        y += gap;
      };
      const sectionHeading = (title) => {
        ensureSpace(28); y += 6;
        doc.setDrawColor(99, 102, 241); doc.setLineWidth(2);
        doc.line(margin, y - 12, margin + 28, y - 12);
        writeText(title, { size: 14, bold: true, color: [30, 30, 60], gap: 8 });
      };
      const writeList = (items, ordered = false) => {
        (items || []).forEach((item, i) => {
          const prefix = ordered ? `${i + 1}. ` : "•  ";
          writeText(prefix + item, { size: 11, gap: 4 });
        });
        y += 4;
      };

      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, pageWidth, 70, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold"); doc.setFontSize(20);
      doc.text("AI Business Diagnosis Report", margin, 44);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      doc.text(new Date().toLocaleString(), margin, 60);
      y = 100;

      if (data.businessDiagnosis) { sectionHeading("Business Diagnosis"); writeText(data.businessDiagnosis); }
      if (data.majorProblems?.length) { sectionHeading("Major Problems"); writeList(data.majorProblems); }
      if (data.recommendedSolutions?.length) { sectionHeading("Recommended Solutions"); writeList(data.recommendedSolutions); }
      if (data.priorityActionPlan?.length) { sectionHeading("Priority Action Plan"); writeList(data.priorityActionPlan, true); }
      if (data.suggestedTechnologies?.length) { sectionHeading("Suggested Technologies"); writeText(data.suggestedTechnologies.join(", ")); }
      if (data.estimatedBenefits?.length) { sectionHeading("Estimated Benefits"); writeList(data.estimatedBenefits); }
      if (data.finalRecommendation) { sectionHeading("Final Recommendation"); writeText(data.finalRecommendation); }

      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFont("helvetica", "normal"); doc.setFontSize(9);
        doc.setTextColor(140, 140, 140);
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 24, { align: "right" });
        doc.text("brandsparkx — AI Client Business Diagnosis", margin, pageHeight - 24);
      }

      doc.save(`brandsparkx-diagnosis-${Date.now()}.pdf`);
      toast.success("PDF downloaded");
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate PDF");
    }
  };

  return (
    <div className="diagnosis">
      <div className="diagnosis-head">
        <h2 className="diagnosis-title">Your AI Diagnosis</h2>
        <div className="diagnosis-actions">
          <button onClick={handleCopy} className="diagnosis-btn">
            <Copy size={14} /> Copy
          </button>
          <button onClick={handleDownload} className="diagnosis-btn">
            <Download size={14} /> TXT
          </button>
          <button onClick={handleDownloadPDF} className="diagnosis-btn diagnosis-btn-primary">
            <FileText size={14} /> Export PDF
          </button>
          <button onClick={() => toast.info("Share feature coming soon")} className="diagnosis-btn">
            <Share2 size={14} /> Share
          </button>
          <button onClick={onRegenerate} className="diagnosis-btn">
            <RotateCcw size={14} /> Regenerate
          </button>
        </div>
      </div>

      {data.businessDiagnosis && (
        <ResultCard title="Business Diagnosis" icon={Search}>
          <p className="result-text">{data.businessDiagnosis}</p>
        </ResultCard>
      )}

      {data.majorProblems?.length > 0 && (
        <ResultCard title="Major Problems" icon={AlertTriangle}>
          <ul className="result-list">
            {data.majorProblems.map((p, i) => (
              <li key={i} className="result-li">
                <AlertTriangle size={14} className="result-icon-destructive" /> {p}
              </li>
            ))}
          </ul>
        </ResultCard>
      )}

      {data.recommendedSolutions?.length > 0 && (
        <ResultCard title="Recommended Solutions" icon={Lightbulb}>
          <ul className="result-list">
            {data.recommendedSolutions.map((s, i) => (
              <li key={i} className="result-li">
                <Lightbulb size={14} className="result-icon-primary" /> {s}
              </li>
            ))}
          </ul>
        </ResultCard>
      )}

      {data.priorityActionPlan?.length > 0 && (
        <ResultCard title="Priority Action Plan" icon={ListChecks}>
          <ol className="result-ol">
            {data.priorityActionPlan.map((a, i) => <li key={i}>{a}</li>)}
          </ol>
        </ResultCard>
      )}

      {data.suggestedTechnologies?.length > 0 && (
        <ResultCard title="Suggested Technologies" icon={Cpu}>
          <div className="result-tags">
            {data.suggestedTechnologies.map((t, i) => (
              <span key={i} className="result-tag">{t}</span>
            ))}
          </div>
        </ResultCard>
      )}

      {data.estimatedBenefits?.length > 0 && (
        <ResultCard title="Estimated Benefits" icon={TrendingUp}>
          <ul className="result-list">
            {data.estimatedBenefits.map((b, i) => (
              <li key={i} className="result-li">
                <TrendingUp size={14} className="result-icon-primary" /> {b}
              </li>
            ))}
          </ul>
        </ResultCard>
      )}

      {data.finalRecommendation && (
        <ResultCard title="Final Recommendation" icon={Award}>
          <p className="result-text">{data.finalRecommendation}</p>
        </ResultCard>
      )}

      <div className="diagnosis-rating glass">
        <p className="diagnosis-rating-label">Rate this diagnosis</p>
        <div className="diagnosis-stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onRate(n)}
              className={`diagnosis-star ${rating && n <= rating ? "active" : ""}`}
              aria-label={`Rate ${n} stars`}
            >
              <Star size={22} fill={rating && n <= rating ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Generate() {
  useEffect(() => { document.title = "Generate Diagnosis — brandsparkx"; }, []);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | result | error
  const [result, setResult] = useState(null);
  const [rating, setRating] = useState(0);
  const { add } = useLocalHistory();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (k, v) =>
    setForm((f) => ({
      ...f,
      [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v],
    }));

  const validate = () => {
    const n = {};
    if (!form.businessType) n.businessType = "Business type is required";
    if (!form.businessDescription.trim()) n.businessDescription = "Description is required";
    if (!form.goals.length) n.goals = "Select at least one goal";
    if (!form.budget) n.budget = "Budget is required";
    if (!form.timeline) n.timeline = "Timeline is required";
    if (!form.name.trim()) n.name = "Name is required";
    if (!form.email.trim()) n.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) n.email = "Invalid email";
    setErrors(n);
    return Object.keys(n).length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validate()) {
      toast.error("Please fix the form errors");
      return;
    }
    setStatus("loading");
    setResult(null);
    setRating(0);
    try {
      const res = await api.post("/diagnose", form);
      const data = res.data?.result || res.data;
      setResult(data);
      setStatus("result");
      add({ formData: form, result: data, rating: 0 });
      toast.success("Diagnosis ready");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setErrors({});
    setStatus("idle");
    setResult(null);
    setRating(0);
  };

  return (
    <div className="generate-page">
      <div className="generate-inner">
        <FadeIn>
          <h1 className="generate-title">Generate AI Business Diagnosis</h1>
          <p className="muted generate-sub">
            Fill out the details below and get personalized AI-powered insights.
          </p>
        </FadeIn>

        {status === "loading" && <LoadingState />}
        {status === "error" && <ErrorState onRetry={handleSubmit} />}

        {status === "result" && result && (
          <DiagnosisOutput
            data={result}
            onRegenerate={handleSubmit}
            rating={rating}
            onRate={(n) => { setRating(n); toast.success(`Rated ${n} star${n > 1 ? "s" : ""}`); }}
          />
        )}

        {(status === "idle" || status === "error") && (
          <form onSubmit={handleSubmit} className="generate-form">
            <Section title="Business Basics">
              <Field label="Business Type" required error={errors.businessType}>
                <SelectField
                  value={form.businessType}
                  onChange={(v) => set("businessType", v)}
                  options={BUSINESS_TYPES}
                  placeholder="Select your business type"
                />
              </Field>
              <Field label="Business Description" required error={errors.businessDescription}>
                <TextArea
                  value={form.businessDescription}
                  onChange={(v) => set("businessDescription", v)}
                  placeholder="What does your business do?"
                  maxLength={500}
                />
              </Field>
              <Field label="Current Challenges">
                <TextArea
                  value={form.challenges}
                  onChange={(v) => set("challenges", v)}
                  placeholder="What problems are you facing?"
                  maxLength={500}
                />
              </Field>
            </Section>

            <Section title="Goals & Operations">
              <Field label="Primary Goals" required error={errors.goals}>
                <ChipGroup options={GOALS} selected={form.goals} onToggle={(v) => toggle("goals", v)} />
              </Field>
              <Field label="How do you manage customers?">
                <SelectField
                  value={form.customerManagement}
                  onChange={(v) => set("customerManagement", v)}
                  options={CUSTOMER_METHODS}
                  placeholder="Choose method"
                />
              </Field>
              <Field label="Existing Tools">
                <ChipGroup
                  options={EXISTING_TOOLS}
                  selected={form.existingTools}
                  onToggle={(v) => toggle("existingTools", v)}
                />
              </Field>
              <Field label="Processes to Automate">
                <ChipGroup
                  options={PROCESSES}
                  selected={form.processesToAutomate}
                  onToggle={(v) => toggle("processesToAutomate", v)}
                />
              </Field>
              <Field label="Marketing Problems">
                <TextArea
                  value={form.marketingProblems}
                  onChange={(v) => set("marketingProblems", v)}
                  placeholder="Any marketing-related issues?"
                  maxLength={400}
                />
              </Field>
            </Section>

            <Section title="Budget & Timeline">
              <Field label="Budget" required error={errors.budget}>
                <SelectField
                  value={form.budget}
                  onChange={(v) => set("budget", v)}
                  options={BUDGETS}
                  placeholder="Select budget range"
                />
              </Field>
              <Field label="Timeline" required error={errors.timeline}>
                <SelectField
                  value={form.timeline}
                  onChange={(v) => set("timeline", v)}
                  options={TIMELINES}
                  placeholder="Expected timeline"
                />
              </Field>
              <Field label="Team Size">
                <SelectField
                  value={form.teamSize}
                  onChange={(v) => set("teamSize", v)}
                  options={TEAM_SIZES}
                  placeholder="How big is your team?"
                />
              </Field>
              <Field label="Tech Preferences">
                <TextArea
                  value={form.techPreferences}
                  onChange={(v) => set("techPreferences", v)}
                  placeholder="Any preferred tools / platforms?"
                  maxLength={300}
                />
              </Field>
              <Field label="Expected Outcome">
                <TextArea
                  value={form.expectedOutcome}
                  onChange={(v) => set("expectedOutcome", v)}
                  placeholder="What does success look like?"
                  maxLength={400}
                />
              </Field>
            </Section>

            <Section title="Contact Details">
              <Field label="Full Name" required error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Phone">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className="input"
                />
              </Field>
            </Section>

            <div className="generate-submit">
              <button type="button" onClick={handleReset} className="btn btn-outline">
                <RotateCcw size={16} /> Reset
              </button>
              <button type="submit" className="btn btn-brand">
                <Send size={16} /> Generate Diagnosis
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
