import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

const Icon = ({ d, size = 15, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const icons = {
  dots:      "M5 12h.01M12 12h.01M19 12h.01",
  eye:       "M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z M12 9a3 3 0 100 6 3 3 0 000-6z",
  message:   "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  remove:    "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 11l-4-4m0 4l4-4",
  block:     "M18.364 5.636a9 9 0 11-12.728 12.728A9 9 0 0118.364 5.636zM5.636 5.636l12.728 12.728",
  search:    "M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z",
  check:     "M20 6L9 17l-5-5",
  x:         "M18 6L6 18M6 6l12 12",
  mapPin:    "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z",
  briefcase: "M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  userPlus:  "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000 8zM20 8v6M23 11h-6",
  userMinus: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000 8zM23 11H17",
  refresh:   "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
};

const SkeletonCard = () => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 animate-pulse">
    <div className="w-16 h-16 rounded-full bg-gray-200 flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-3.5 bg-gray-200 rounded-full w-2/3" />
      <div className="h-2.5 bg-gray-100 rounded-full w-1/2" />
      <div className="h-2   bg-gray-100 rounded-full w-1/3" />
      <div className="h-2   bg-blue-50  rounded-full w-1/4" />
    </div>
    <div className="w-8 h-8 rounded-lg bg-gray-100 flex-shrink-0" />
  </div>
);

const PortalDropdown = ({ anchorRef, open, onClose, onAction }) => {
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open || !anchorRef.current) return;
    const r = anchorRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const top = spaceBelow < 190
      ? r.top - 190 + window.scrollY - 4
      : r.bottom + 4 + window.scrollY;
    setPos({ top, left: Math.max(8, r.right - 192 + window.scrollX) });
  }, [open, anchorRef]);

  useEffect(() => {
    if (!open) return;
    const h = e => {
      if (menuRef.current && !menuRef.current.contains(e.target) &&
          anchorRef.current && !anchorRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const items = [
    { key: "view",    icon: icons.eye,     label: "View profile",      danger: false },
    { key: "message", icon: icons.message, label: "Send message",      danger: false },
    { key: "remove",  icon: icons.remove,  label: "Remove connection", danger: true  },
    { key: "block",   icon: icons.block,   label: "Block",             danger: true  },
  ];

  return createPortal(
    <div ref={menuRef}
      style={{ position: "absolute", top: pos.top, left: pos.left, zIndex: 9999, width: 192 }}
      className="bg-white rounded-xl shadow-2xl border border-gray-100 py-1 overflow-hidden">
      {items.map(({ key, icon, label, danger }, i) => (
        <div key={key}>
          {danger && i > 0 && !items[i - 1].danger && <div className="my-1 border-t border-gray-100" />}
          <button onClick={() => { onAction(key); onClose(); }}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium transition-colors
              ${danger ? "text-red-500 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"}`}>
            <Icon d={icon} size={13} />
            {label}
          </button>
        </div>
      ))}
    </div>,
    document.body
  );
};

const HoverCard = ({ person, anchorRef, visible, onMouseEnter, onMouseLeave, onRemove }) => {
  const [pos, setPos]             = useState({ top: 0, left: 0 });
  const [connected, setConnected] = useState(true);
  const cardRef = useRef(null);
  const CARD_W = 296, CARD_H = 280;

  useEffect(() => {
    if (!visible || !anchorRef.current) return;
    const r = anchorRef.current.getBoundingClientRect();
    let left = r.left + window.scrollX;
    if (left + CARD_W > window.innerWidth - 8) left = window.innerWidth - CARD_W - 8;
    if (left < 8) left = 8;
    const top = window.innerHeight - r.bottom >= CARD_H + 8
      ? r.bottom + 6 + window.scrollY
      : r.top - CARD_H - 6 + window.scrollY;
    setPos({ top, left });
  }, [visible, anchorRef]);

  if (!visible) return null;

  return createPortal(
    <div ref={cardRef} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
      style={{ position: "absolute", top: pos.top, left: pos.left, width: CARD_W, zIndex: 9998 }}
      className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-150">

      <div className="h-14 bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 25% 60%,#fff 1px,transparent 1px)", backgroundSize: "18px 18px" }} />
      </div>

      <div className="px-4 pb-3">
        <div className="-mt-7 mb-2 flex items-end justify-between">
          <div className="relative">
            <img src={person.avatar} alt={person.name}
              className="w-14 h-14 rounded-full object-cover border-[3px] border-white shadow-md"
              onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=dbeafe&color=1d4ed8`; }} />
            {person.online && <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />}
          </div>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full
            ${person.online ? "bg-green-50 text-green-700 border border-green-200" : "bg-gray-100 text-gray-500"}`}>
            {person.online ? "Online" : "Offline"}
          </span>
        </div>

        <p className="text-sm font-bold text-gray-900 leading-tight">{person.name}</p>
        <div className="flex items-center gap-1 mt-0.5 text-[11px] text-gray-500">
          <Icon d={icons.briefcase} size={11} className="text-blue-400 flex-shrink-0" />
          <span className="truncate">{person.designation}</span>
        </div>
        <div className="flex items-center gap-1 mt-0.5 text-[11px] text-gray-400">
          <Icon d={icons.mapPin} size={11} className="text-blue-400 flex-shrink-0" />
          {person.location}
        </div>
        <p className="text-[11px] text-gray-500 mt-2 leading-relaxed line-clamp-2">{person.bio}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {person.skills.slice(0, 3).map(s => (
            <span key={s} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-100">{s}</span>
          ))}
        </div>
        <p className="text-[10px] text-blue-500 font-semibold mt-2">{person.mutual} mutual connections</p>
      </div>

      <div className="flex items-center gap-2 px-4 py-2.5 border-t border-gray-100 bg-gray-50/70">
        <button onClick={() => setConnected(c => !c)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-bold transition-all
            ${connected ? "bg-gray-200 text-gray-700 hover:bg-gray-300" : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"}`}>
          <Icon d={connected ? icons.userMinus : icons.userPlus} size={11} />
          {connected ? "Connected" : "Connect"}
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-bold
          bg-white text-gray-700 border border-gray-200 hover:bg-gray-100 transition-colors">
          <Icon d={icons.message} size={11} />
          Message
        </button>
        <button onClick={() => onRemove(person.id)}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400
            border border-gray-200 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors">
          <Icon d={icons.dots} size={14} />
        </button>
      </div>
    </div>,
    document.body
  );
};

const ConnectionCard = ({ person, onRemove }) => {
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [hoverCard, setHoverCard] = useState(false);
  const [removing,  setRemoving]  = useState(false);
  const dotsBtnRef = useRef(null);
  const nameRef    = useRef(null);
  const hoverTimer = useRef(null);

  const handleAction = action => {
    if (action === "remove" || action === "block") {
      setRemoving(true);
      setTimeout(() => onRemove(person.id), 320);
    }
  };

  const showCard = () => { clearTimeout(hoverTimer.current); hoverTimer.current = setTimeout(() => setHoverCard(true),  180); };
  const hideCard = () => { clearTimeout(hoverTimer.current); hoverTimer.current = setTimeout(() => setHoverCard(false), 220); };
  const keepCard = () => clearTimeout(hoverTimer.current);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <div className={`relative flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100
      hover:border-blue-100 hover:shadow-md transition-all duration-300
      ${removing ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`}>

      <div className="relative flex-shrink-0">
        <img src={person.avatar} alt={person.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-white shadow"
          onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=dbeafe&color=1d4ed8`; }} />
        {person.online && <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full" />}
      </div>

      <div className="flex-1 min-w-0">
        <button ref={nameRef} onMouseEnter={showCard} onMouseLeave={hideCard}
          className="block text-sm font-semibold text-gray-900 truncate leading-tight
            hover:text-blue-600 hover:underline decoration-blue-300 underline-offset-2
            transition-colors text-left w-full">
          {person.name}
        </button>
        <p className="text-xs text-gray-500 truncate mt-0.5">{person.designation}</p>
        <p className="text-[11px] text-gray-400 mt-0.5">{person.location}</p>
        <p className="text-[11px] text-blue-500 font-medium mt-1">{person.mutual} mutual connections</p>
      </div>

      <div className="flex-shrink-0">
        <button ref={dotsBtnRef} onClick={() => setMenuOpen(o => !o)}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all
            border text-gray-500 bg-gray-50 border-gray-200
            hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200
            ${menuOpen ? "bg-blue-50 text-blue-600 border-blue-200" : ""}`}
          aria-label="More options">
          <Icon d={icons.dots} size={16} />
        </button>
      </div>

      <PortalDropdown anchorRef={dotsBtnRef} open={menuOpen} onClose={() => setMenuOpen(false)} onAction={handleAction} />
      <HoverCard person={person} anchorRef={nameRef} visible={hoverCard}
        onMouseEnter={keepCard} onMouseLeave={hideCard}
        onRemove={id => { setRemoving(true); setTimeout(() => onRemove(id), 320); }} />
    </div>
  );
};

const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, [onDone]);
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[99999]
      flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-xs font-semibold rounded-full shadow-xl">
      <Icon d={icons.check} size={13} className="text-green-400" />
      {msg}
    </div>
  );
};

const Connections = () => {
  const [list,    setList]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [search,  setSearch]  = useState("");
  const [toast,   setToast]   = useState(null);

  const fetchConnections = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/data/connections.json");
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data = await res.json();
      setList(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchConnections(); }, [fetchConnections]);

  const handleRemove = useCallback(id => {
    const person = list.find(p => p.id === id);
    setList(l => l.filter(p => p.id !== id));
    setToast(`${person?.name} removed`);
  }, [list]);

  const filtered = list.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.designation.toLowerCase().includes(search.toLowerCase())
  );

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="space-y-1.5">
          <div className="h-3.5 bg-gray-200 rounded-full w-24 animate-pulse" />
          <div className="h-2.5 bg-gray-100 rounded-full w-16 animate-pulse" />
        </div>
        <div className="h-8 bg-gray-100 rounded-lg w-48 animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </div>
  );

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-3">
        <Icon d={icons.x} size={20} className="text-red-400" />
      </div>
      <p className="text-sm font-semibold text-gray-700">Failed to load connections</p>
      <p className="text-xs text-gray-400 mt-1 mb-4 max-w-xs">{error}</p>
      <button onClick={fetchConnections}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold
          bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm">
        <Icon d={icons.refresh} size={13} /> Try again
      </button>
    </div>
  );

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Connections</h3>
          <p className="text-xs text-gray-400 mt-0.5">{list.length} people</p>
        </div>
        <div className="relative flex-1 max-w-xs">
          <Icon d={icons.search} size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search connections…"
            className="w-full pl-8 pr-8 py-2 rounded-lg border border-gray-200 text-xs text-gray-700
              placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-transparent transition-shadow bg-gray-50" />
          {search && (
            <button onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <Icon d={icons.x} size={12} />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map(person => (
            <ConnectionCard key={person.id} person={person} onRemove={handleRemove} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <Icon d={icons.search} size={20} className="text-gray-400" />
          </div>
          <p className="text-sm font-medium text-gray-600">No connections found</p>
          <p className="text-xs text-gray-400 mt-1">Try a different name or designation</p>
        </div>
      )}

      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </div>
  );
};

export default Connections;