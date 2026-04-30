"use client";

import { motion } from "framer-motion";
import type { Shoe } from "@/data/shoes";

const shoeImages: Record<string, string> = {
  airmax: "/images/shoe.png",
  jordan1: "/images/shoe.png",
  newbalance: "/images/shoe.png",
};

export function BuyNow({ shoe }: { shoe: Shoe }) {
  const imageUrl = shoeImages[shoe.id];

  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-6 py-24"
    >
      <div className="mx-auto grid w-full max-w-[1100px] items-center gap-12 md:grid-cols-[1fr_1fr]">

        {/* LEFT — PRICING DETAILS */}
        <div>
          <span className="inline-block rounded-[1px] border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[3px] text-white/50">
            {shoe.gradeBadge}
          </span>

          <p className="mt-4 text-[clamp(56px,8vw,80px)] font-black leading-none text-white">
            {shoe.buySection.price}
          </p>
          <p className="mt-2 text-sm text-white/30">{shoe.buySection.unit}</p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/[0.06] py-6">
            {shoe.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-black text-white">{stat.val}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[3px] text-white/30">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {shoe.buySection.processParams.map((item) => (
              <span
                key={item}
                className="rounded-[1px] border border-white/10 px-4 py-2 text-[10px] uppercase tracking-[2px] text-white/65"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-6 text-xs leading-[1.8] text-white/35">
            {shoe.buySection.deliveryPromise}
          </p>
          <p className="mt-2 text-xs leading-[1.8] text-white/35">
            {shoe.buySection.returnPolicy}
          </p>

          <motion.button
            whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.88)" }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 w-full rounded-[1px] bg-white py-5 text-sm font-black tracking-[3px] text-black"
          >
            ADD TO CART — {shoe.price}
          </motion.button>
        </div>

        {/* RIGHT — SHOE IMAGE */}
        <div className="group relative flex min-h-[500px] items-center justify-center">
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-white/[0.03] blur-[60px]" />

          {/* Orbit rings */}
          <div className="absolute h-[340px] w-[340px] rounded-full border border-white/[0.04]" />
          <div className="absolute h-[240px] w-[240px] rounded-full border border-white/[0.06]" />

          {/* Floating shoe */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex w-full items-center justify-center"
          >
            <img
              src={imageUrl}
              alt={shoe.name}
              className="h-auto w-full max-w-[600px] object-contain drop-shadow-[0_30px_80px_rgba(255,255,255,0.12)] transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
            />
          </motion.div>

          {/* Shadow */}
          <div className="absolute bottom-4 h-6 w-40 rounded-full bg-black/50 blur-xl" />
        </div>

      </div>
    </motion.section>
  );
}