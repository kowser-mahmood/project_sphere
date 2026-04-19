import { useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Building2, GitMerge, ShieldCheck, Sparkles } from "lucide-react";

const FloatingCard = ({ icon: Icon, label, delay, className }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, duration: 0.6, type: "spring", stiffness: 120 }}
    className={`absolute flex items-center gap-2 bg-white rounded-2xl shadow-xl px-4 py-3 z-20 ${className}`}
  >
    <motion.span
      animate={{ rotate: [0, -10, 10, 0] }}
      transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.6, delay }}
      className="text-orange-500"
    >
      <Icon size={20} strokeWidth={2} />
    </motion.span>
    <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
      {label}
    </span>
  </motion.div>
);

const PATH = "M 80 240 C 100 310, 300 340, 520 265 C 660 205, 748 118, 700 62";

const Rings = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    {[1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        className="absolute rounded-full border border-blue-200/60"
        style={{ width: `${i * 18 + 30}%`, height: `${i * 18 + 30}%` }}
        animate={{ scale: [1, 1.04, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: i * 0.5,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

const HeroSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full mt-10 bg-white overflow-hidden flex items-center"
    >
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-225 max-h-225">
        <Rings />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex flex-col gap-6"
        >

          <motion.h1
            variants={item}
            className="text-[clamp(4rem,5.5vw,3rem)] font-normal leading-none bebas-neue-regular tracking-tight uppercase"
          >
            <span className="text-slate-900">A Secure </span>
            <motion.span
              className="text-[#2845D6] inline-block"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Collaborative
            </motion.span>
            <br />
            <span className="text-[#2845D6]">Platform </span>
            <span className="text-slate-900">for Modern</span>
            <br />
            <span className="text-slate-900">Software Development</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-slate-500 text-base font-normal leading-relaxed max-w-md tracking-normal normal-case poppins-regular"
          >
            An integrated system for managing projects, teams, tasks, and secure
            code execution using modern software engineering practices.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3 mt-2">
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl poppins-regular border-2 border-[#2845D6] text-[#2845D6] font-medium px-8 hover:bg-slate-800 hover:border-slate-800 hover:text-white transition-all duration-300"
            >
              Features
            </Button>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                className="rounded-xl poppins-regular bg-[#2845D6] hover:bg-blue-700 text-white font-medium px-8 shadow-lg shadow-blue-200 transition-all duration-300"
              >
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative flex items-center justify-center"
          style={{ minHeight: 420 }}
        >
          {/* Globe circle */}
          <motion.div
            className="relative w-115 h-115 rounded-full"
            style={{
              background: "linear-gradient(135deg, #2845D6 0%, #7c8fef 50%, #c5cbf7 100%)",
            }}
            animate={{ boxShadow: ["0 0 60px 0 #3b5bdb30", "0 0 100px 10px #3b5bdb50", "0 0 60px 0 #3b5bdb30"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Dot-grid world map */}
            <div className="absolute inset-0 flex items-center justify-center w-135 -left-10 top-12 p-6">
              <img src="/map-dot.png" alt="" className="animate-pulse duration-500" />
            </div>
            <motion.svg
      viewBox="0 0 720 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-130 -left-14 h-full pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.1 }}
    >

      <motion.path
        d={PATH}
        stroke="rgba(41,82,227,0.55)"
        strokeWidth="3"
        strokeDasharray="10 10"
        strokeLinecap="round"
        fill="none"
        animate={{ strokeDashoffset: [-300, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", delay: 0.4 }}
      />
    </motion.svg>

            {/* Subtle radial overlay */}
            <div className="absolute inset-0 rounded-full"
              style={{ background: "radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.12) 0%, transparent 70%)" }}
            />

          </motion.div>

          <FloatingCard
            icon={Building2}
            label="Manage Company"
            delay={0.6}
            className="top-[4%] right-[0%]"
          />
          <FloatingCard
            icon={GitMerge}
            label="Collaborate"
            delay={0.85}
            className="top-[42%] right-[-6%]"
          />
          <FloatingCard
            icon={ShieldCheck}
            label="Secure"
            delay={1.1}
            className="bottom-[8%] left-[8%]"
          />

          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-blue-400/40"
              style={{
                width: 6 + i * 2,
                height: 6 + i * 2,
                left: `${15 + i * 12}%`,
                top: `${10 + i * 13}%`,
              }}
              animate={{
                y: [0, -16, 0],
                opacity: [0.4, 0.9, 0.4],
              }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-white/60 to-transparent pointer-events-none" />
    </section>
  );
}
export default HeroSection;