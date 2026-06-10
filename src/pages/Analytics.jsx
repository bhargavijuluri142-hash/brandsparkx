import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend,
} from "recharts";
import { TrendingUp, Users, FileText, Star, Activity } from "lucide-react";
import "./Analytics.css";

const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981", "#f43f5e"];

function useHistory() {
  return useMemo(() => {
    try {
      const raw = localStorage.getItem("brandsparkx_history");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);
}

function StatCard({ title, value, icon: Icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="stat-card glass card-hover"
    >
      <div className="stat-card-row">
        <div>
          <p className="stat-label muted">{title}</p>
          <p className="stat-value">{value}</p>
        </div>
        <div className="stat-icon">
          <Icon size={20} />
        </div>
      </div>
    </motion.div>
  );
}

function EmptyChart({ label }) {
  return (
    <div className="empty-chart glass">
      <Activity size={32} className="muted" />
      <p className="muted empty-chart-text">{label}</p>
    </div>
  );
}

export default function Analytics() {
  useEffect(() => { document.title = "Analytics — brandsparkx"; }, []);
  const history = useHistory();

  const total = history.length;
  const avgRating = total
    ? (history.reduce((sum, h) => sum + (h.rating || 0), 0) / total).toFixed(1)
    : "0.0";

  const businessTypeCounts = useMemo(() => {
    const map = {};
    history.forEach((h) => {
      const type = h.formData?.businessType || "Unknown";
      map[type] = (map[type] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [history]);

  const budgetCounts = useMemo(() => {
    const map = {};
    history.forEach((h) => {
      const b = h.formData?.budget || "Unknown";
      map[b] = (map[b] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [history]);

  const timelineData = useMemo(() => {
    const days = {};
    const now = Date.now();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now - i * 86400000);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      days[key] = 0;
    }
    history.forEach((h) => {
      const key = new Date(h.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      if (days[key] !== undefined) days[key] += 1;
    });
    return Object.entries(days).map(([name, value]) => ({ name, value }));
  }, [history]);

  const goalCounts = useMemo(() => {
    const map = {};
    history.forEach((h) => {
      (h.formData?.goals || []).forEach((g) => { map[g] = (map[g] || 0) + 1; });
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [history]);

  const tooltipStyle = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "0.75rem",
    fontSize: "0.75rem",
  };

  return (
    <div className="analytics-page">
      <div className="analytics-inner">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="analytics-title">Analytics Dashboard</h1>
          <p className="muted analytics-sub">Insights from your AI business diagnoses.</p>
        </motion.div>

        <div className="stat-grid">
          <StatCard title="Total Diagnoses" value={total} icon={FileText} delay={0.05} />
          <StatCard title="Avg Rating" value={avgRating} icon={Star} delay={0.1} />
          <StatCard
            title="Unique Users"
            value={new Set(history.map((h) => h.formData?.email)).size}
            icon={Users}
            delay={0.15}
          />
          <StatCard
            title="This Week"
            value={timelineData.reduce((s, d) => s + d.value, 0)}
            icon={TrendingUp}
            delay={0.2}
          />
        </div>

        <div className="chart-grid">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <h3 className="chart-title">Diagnoses Over Time</h3>
            {timelineData.length > 0 && timelineData.some((d) => d.value > 0) ? (
              <div className="chart-box glass">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="value" stroke="var(--brand)" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChart label="Generate diagnoses to see activity over time" />
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="chart-title">Business Types</h3>
            {businessTypeCounts.length > 0 ? (
              <div className="chart-box glass">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={businessTypeCounts} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                      {businessTypeCounts.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChart label="Generate diagnoses to see business type distribution" />
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <h3 className="chart-title">Top Goals</h3>
            {goalCounts.length > 0 ? (
              <div className="chart-box glass">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={goalCounts}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="value" fill="var(--brand)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChart label="Generate diagnoses to see goal trends" />
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h3 className="chart-title">Budget Distribution</h3>
            {budgetCounts.length > 0 ? (
              <div className="chart-box glass">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={budgetCounts} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                    <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 10 }} stroke="var(--muted-foreground)" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="value" fill="var(--brand-2)" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyChart label="Generate diagnoses to see budget distribution" />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
