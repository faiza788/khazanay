"use client";

import { motion } from "framer-motion";

const locations = [
  { city: "KARACHI", area: "Zamzama DHA Phase 5" },
  { city: "KARACHI", area: "Khayaban-E-Badar Phase V DHA" },
  { city: "LAHORE", area: "AD Mall Gulberg II near MM Alam Rd" },
  { city: "ISLAMABAD", area: "Plot 225 Street 6 I-9/2" }
];

export function Locations() {
  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <h3 className="mb-8 text-5xl font-black text-white">FOUR CITIES. ONE MISSION.</h3>
        <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-4">
          {locations.map((location) => (
            <article
              key={`${location.city}-${location.area}`}
              className="bg-[#0a0a0a] p-8 transition-colors duration-300 hover:bg-[#111111]"
            >
              <h4 className="text-[22px] font-black uppercase text-white">{location.city}</h4>
              <p className="mt-2 text-[11px] leading-[1.7] tracking-[1px] text-white/30">{location.area}</p>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
