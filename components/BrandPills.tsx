"use client";

import { motion } from "framer-motion";

const brands = [
  "Nike",
  "Adidas",
  "Jordan",
  "HOKA",
  "Allbirds",
  "ASICS",
  "Brooks",
  "New Balance",
  "Skechers",
  "Reebok",
  "Puma",
  "Vans",
  "Converse",
  "Timberland",
  "Under Armour",
  "Salomon"
];

export function BrandPills() {
  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-[1000px] text-center">
        <h3 className="mb-8 text-5xl font-black text-white">100+ BRANDS AVAILABLE</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {brands.map((brand) => (
            <button
              key={brand}
              className="rounded-[1px] border border-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[3px] text-white/25 transition-all duration-300 hover:border-white/30 hover:text-white/70"
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
