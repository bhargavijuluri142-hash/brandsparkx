import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, Trash2, ChevronDown, ChevronUp, Filter } from "lucide-react";
import { toast } from "@/components/Toast.jsx";
import "./History.css";

function useLocalHistoryState() {
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem("brandsparkx_history");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const remove = (id) => {
    setHistory((prev) => {
      const next = prev.filter((h) => h.id !== id);
      localStorage.setItem("brandsparkx_history", JSON.stringify(next));
      return next;
    });
  };

  return { history, remove };
}

export default function History() {
  useEffect(() => { document.title = "History — brandsparkx"; }, []);
  const { history, remove } = useLocalHistoryState();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    return history
      .filter((h) => {
        if (!query) return true;
        const q = query.toLowerCase();
        return (
          h.formData?.businessType?.toLowerCase().includes(q) ||
          h.formData?.name?.toLowerCase().includes(q) ||
          h.result?.businessDiagnosis?.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sort === "newest") return b.createdAt - a.createdAt;
        if (sort === "oldest") return a.createdAt - b.createdAt;
        if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
        return 0;
      });
  }, [history, query, sort]);

  const formatDate = (ts) =>
    new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(ts));

  return (
    <div className="history-page">
      <div className="history-inner">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="history-title">Diagnosis History</h1>
          <p className="muted history-sub">Review and manage your past AI business diagnoses.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="history-controls"
        >
          <div className="history-search">
            <Search size={16} className="muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by business type, name, or diagnosis..."
              className="history-search-input"
            />
          </div>
          <div className="history-sort">
            <Filter size={16} className="muted" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="select">
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </motion.div>

        <div className="history-list">
          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="history-empty glass">
              <Clock size={40} className="muted" />
              <p className="muted history-empty-text">
                {query ? "No results match your search." : "No diagnoses yet. Generate your first diagnosis to see it here."}
              </p>
            </motion.div>
          )}

          {filtered.map((item, index) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="history-item glass"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="history-item-head"
                >
                  <div className="history-item-left">
                    <div className="history-avatar">
                      {item.formData?.name?.[0] || "?"}
                    </div>
                    <div>
                      <p className="history-item-title">{item.formData?.businessType || "Business Diagnosis"}</p>
                      <p className="history-item-meta muted">
                        {item.formData?.name} • {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="history-item-right">
                    {item.rating && <span className="history-stars">{"★".repeat(item.rating)}</span>}
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="history-collapse"
                    >
                      <div className="history-body">
                        <div className="history-body-grid">
                          <div>
                            <p className="history-label muted">Business</p>
                            <p className="history-body-text">
                              {item.formData?.businessDescription?.slice(0, 200)}...
                            </p>
                          </div>
                          <div>
                            <p className="history-label muted">Goals</p>
                            <div className="history-tags">
                              {item.formData?.goals?.map((g) => (
                                <span key={g} className="history-tag">{g}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        {item.result && (
                          <div className="history-diagnosis">
                            <p className="history-label muted">Diagnosis</p>
                            <p className="history-body-text">{item.result.businessDiagnosis}</p>
                          </div>
                        )}
                        <div className="history-actions">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              remove(item.id);
                              toast.success("Removed from history");
                            }}
                            className="history-delete"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
