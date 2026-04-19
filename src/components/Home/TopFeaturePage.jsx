import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const tabs = [
  {
    id: "video",
    label: "Video Generator",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&q=80",
  },
  {
    id: "audio",
    label: "Audio Generator",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=80",
  },
  {
    id: "photo",
    label: "Photo Generator",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=900&q=80",
  },
  {
    id: "text",
    label: "Text Generator",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&q=80",
  },
  {
    id: "code",
    label: "Code Generator",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=900&q=80",
  },
];

export default function TopFeaturePage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef({});
  const tabsContainerRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const [indicatorReady, setIndicatorReady] = useState(false);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  const activeTab = tabs[activeIdx];

  const computeIndicator = useCallback((idx) => {
    const id = tabs[idx].id;
    const el = tabRefs.current[id];
    const container = tabsContainerRef.current;
    if (!el || !container) return;
    const cR = container.getBoundingClientRect();
    const eR = el.getBoundingClientRect();
    setIndicatorStyle({ left: eR.left - cR.left, width: eR.width });
    setIndicatorReady(true);
  }, []);

  useEffect(() => {
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => computeIndicator(0));
      return () => cancelAnimationFrame(r2);
    });
    return () => cancelAnimationFrame(r1);
  }, []);

  useEffect(() => {
    const onResize = () => computeIndicator(activeIdx);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIdx]);

  const handleTabClick = (idx) => {
    setActiveIdx(idx);
    computeIndicator(idx);
  };

  return (
    <div className="relative bg-white font-sans">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(37,99,235,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div ref={sectionRef} className="relative max-w-5xl mx-auto px-6 pt-20 pb-16">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center text-xs font-bold tracking-[0.2em] uppercase text-blue-600 mb-4"
        >
          Rainbow unlocks the potential AI
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="text-center text-5xl font-extrabold text-gray-900 leading-tight mb-14 tracking-tight"
        >
          Generative AI made for{" "}
          <span className="text-blue-600">creators.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div
            ref={tabsContainerRef}
            className="relative flex flex-wrap justify-center gap-2 pb-5"
          >
            {tabs.map((tab, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={tab.id}
                  ref={(el) => { tabRefs.current[tab.id] = el; }}
                  onClick={() => handleTabClick(idx)}
                  className={`
                    relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium
                    transition-colors duration-200 cursor-pointer select-none
                    ${isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200 border border-blue-600"
                      : "bg-white text-gray-500 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
                    }
                  `}
                >
                  <span className={isActive ? "text-white" : "text-gray-400"}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              );
            })}

            {indicatorReady && (
              <motion.div
                animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
                transition={{ type: "spring", stiffness: 500, damping: 45 }}
                className="absolute bottom-0 h-1 bg-blue-600 rounded-full"
                style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
              />
            )}
          </div>

          <AnimatePresence mode="wait">
  <motion.div
    key={activeIdx}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.32, ease: "easeOut" }}
    className="relative"
  >
    <div
      className="absolute rounded-3xl"
      style={{
        inset: "-5px -4px -0px -4px",
        background:
          "linear-gradient(to bottom, rgba(37,99,235,0.60) 0%, rgba(37,99,235,0.15) 90%, transparent 100%)",
        zIndex: 0,
      }}
    />

    {/* Image */}
    <div className="relative rounded-2xl overflow-hidden" style={{ zIndex: 1 }}>
      <motion.img
        key={activeTab.image}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        src={activeTab.image}
        alt={activeTab.label}
        className="w-full h-[420px] object-cover block"
      />
    </div>
  </motion.div>
</AnimatePresence>

          <div className="flex justify-center gap-2 mt-5">
            {tabs.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleTabClick(idx)}
                className="cursor-pointer"
              >
                <motion.div
                  animate={{
                    width: activeIdx === idx ? 24 : 8,
                    backgroundColor: activeIdx === idx ? "#2563eb" : "#d1d5db",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="h-2 rounded-full"
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}