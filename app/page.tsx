"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { shoes } from "@/data/shoes";
import { Navbar } from "@/components/Navbar";
import { HeroCurtain } from "@/components/HeroCurtain";
import { ShoeTicker } from "@/components/ShoeTicker";
import { StatsBar } from "@/components/StatsBar";
import { ShoeScrollCanvas } from "@/components/ShoeScrollCanvas";
import { ShoeTextOverlays } from "@/components/ShoeTextOverlays";
import { ShoeDetails } from "@/components/ShoeDetails";
import { UltraKlean } from "@/components/UltraKlean";
import { BuyNow } from "@/components/BuyNow";
import { NextShoeButton } from "@/components/NextShoeButton";
import { ProductGrid } from "@/components/ProductGrid";
import { BrandPills } from "@/components/BrandPills";
import { Locations } from "@/components/Locations";
import { Footer } from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const sectionReveal = {
  whileInView: { opacity: 1, y: 0 },
  initial: { opacity: 0, y: 50 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  viewport: { once: true, margin: "-100px" }
};

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCurtain, setShowCurtain] = useState(true);
  const shoe = shoes[currentIndex];
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 20 });

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: reduceMotion ? 0.01 : 1.2, smoothWheel: !reduceMotion });
    lenisRef.current = lenis;

    let raf = 0;
    const frame = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: () => null
    });

    return () => {
      cancelAnimationFrame(raf);
      trigger.kill();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
      if (event.key === "ArrowRight") {
        setCurrentIndex((prev) => Math.min(shoes.length - 1, prev + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCurtain(false), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#050505] text-white">
      <Navbar />

      <motion.div
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="fixed left-0 top-0 z-[999] h-[2px] w-full bg-white"
      />

      <motion.button
        aria-label="Previous shoe"
        onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed left-6 top-1/2 z-[120] -translate-y-1/2 text-2xl font-black text-white transition-opacity ${
          currentIndex === 0 ? "opacity-0" : "opacity-100"
        }`}
      >
        ←
      </motion.button>
      <motion.button
        aria-label="Next shoe"
        onClick={() => setCurrentIndex((prev) => Math.min(shoes.length - 1, prev + 1))}
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed right-6 top-1/2 z-[120] -translate-y-1/2 text-2xl font-black text-white transition-opacity ${
          currentIndex === shoes.length - 1 ? "opacity-0" : "opacity-100"
        }`}
      >
        →
      </motion.button>

      <div className="fixed bottom-8 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-2 rounded-[1px] border border-white/10 bg-[#050505cc] p-1.5 backdrop-blur-xl">
        {shoes.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setCurrentIndex(idx)}
            className={`rounded-[1px] px-4 py-2 text-[10px] font-bold tracking-[2px] transition-colors ${
              idx === currentIndex
                ? "bg-white text-black"
                : "border border-white/20 text-white/40 hover:text-white"
            }`}
          >
            {item.brand.toUpperCase()}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={shoe.id}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          <HeroCurtain showCurtain={showCurtain} />
          <ShoeTicker />
          <StatsBar />

          <section className="relative">
            <ShoeScrollCanvas shoe={shoe} />
            <ShoeTextOverlays shoe={shoe} />
          </section>

          <ShoeDetails shoe={shoe} />
          <UltraKlean shoe={shoe} />
          <BuyNow shoe={shoe} />

          {currentIndex < shoes.length - 1 ? (
            <NextShoeButton nextName={shoes[currentIndex + 1].name} onClick={() => setCurrentIndex((i) => i + 1)} />
          ) : null}
        </motion.div>
      </AnimatePresence>

      <ProductGrid />
      <BrandPills />
      <Locations />

      <motion.section {...sectionReveal} className="px-6 py-24 text-center">
        <h3 className="text-[clamp(56px,11vw,120px)] font-black leading-[0.9] tracking-[-1px] text-white">
          STOP OVERPAYING.
        </h3>
        <p className="mx-auto mt-5 max-w-[560px] text-sm leading-[1.9] tracking-[2px] text-white/40">
          Authentic pre-loved sneakers, imported and restored with our Ultra Klean process.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-[1px] bg-white px-9 py-3.5 text-xs font-bold tracking-[3px] text-black">
            SHOP NOW
          </button>
          <button className="rounded-[1px] border border-white px-9 py-3.5 text-xs font-bold tracking-[3px] text-white">
            VISIT STORES
          </button>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
