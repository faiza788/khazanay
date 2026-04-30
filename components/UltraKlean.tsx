"use client";

import { motion } from "framer-motion";
import { Plane, ScanSearch, Sparkles, PackageCheck } from "lucide-react";
import type { Shoe } from "@/data/shoes";

const steps = [
  { icon: Plane, label: "IMPORTED", desc: "Directly from USA & Europe" },
  { icon: ScanSearch, label: "INSPECTED", desc: "12-point quality check" },
  { icon: Sparkles, label: "ULTRA KLEAN", desc: "130°C steam + UV rays" },
  { icon: PackageCheck, label: "DELIVERED", desc: "Cash on delivery, PK-wide" }
];

export function UltraKlean({ shoe }: { shoe: Shoe }) {
  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent)] px-6 py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <h3 className="text-center text-[clamp(48px,8vw,96px)] font-black uppercase text-transparent [WebkitTextStroke:1px_rgba(255,255,255,0.2)]">
          {shoe.cleanSection.title}
        </h3>
        <p className="mx-auto mt-6 max-w-[600px] text-center text-sm leading-[1.9] text-white/45">
          {shoe.cleanSection.description}
        </p>
        <div className="mt-12 grid gap-px border border-white/[0.06] md:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="group flex flex-col items-center gap-4 border-white/[0.06] bg-[#0a0a0a] p-10 text-center transition-colors duration-300 hover:bg-white/[0.03]"
              >
                {/* Icon circle */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/[0.08]">
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-white/60 transition-colors duration-300 group-hover:text-white/90"
                  />
                </div>
                {/* Label */}
                <p className="text-xs font-bold tracking-[3px] text-white/70 transition-colors duration-300 group-hover:text-white">
                  {step.label}
                </p>
                {/* Description */}
                <p className="text-[11px] leading-relaxed tracking-[0.5px] text-white/30">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}