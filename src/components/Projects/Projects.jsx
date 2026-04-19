import { useState, useMemo, useEffect } from "react";
import {
  Search, ArrowUpDown, SlidersHorizontal, LayoutGrid, List, Plus,
  Star, MoreHorizontal, Clock, Users, CheckSquare, Calendar,
  Eye, Edit3, Share2, Copy, Trash2, FolderOpen, Check } from "lucide-react";
  import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const STATUS_CFG = {
  "Planning":    { bg: "#f8fafc", text: "#475569", dot: "#94a3b8" },
  "In Progress": { bg: "#eef2ff", text: "#4338ca", dot: "#818cf8" },
  "Review":      { bg: "#fefce8", text: "#92400e", dot: "#fbbf24" },
  "Completed":   { bg: "#f0fdf4", text: "#15803d", dot: "#4ade80" },
};

const TABS = ["all", "personal", "workspace", "collaborate", "favorite"];

function Arc({ value }) {
  const r = 24, circ = Math.PI * r, dash = (value / 100) * circ;
  const col = value >= 80 ? "#22c55e" : value >= 50 ? "#2563eb" : value >= 30 ? "#f59e0b" : "#f87171";
  return (
    <div style={{ position: "relative", width: 60, height: 36, flexShrink: 0 }}>
      <svg width={60} height={36} viewBox="0 0 60 36" style={{ overflow: "visible" }}>
        <path d="M 6,32 A 24,24 0 0,1 54,32" fill="none" stroke="#eaecf0" strokeWidth={5} strokeLinecap="round" />
        <path d="M 6,32 A 24,24 0 0,1 54,32" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`} style={{ transition: "stroke-dasharray .5s ease" }} />
      </svg>
      <span style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", fontSize: 10, fontWeight: 700, color: col }}>{value}%</span>
    </div>
  );
}

function Avatars({ members }) {
  const show = members.slice(0, 3), extra = members.length - 3;
  const blues = ["#2563eb", "#60a5fa", "#bfdbfe"];
  const textC = ["white", "#1e40af", "#1d4ed8"];
  return (
    <div className="flex items-center">
      {show.map((m, i) => (
        <div key={i} title={m.name}
          style={{ width: 24, height: 24, borderRadius: "50%", background: blues[i], border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", color: textC[i], fontSize: 9, fontWeight: 700, marginLeft: i ? -6 : 0, zIndex: show.length - i, position: "relative" }}>
          {m.avatar}
        </div>
      ))}
      {extra > 0 && (
        <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#f1f5f9", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", fontSize: 9, fontWeight: 700, marginLeft: -6 }}>
          +{extra}
        </div>
      )}
    </div>
  );
}

function CtxMenu({ onClose }) {
  const items = [
    { icon: Eye,    label: "View Details" },
    { icon: Edit3,  label: "Edit" },
    { icon: Share2, label: "Share" },
    { icon: Copy,   label: "Duplicate" },
    { icon: Trash2, label: "Delete", danger: true },
  ];
  useEffect(() => {
    const h = () => onClose();
    setTimeout(() => document.addEventListener("click", h), 0);
    return () => document.removeEventListener("click", h);
  }, []);
  return (
    <div className="absolute right-0 top-7 z-50 bg-white rounded-xl shadow-xl border border-slate-100 py-1 w-38"
      style={{ minWidth: 150, animation: "drop .15s ease forwards" }}>
      {items.map(({ icon: Icon, label, danger }) => (
        <button key={label} onClick={onClose}
          className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 transition-colors ${danger ? "text-red-500" : "text-slate-700"}`}>
          <Icon size={13} className={danger ? "text-red-400" : "text-slate-400"} />
          {label}
        </button>
      ))}
    </div>
  );
}

function Card({ project: p, grid, onFav }) {
  const [menu, setMenu] = useState(false);
  const [fav, setFav] = useState(p.isFavorite);
  const st = STATUS_CFG[p.status];
  const handleFav = (e) => { e.stopPropagation(); setFav(!fav); onFav(p.id); };

  if (!grid) {
    return (
      <div className="group bg-white border border-slate-300 rounded-xl px-4 py-3.5 flex flex-col items-center gap-3.5 cursor-pointer hover:border-blue-100 hover:shadow-md transition-all duration-200">
        <div className="flex items-center w-full justify-between">
          <div className="flex gap-3.5 items-center">
          {/* logo */}
        <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "#f0f4ff", border: "1px solid #e0e7ff" }}>
          <span className="text-lg font-bold text-blue-600">{p.name[0]}</span>
        </div>
        {/* info */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-slate-800 truncate">{p.name}</p>
          <p className="text-xs text-slate-500 truncate mt-0.5">{p.description}</p>
        </div>
        </div>
         <div className="flex flex-col justify-end items-end">
                 {/* hover actions */}
        <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={handleFav} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <Star size={13} className={fav ? "fill-amber-400 text-amber-400" : "text-slate-300"} />
          </button>
          <div className="relative">
            <button onClick={e => { e.stopPropagation(); setMenu(!menu); }} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <MoreHorizontal size={13} className="text-slate-400" />
            </button>
            {menu && <CtxMenu onClose={() => setMenu(false)} />}
          </div>
        </div>
                  <Arc value={p.progress} />

         </div>
        </div>
        <div className="flex justify-between w-full">
          <div className="flex gap-3">
            {/* status */}
        <span className="text-[11px] px-2.5 py-1 rounded-full font-semibold shrink-0 whitespace-nowrap"
          style={{ background: st.bg, color: st.text }}>{p.status}</span>
        {/* tags */}
        <div className="hidden md:flex gap-1.5 shrink-0">
          {p.tags.slice(0, 2).map(t => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500">{t}</span>
          ))}
        </div>
          </div>
       
        <div className="flex gap-3">
          {/* progress */}
        <div className="w-50 shrink-0 hidden lg:block me-5">
          <div className="flex justify-between mb-1">
            <span className="text-[10px] text-slate-400">{p.completedTasks}/{p.totalTasks}</span>
            <span className="text-[10px] font-semibold text-slate-600">{p.progress}%</span>
          </div>
          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${p.progress}%` }} />
          </div>
        </div>
          <Avatars members={p.teamMembers} />
        <span className="text-[11px] text-slate-400 flex items-center gap-1 whitespace-nowrap shrink-0">
          <Clock size={10} className="text-slate-300" />{p.lastEdited}
        </span>
        </div>

        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white border border-slate-300 rounded-2xl overflow-hidden cursor-pointer hover:border-blue-100 hover:shadow-sm hover:-translate-y-0.3 transition-all duration-200 flex flex-col">
      {/* top accent */}

      <div className="p-5 flex flex-col flex-1">
        {/* header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "#f0f4ff", border: "1px solid #e0e7ff" }}>
              <span className="text-xl font-bold text-blue-600">{p.name[0]}</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-black leading-tight">{p.name}</h3>
            </div>
          </div>
          <div className="flex items-center gap-0.5 shrink-0">
            <button onClick={handleFav} className="p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
              <Star size={14} className={fav ? "fill-amber-400 text-amber-400" : "text-slate-300"} />
            </button>
            <div className="relative">
              <button onClick={e => { e.stopPropagation(); setMenu(!menu); }} className="p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                <MoreHorizontal size={14} className="text-slate-400" />
              </button>
              {menu && <CtxMenu onClose={() => setMenu(false)} />}
            </div>
          </div>
        </div>

        {/* description */}
        <p className="text-slate-700 leading-relaxed mb-3 line-clamp-2 flex-1 text-sm">{p.description}</p>

        {/* status + priority + due */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full font-semibold"
            style={{ background: st.bg, color: st.text }}>
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: st.dot }} />
            {p.status}
          </span>
                    <span className="ml-auto text-[11px] text-slate-700 flex items-center gap-1 shrink-0">
            <Calendar size={10} className="text-slate-700" />{p.dueDate}
          </span>
        </div>

        {/* tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {p.tags.map(t => (
            <span key={t} className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500">{t}</span>
          ))}
        </div>

        {/* progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[11px] text-slate-700 flex items-center gap-1.5">
              <CheckSquare size={11} className="text-slate-700" />{p.completedTasks} / {p.totalTasks} tasks
            </span>
            <span className="text-[11px] font-bold text-slate-600">{p.progress}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${p.progress}%` }} />
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
          <div className="flex items-center gap-1.5">
            <Avatars members={p.teamMembers} />
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Users size={10} className="text-slate-700" />{p.teamMembers.length}
            </span>
          </div>
          <Arc value={p.progress} />
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Clock size={10} className="text-slate-700" />{p.lastEdited}
          </span>
        </div>
      </div>
    </div>
  );
}

function Outlet({ projects, grid, onFav }) {
  if (!projects.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
        <FolderOpen size={40} className="text-slate-300" />
        <p className="text-base font-semibold text-slate-500">No projects here yet</p>
        <p className="text-sm">Try a different tab or create a new project</p>
      </div>
    );
  }
  if (grid) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {projects.map(p => <Card key={p.id} project={p} grid={true} onFav={onFav} />)}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2.5">
      {projects.map(p => <Card key={p.id} project={p} grid={false} onFav={onFav} />)}
    </div>
  );
}

export default function Projects() {
  const [tab, setTab] = useState("all");
  const [grid, setGrid] = useState(true);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sortMenu, setSortMenu] = useState(false);
  const [filterMenu, setFilterMenu] = useState(false);
  const [sortBy, setSortBy] = useState("recent");
  const [data, setData] = useState([]);
  const [filterStatus, setFilterStatus] = useState([]);
const [filterPriority, setFilterPriority] = useState([]);
  useEffect(() => {
  fetch("/data/projects.json")
    .then(res => res.json())
    .then(data => {
      setData(data);
    });
}, []);

  const toggleFav = (id) => setData(d => d.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p));

  const filtered = useMemo(() => {
    let list = [...data];
    if (tab === "favorite") list = list.filter(p => p.isFavorite);
    else if (tab !== "all") list = list.filter(p => p.category === tab);
    if (search.trim()) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );
    if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "progress") list.sort((a, b) => b.progress - a.progress);
    return list;
  }, [data, tab, search, sortBy]);

  const counts = useMemo(() => ({
    all: data.length,
    personal: data.filter(p => p.category === "personal").length,
    workspace: data.filter(p => p.category === "workspace").length,
    collaborate: data.filter(p => p.category === "collaborate").length,
    favorite: data.filter(p => p.isFavorite).length,
  }), [data]);

  return (
    <div className="min-h-screen  p-8" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projects</h1>
            <p className="text-sm text-slate-400 mt-1">Track, manage and collaborate on all your work</p>
          </div>

          <div className="flex items-center gap-2">
            {/* search */}
            <div className="relative flex items-center">
              {searchOpen ? (
                <div className="flex items-center bg-white border border-blue-500 rounded-lg overflow-hidden shadow-sm" style={{ boxShadow: "0 0 0 3px rgba(37,99,235,.08)" }}>
                  <Search size={14} className="text-slate-400 ml-3 shrink-0" />
                  <input autoFocus value={search} onChange={e => setSearch(e.target.value)}
                    onBlur={() => !search && setSearchOpen(false)}
                    placeholder="Search projects…"
                    className="border-none outline-none px-2.5 py-2 text-sm w-44 text-slate-800 bg-transparent" />
                </div>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="p-2 bg-white border border-slate-200 rounded-lg hover:border-blue-200 transition-colors shadow-sm">
                  <Search size={15} className="text-slate-500" />
                </button>
              )}
            </div>

            {/* sort */}
            {/* sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 border rounded-lg shadow-sm transition-colors bg-white border-slate-200 hover:border-slate-300 data-[state=open]:bg-blue-600 data-[state=open]:border-blue-600 group">
                <ArrowUpDown size={15} className="text-slate-500 group-data-[state=open]:text-white" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Sort by
              </DropdownMenuLabel>
              {[{ k: "recent", l: "Most Recent" }, { k: "name", l: "Name A–Z" }, { k: "progress", l: "Progress" }].map(o => (
                <DropdownMenuItem
                  key={o.k}
                  onClick={() => setSortBy(o.k)}
                  className={`flex items-center justify-between cursor-pointer ${sortBy === o.k ? "text-blue-600 font-semibold bg-blue-50 focus:bg-blue-50 focus:text-blue-600" : ""}`}
                >
                  {o.l}
                  {sortBy === o.k && <Check size={13} className="text-blue-600" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

            {/* filter */}
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <button className="p-2 border rounded-lg shadow-sm transition-colors bg-white border-slate-200 hover:border-slate-300 data-[state=open]:bg-blue-600 data-[state=open]:border-blue-600 group">
      <SlidersHorizontal size={15} className="text-slate-500 group-data-[state=open]:text-white" />
    </button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" className="w-48">

    <DropdownMenuLabel className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
      Status
    </DropdownMenuLabel>
    {["In Progress", "Review", "Planning", "Completed"].map(s => (
      <DropdownMenuItem
        key={s}
        onSelect={e => {
          e.preventDefault();
          setFilterStatus(prev =>
            prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
          );
        }}
        className="flex items-center gap-2 cursor-pointer text-sm text-slate-600"
      >
        <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${filterStatus.includes(s) ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white"}`}>
          {filterStatus.includes(s) && <Check size={10} className="text-white" />}
        </div>
        {s}
      </DropdownMenuItem>
    ))}

  </DropdownMenuContent>
</DropdownMenu>

            {/* layout */}
            <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              <button onClick={() => setGrid(true)} className={`p-2 border-none transition-colors ${grid ? "bg-blue-600" : "hover:bg-slate-50"}`}>
                <LayoutGrid size={15} className={grid ? "text-white" : "text-slate-400"} />
              </button>
              <button onClick={() => setGrid(false)} className={`p-2 border-none transition-colors ${!grid ? "bg-blue-600" : "hover:bg-slate-50"}`}>
                <List size={15} className={!grid ? "text-white" : "text-slate-400"} />
              </button>
            </div>

            {/* create */}
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-md shadow-blue-200 transition-all hover:-translate-y-px active:translate-y-0">
              <Plus size={15} /> Create Project
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-0.5 hide-scroll">
          {TABS.map(t => {
            const active = tab === t;
            return (
              <button key={t} onClick={() => setTab(t)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all border capitalize ${active ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200" : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"}`}>
                {t === "favorite" && <Star size={12} className={active ? "fill-white text-white" : "text-amber-400"} />}
                {t}
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400"}`}>
                  {counts[t]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Outlet — project cards rendered based on active tab */}
        <Outlet projects={filtered} grid={grid} onFav={toggleFav} />
      </div>
    </div>
  );
}