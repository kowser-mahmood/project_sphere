import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/bg.jpg",
    badge: "Project Management Platform",
    headline: ["Deliver work your", "team is proud of."],
    description:
      "One workspace for planning, building, and shipping — so your team can focus on what matters most.",
    features: [
      "Kanban & sprint boards",
      "Real-time collaboration",
      "Automated reporting",
      "Role-based access control",
    ],
    accentColor: "#2563eb",
    accentLight: "#60a5fa",
    accentGlow: "rgba(37,99,235,0.22)",
    accentBand: "rgba(37,99,235,0.6)",
  },
  {
    image: "/bg-2.jpg",
    badge: "Seamless Communication",
    headline: ["Stay in sync,", "ship faster."],
    description:
      "Break down silos with threaded discussions, smart notifications, and instant status updates — all in one place.",
    features: [
      "Threaded comments & mentions",
      "Slack & email integrations",
      "Live activity feed",
      "Custom notification rules",
    ],
    accentColor: "#2563eb",
    accentLight: "#93c5fd",
    accentGlow: "rgba(37,99,235,0.2)",
    accentBand: "rgba(96,165,250,0.5)",
  },
  {
    image: "/bg-3.jpg",
    badge: "Powerful Analytics",
    headline: ["Data-driven teams", "win every time."],
    description:
      "Track velocity, forecast deadlines, and surface blockers before they happen with intelligent dashboards.",
    features: [
      "Sprint velocity charts",
      "Deadline forecasting",
      "Workload heatmaps",
      "Exportable reports",
    ],
    accentColor: "#2563eb",
    accentLight: "#60a5fa",
    accentGlow: "rgba(37,99,235,0.18)",
    accentBand: "rgba(37,99,235,0.55)",
  },
  {
    image: "/bg-4.jpg",
    badge: "Enterprise Ready",
    headline: ["Built for teams", "of every scale."],
    description:
      "From two-person startups to 10,000-person enterprises — ProjectSphere grows with you, securely.",
    features: [
      "SSO & SAML 2.0 support",
      "99.98% uptime SLA",
      "SOC 2 Type II certified",
      "Dedicated onboarding",
    ],
    accentColor: "#2563eb",
    accentLight: "#bfdbfe",
    accentGlow: "rgba(37,99,235,0.15)",
    accentBand: "rgba(37,99,235,0.45)",
  },
];

const INTERVAL = 10000;

const uniqueImages = [...new Set(slides.map((s) => s.image))];

const textVariants = {
  enter: { opacity: 0, y: 18 },
  center: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] } },
  exit:  { opacity: 0, y: -12, transition: { duration: 0.3, ease: "easeIn" } },
};

const featureVariants = {
  enter: { opacity: 0, x: -12 },
  center: (i) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: 0.08 + i * 0.07 },
  }),
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export default function SideImage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <div className="hidden md:flex flex-4 items-stretch p-5">
      <div
        className="w-full rounded-3xl overflow-hidden"
        style={{ position: "relative", isolation: "isolate" }}
      >

        {uniqueImages.map((src) => {
          const isActive = src === slide.image;
          return (
            <motion.div
              key={src}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                willChange: "opacity",
              }}
            >
              <motion.img
                src={src}
                alt=""
                animate={{ scale: isActive ? 1 : 1.04 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  willChange: "transform",
                }}
              />
            </motion.div>
          );
        })}

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(180deg, rgba(3,10,30,0.80) 0%, rgba(5,15,45,0.60) 38%, rgba(3,10,30,0.94) 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            opacity: 0.18,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "absolute", inset: 0, zIndex: 2, overflow: "hidden", pointerEvents: "none" }}>
          <motion.div
            animate={{
              background: `linear-gradient(90deg, transparent 0%, ${slide.accentBand} 40%, ${slide.accentLight}55 60%, transparent 100%)`,
            }}
            transition={{ duration: 0.7 }}
            style={{
              position: "absolute",
              width: "140%",
              height: 1.5,
              top: "42%",
              left: "-20%",
              transform: "rotate(-7deg)",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${slide.accentGlow} 0%, transparent 65%)`,
            top: -80,
            right: -60,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            display: "flex",
            flexDirection: "column",
            padding: "2.25rem",
            gap: 0,
            overflow: "hidden",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${current}`}
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ flexShrink: 0, marginBottom: 16 }}
            >
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: slide.accentLight,
                background: `${slide.accentColor}2e`,
                border: `1px solid ${slide.accentColor}5a`,
                borderRadius: 999,
                padding: "5px 13px",
                whiteSpace: "nowrap",
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: slide.accentColor,
                  boxShadow: `0 0 6px 2px ${slide.accentColor}aa`,
                  display: "inline-block", flexShrink: 0,
                }} />
                {slide.badge}
              </span>
            </motion.div>
          </AnimatePresence>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 0 }}>

            {/* Ghost number */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`ghost-${current}`}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  fontSize: 88,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: `${slide.accentColor}40`,
                  fontFamily: "'Georgia', serif",
                  marginBottom: -14,
                  marginLeft: -3,
                  userSelect: "none",
                  flexShrink: 0,
                }}
              >
                {String(current + 1).padStart(2, "0")}
              </motion.div>
            </AnimatePresence>

            {/* Headline */}
            <AnimatePresence mode="wait">
              <motion.h2
                key={`headline-${current}`}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.2,
                  margin: "0 0 0",
                  fontFamily: "'Georgia', serif",
                  flexShrink: 0,
                }}
              >
                {slide.headline[0]}<br />
                <span style={{
                  color: "transparent",
                  WebkitTextStroke: `1.5px ${slide.accentLight}`,
                }}>
                  {slide.headline[1]}
                </span>
              </motion.h2>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${current}`}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  color: "rgba(255,255,255,0.46)",
                  fontSize: 14,
                  lineHeight: 1.75,
                  margin: "12px 0 16px",
                  maxWidth: 300,
                  flexShrink: 0,
                }}
              >
                {slide.description}
              </motion.p>
            </AnimatePresence>

            {/* Features */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`features-${current}`}
                style={{ display: "flex", flexDirection: "column", gap: 7, flexShrink: 0 }}
              >
                {slide.features.map((f, i) => (
                  <motion.div
                    key={f}
                    custom={i}
                    variants={featureVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ display: "flex", alignItems: "center", gap: 9 }}
                  >
                    <span style={{
                      width: 17, height: 17, borderRadius: "50%",
                      background: `${slide.accentColor}28`,
                      border: `1px solid ${slide.accentColor}55`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6.5l3 3 5-6" stroke={slide.accentLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12.5 }}>{f}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* BOTTOM: always pinned, never shifts */}
          <div style={{ flexShrink: 0, marginTop: 20 }}>

            {/* Separator */}
            <motion.div
              animate={{
                background: `linear-gradient(90deg, ${slide.accentColor}88 0%, rgba(255,255,255,0.07) 60%, transparent 100%)`,
              }}
              transition={{ duration: 0.6 }}
              style={{ height: 1, marginBottom: 14 }}
            />

            {/* Dot indicators */}
            <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    height: 3,
                    borderRadius: 999,
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    background: i === current ? slide.accentColor : "rgba(255,255,255,0.2)",
                    transition: "all 0.35s ease",
                    width: i === current ? 28 : 10,
                  }}
                />
              ))}
            </div>

            {/* Social proof */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 13,
              padding: "11px 16px",
              backdropFilter: "blur(12px)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <div style={{ display: "flex" }}>
                  {["#2563eb","#0891b2","#7c3aed","#0d9488"].map((bg, i) => (
                    <div key={i} style={{
                      width: 27, height: 27, borderRadius: "50%",
                      background: bg,
                      border: "2.5px solid rgba(3,10,30,0.85)",
                      marginLeft: i === 0 ? 0 : -8,
                      position: "relative", zIndex: 4 - i,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 9, fontWeight: 700, color: "#fff",
                    }}>
                      {["A","B","C","D"][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)", margin: 0 }}>
                    Trusted by 12,000+ teams
                  </p>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", margin: 0 }}>
                    from startups to enterprises
                  </p>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="12" height="12" viewBox="0 0 24 24">
                      <path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"
                        fill="#facc15"/>
                    </svg>
                  ))}
                </div>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", margin: "3px 0 0" }}>
                  5.0 on Product Hunt
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}