import { useState, useEffect, useRef } from "react";

const statusStyles = {
  "In Negotiation": { color: "#b45309", dot: "#f59e0b" },
  "Rejected":       { color: "#dc2626", dot: "#ef4444" },
  "Under Review":   { color: "#2563eb", dot: "#3b82f6" },
  "Accepted":       { color: "#16a34a", dot: "#22c55e" },
  "Prospective":    { color: "#6b7280", dot: "#9ca3af" },
};

const categoryStyles = {
  "B2B":        { background: "#eff6ff", color: "#1d4ed8" },
  "Finance":    { background: "#fef9c3", color: "#854d0e" },
  "Sass":       { background: "#fdf2f8", color: "#9d174d" },
  "Automation": { background: "#fff7ed", color: "#c2410c" },
  "Tech":       { background: "#f0fdf4", color: "#15803d" },
  "Saas":       { background: "#f0fdf4", color: "#15803d" },
  "Auto":       { background: "#fdf4ff", color: "#7e22ce" },
  "Copy code":  { background: "#f1f5f9", color: "#475569" },
};

const ALL_STATUSES = ["In Negotiation", "Rejected", "Under Review", "Accepted", "Prospective"];
const ALL_CATEGORIES = ["B2B", "Finance", "Sass", "Automation", "Tech", "Saas", "Auto"];
const AVATAR_PALETTE = [
  { bg: "#e8d5f5", text: "#7c3aed" }, { bg: "#fce7f3", text: "#be185d" },
  { bg: "#fef3c7", text: "#92400e" }, { bg: "#e0f2fe", text: "#0369a1" },
  { bg: "#f0fdf4", text: "#166534" }, { bg: "#f1f5f9", text: "#334155" },
];

const StarIcon = ({ filled, onClick }) => (
  <svg onClick={onClick} width="16" height="16" viewBox="0 0 24 24"
    fill={filled ? "#facc15" : "none"} stroke={filled ? "#facc15" : "#cbd5e1"}
    strokeWidth="2" style={{ cursor: "pointer", flexShrink: 0 }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const Overlay = ({ onClick }) => (
  <div onClick={onClick} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 100 }} />
);

/* ── FILTER PANEL ── */
const FilterPanel = ({ filters, onChange, onClose, onReset }) => {
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => document.removeEventListener("mousedown", h);
  }, [onClose]);

  const toggleStatus = (s) => onChange({ ...filters, statuses: filters.statuses.includes(s) ? filters.statuses.filter((x) => x !== s) : [...filters.statuses, s] });
  const toggleCat = (c) => onChange({ ...filters, categories: filters.categories.includes(c) ? filters.categories.filter((x) => x !== c) : [...filters.categories, c] });
  const activeCount = filters.statuses.length + filters.categories.length + (filters.starred ? 1 : 0);

  return (
    <div ref={ref} style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, background: "#fff", border: "0.5px solid #e5e7eb", borderRadius: "12px", padding: "18px", width: "300px", zIndex: 50, boxSizing: "border-box", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <span style={{ fontSize: "13px", fontWeight: 500 }}>
          Filters {activeCount > 0 && <span style={{ background: "#4f46e5", color: "#fff", borderRadius: "10px", fontSize: "11px", padding: "1px 7px", marginLeft: "4px" }}>{activeCount}</span>}
        </span>
        <button onClick={onReset} style={{ fontSize: "12px", color: "#4f46e5", background: "none", border: "none", cursor: "pointer" }}>Reset all</button>
      </div>

      <p style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
        {ALL_STATUSES.map((s) => {
          const active = filters.statuses.includes(s);
          const st = statusStyles[s];
          return (
            <button key={s} onClick={() => toggleStatus(s)} style={{ padding: "4px 10px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", border: active ? `1.5px solid ${st.dot}` : "1.5px solid #e5e7eb", background: "#fff", color: active ? st.color : "#6b7280", fontWeight: active ? 500 : 400, display: "flex", alignItems: "center", gap: "5px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: active ? st.dot : "#d1d5db" }} />
              {s}
            </button>
          );
        })}
      </div>

      <p style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Category</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
        {ALL_CATEGORIES.map((cat) => {
          const active = filters.categories.includes(cat);
          const cs = categoryStyles[cat];
          return (
            <button key={cat} onClick={() => toggleCat(cat)} style={{ padding: "4px 10px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", fontWeight: 500, border: active ? `1.5px solid ${cs.color}` : "1.5px solid #e5e7eb", background: active ? cs.background : "#fff", color: active ? cs.color : "#6b7280" }}>
              {cat}
            </button>
          );
        })}
      </div>

      <p style={{ fontSize: "11px", fontWeight: 600, color: "#9ca3af", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Other</p>
      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "13px", color: "#374151" }}>
        <input type="checkbox" checked={filters.starred} onChange={(e) => onChange({ ...filters, starred: e.target.checked })} style={{ accentColor: "#4f46e5", width: "14px", height: "14px" }} />
        Starred only
      </label>
    </div>
  );
};

/* ── MAIN COMPONENT ── */
const AllCompaniesTable = () => {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({ statuses: [], categories: [], starred: false });

  useEffect(() => {
    fetch("/data/all_companies_table.json")
      .then((r) => r.json())
      .then((data) => { setRows(data); setSelected(new Set(data.filter((r) => r.checked).map((r) => r.id))); })
      .catch((err) => console.error("Failed to load companies:", err));
  }, []);

  const toggleStar = (id) => setRows((p) => p.map((r) => r.id === id ? { ...r, starred: !r.starred } : r));
  const toggleRow = (id) => setSelected((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => { if (selectAll) { setSelected(new Set()); setSelectAll(false); } else { setSelected(new Set(filtered.map((r) => r.id))); setSelectAll(true); } };
  const resetFilters = () => setFilters({ statuses: [], categories: [], starred: false });

  const activeFilterCount = filters.statuses.length + filters.categories.length + (filters.starred ? 1 : 0);

  const filtered = rows.filter((r) => {
    if (filters.statuses.length && !filters.statuses.includes(r.status)) return false;
    if (filters.categories.length && !filters.categories.some((c) => r.categories.includes(c))) return false;
    if (filters.starred && !r.starred) return false;
    return true;
  });

  const ColHeader = ({ label }) => (
    <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 400, fontSize: "12px", color: "var(--color-text-secondary, #888)", whiteSpace: "nowrap", borderBottom: "0.5px solid var(--color-border-tertiary, #e8e8e8)", background: "var(--color-background-primary, #fff)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.4 }}><path d="M7 15l5 5 5-5M7 9l5-5 5 5" /></svg>
      </div>
    </th>
  );

  const btn = { display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", borderRadius: "8px", fontSize: "13px", cursor: "pointer" };

  return (
    <div style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", background: "var(--color-background-primary, #fff)", minHeight: "100vh", padding: "24px 32px", color: "var(--color-text-primary, #1a1a1a)" }}>

      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>

        <button style={{ ...btn, border: "1.5px solid #4f46e5", background: "transparent", color: "#4f46e5", fontWeight: 500 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          Update
        </button>

        <div style={{ ...btn, border: "0.5px solid var(--color-border-secondary,#ccc)", background: "var(--color-background-secondary,#f5f5f5)", color: "var(--color-text-secondary,#555)", cursor: "default" }}>
          {selected.size} Selected
        </div>

        {/* Filter with dropdown */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowFilter((p) => !p)}
            style={{ ...btn, border: `0.5px solid ${showFilter ? "#4f46e5" : "var(--color-border-secondary,#ccc)"}`, background: showFilter ? "#eef2ff" : "var(--color-background-secondary,#f5f5f5)", color: showFilter ? "#4f46e5" : "var(--color-text-secondary,#555)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter
            {activeFilterCount > 0 && <span style={{ background: "#4f46e5", color: "#fff", borderRadius: "10px", fontSize: "11px", padding: "1px 6px", fontWeight: 600 }}>{activeFilterCount}</span>}
          </button>
          {showFilter && <FilterPanel filters={filters} onChange={setFilters} onClose={() => setShowFilter(false)} onReset={resetFilters} />}
        </div>

        <div style={{ ...btn, border: "0.5px solid var(--color-border-secondary,#ccc)", background: "var(--color-background-secondary,#f5f5f5)", color: "var(--color-text-secondary,#555)", cursor: "default" }}>
          {filtered.length} Results
        </div>

        <div style={{ flex: 1 }} />

        <button style={{ ...btn, border: "0.5px solid var(--color-border-secondary,#ccc)", background: "var(--color-background-secondary,#f5f5f5)", color: "var(--color-text-secondary,#555)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          View
        </button>

        <button style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", border: "0.5px solid var(--color-border-secondary,#ccc)", borderRadius: "8px", background: "var(--color-background-secondary,#f5f5f5)", cursor: "pointer" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>
        </button>
      </div>

      {/* Table */}
      <div style={{ border: "0.5px solid var(--color-border-tertiary,#e8e8e8)", borderRadius: "12px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
          <thead>
            <tr>
              <th style={{ padding: "10px 12px", width: "36px", borderBottom: "0.5px solid var(--color-border-tertiary,#e8e8e8)", background: "var(--color-background-primary,#fff)" }}>
                <input type="checkbox" checked={selectAll} onChange={toggleAll} style={{ cursor: "pointer", width: "14px", height: "14px", accentColor: "#4f46e5" }} />
              </th>
              <th style={{ padding: "10px 8px", width: "28px", borderBottom: "0.5px solid var(--color-border-tertiary,#e8e8e8)", background: "var(--color-background-primary,#fff)" }} />
              <ColHeader label="Reporter's Name" />
              <ColHeader label="Company" />
              <ColHeader label="Status" />
              <ColHeader label="Date" />
              <ColHeader label="Categories" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, idx) => {
              const st = statusStyles[row.status] || statusStyles["Prospective"];
              const isSelected = selected.has(row.id);
              return (
                <tr key={row.id}
                  style={{ borderBottom: idx < filtered.length - 1 ? "0.5px solid var(--color-border-tertiary,#e8e8e8)" : "none", background: isSelected ? "var(--color-background-secondary,#f9f9f9)" : "transparent", transition: "background 0.1s" }}
                  onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "var(--color-background-secondary,#f9f9f9)"; }}
                  onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                >
                  <td style={{ padding: "10px 12px" }}>
                    <input type="checkbox" checked={isSelected} onChange={() => toggleRow(row.id)} style={{ cursor: "pointer", width: "14px", height: "14px", accentColor: "#4f46e5" }} />
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <StarIcon filled={row.starred} onClick={() => toggleStar(row.id)} />
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: row.avatarColor, color: row.avatarText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 600, flexShrink: 0 }}>{row.avatar}</div>
                      <span style={{ whiteSpace: "nowrap" }}>{row.reporterName}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: row.companyLogoColor, color: row.companyLogoText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>{row.companyLogo}</div>
                      <span style={{ whiteSpace: "nowrap" }}>{row.company}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: st.dot, flexShrink: 0 }} />
                      <span style={{ color: st.color, whiteSpace: "nowrap" }}>{row.status}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 12px", color: "var(--color-text-secondary,#555)", whiteSpace: "nowrap" }}>{row.date}</td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {row.categories.map((cat) => {
                        const cs = categoryStyles[cat] || { background: "#f1f5f9", color: "#475569" };
                        return <span key={cat} style={{ ...cs, padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: 500, whiteSpace: "nowrap" }}>{cat}</span>;
                      })}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} style={{ padding: "40px", textAlign: "center", color: "var(--color-text-secondary,#888)" }}>
                  No results found.{activeFilterCount > 0 && <button onClick={resetFilters} style={{ color: "#4f46e5", background: "none", border: "none", cursor: "pointer", fontSize: "13px", marginLeft: "6px" }}>Clear filters</button>}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllCompaniesTable;