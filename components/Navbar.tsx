"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

const links = ["NEW DROPS", "SNEAKERS", "FORMAL", "KIDS", "ABOUT"];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      className="fixed top-0 z-[100] w-full border-b bg-[#050505cc] backdrop-blur-xl"
      style={{
        borderColor: scrolled ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)"
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <div className="text-2xl font-black tracking-[4px] text-white">KHAZANAY</div>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <button
              key={link}
              className="text-[11px] font-bold tracking-[2px] text-white/50 transition-colors duration-300 hover:text-white"
            >
              {link}
            </button>
          ))}
        </div>
        <button className="rounded-[1px] border border-white/20 px-5 py-2 text-[11px] font-bold tracking-[2px] text-white transition-all duration-300 hover:bg-white hover:text-black">
          SHOP NOW
        </button>
      </div>
    </motion.nav>
  );
}
