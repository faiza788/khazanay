"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Shoe } from "@/data/shoes";

interface ShoeTextOverlaysProps {
  shoe: Shoe;
}

export function ShoeTextOverlays({ shoe }: ShoeTextOverlaysProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const opacities = [
    useTransform(scrollYProgress, [0.05, 0.12, 0.22], [0, 1, 0]),
    useTransform(scrollYProgress, [0.25, 0.32, 0.42], [0, 1, 0]),
    useTransform(scrollYProgress, [0.45, 0.52, 0.62], [0, 1, 0]),
    useTransform(scrollYProgress, [0.65, 0.72, 0.82], [0, 1, 0])
  ];

  const sections = [shoe.section1, shoe.section2, shoe.section3, shoe.section4];

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20 h-[380vh]">
      <div className="sticky top-0 h-screen">
        {sections.map((section, idx) => (
          <motion.div
            key={section.title}
            style={{ opacity: opacities[idx] }}
            className="pointer-events-none absolute bottom-[15%] left-[8%] max-w-[600px]"
          >
            <p className="mb-4 text-[10px] uppercase tracking-[5px] text-white/30">
              SECTION {String(idx + 1).padStart(2, "0")}
            </p>
            <h2 className="text-[72px] font-black uppercase leading-[0.9] tracking-[-1px] text-white">
              {section.title}
            </h2>
            {section.subtitle ? (
              <p className="mt-4 max-w-[480px] text-sm leading-[1.9] text-white/50">{section.subtitle}</p>
            ) : null}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
