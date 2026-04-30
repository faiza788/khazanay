"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface HeroCurtainProps {
  showCurtain: boolean;
}

const easing: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function HeroCurtain({ showCurtain }: HeroCurtainProps) {
  const lineOne = "WEAR THE PAST.";
  const lineTwo = "OWN THE FUTURE.";
  const heroMetrics = [
    { label: "AUTHENTIC PAIRS", value: "25K+" },
    { label: "AVG SAVINGS", value: "74%" },
    { label: "ULTRA KLEAN", value: "130°C" }
  ];

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden px-6 pb-20 pt-36">

    

{/* ── HERO SHOE IMAGE BACKGROUND ── */}
<div className="pointer-events-none absolute inset-0 z-0 pl-[250px] pt-[100px]">
  <Image
    src="/images/hero-shoe.png"
    alt="Hero Shoe"
    fill
    priority
    className="object-cover object-right"
  />
</div>
      {/* ── DARK OVERLAY so text stays readable ── */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050505] via-[#050505]/50 to-[#050505]/20" />

      {/* ── SUBTLE VIGNETTE EDGES ── */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,5,0.7)_100%)]" />

      {/* ── GLOW EFFECTS ── */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[54vw] w-[54vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[140px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      </div>

      {/* ── HERO TEXT CONTENT ── */}
      <div className="relative z-[3] mx-auto w-full max-w-[1400px]">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showCurtain ? 1.35 : 0.25, duration: 0.7 }}
          className="mb-6 text-[10px] tracking-[5px] text-white/30"
        >
          PAKISTAN&apos;S BIGGEST THRIFT STORE · EST. 2015
        </motion.p>

        <h1 className="text-[clamp(72px,14vw,140px)] font-bold uppercase leading-[0.9] tracking-[-2px] text-white">
          <div className="overflow-hidden">
            {lineOne.split("").map((letter, idx) => (
              <motion.span
                key={`${letter}-${idx}`}
                className="inline-block whitespace-pre"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: (showCurtain ? 1.25 : 0.1) + idx * 0.02,
                  duration: 0.7,
                  ease: easing
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <div className="overflow-hidden text-transparent [WebkitTextStroke:1px_rgba(255,255,255,0.25)]">
            {lineTwo.split("").map((letter, idx) => (
              <motion.span
                key={`${letter}-two-${idx}`}
                className="inline-block whitespace-pre"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: (showCurtain ? 1.4 : 0.2) + idx * 0.02,
                  duration: 0.7,
                  ease: easing
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showCurtain ? 1.8 : 0.4, duration: 0.7 }}
          className="mt-6 text-sm tracking-[2px] text-white/40"
        >
          100% Original. Imported. Verified.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showCurtain ? 2 : 0.5, duration: 0.7 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <button className="rounded-[1px] bg-white px-9 py-3.5 text-xs font-semibold tracking-[3px] text-black transition-all hover:bg-white/85 active:scale-95">
            SHOP THE DROP
          </button>
          <button className="rounded-[1px] border border-white/30 px-9 py-3.5 text-xs font-semibold tracking-[3px] text-white transition-all hover:border-white/60 hover:bg-white/5 active:scale-95">
            OUR STORY →
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showCurtain ? 2.15 : 0.6, duration: 0.75 }}
          className="mt-12 grid max-w-[760px] gap-3 md:grid-cols-3"
        >
          {heroMetrics.map((metric, idx) => (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: (showCurtain ? 2.2 : 0.65) + idx * 0.08,
                duration: 0.45
              }}
              className="rounded-[1px] border border-white/[0.08] bg-black/40 p-4 backdrop-blur-md"
            >
              <p className="text-[10px] tracking-[3px] text-white/35">{metric.label}</p>
              <p className="mt-2 text-[34px] font-bold leading-none text-white">{metric.value}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: showCurtain ? 2.25 : 0.65, duration: 0.6 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <p className="text-[10px] tracking-[3px] text-white/30">SCROLL TO EXPLORE</p>
        <div className="relative h-16 w-[1px] overflow-hidden bg-white/15">
          <motion.span
            className="absolute left-0 top-0 h-6 w-[1px] bg-white/60"
            animate={{ y: ["-100%", "300%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* ── CURTAIN PANELS ── */}
      {showCurtain && (
        <>
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ delay: 0.5, duration: 1.2, ease: easing }}
            className="fixed inset-y-0 left-0 z-[150] w-1/2 bg-[#050505]"
          />
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "100%" }}
            transition={{ delay: 0.5, duration: 1.2, ease: easing }}
            className="fixed inset-y-0 right-0 z-[150] w-1/2 bg-[#050505]"
          />
        </>
      )}
    </section>
  );
}