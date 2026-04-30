"use client";

import { motion } from "framer-motion";
import type { Shoe } from "@/data/shoes";

// Map shoe id to real image URL
const shoeImages: Record<string, string> = {
  airmax: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHNob2VzfGVufDB8fDB8fHww",
  jordan1: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80",
  newbalance: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
};

export function ShoeDetails({ shoe }: { shoe: Shoe }) {
  const imageUrl = shoeImages[shoe.id];

  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-6 py-24"
    >
      <div className="mx-auto grid w-full max-w-[1000px] gap-10 md:grid-cols-2">
        {/* LEFT — TEXT */}
        <div>
          <h3 className="text-[clamp(40px,6vw,72px)] font-black leading-[0.95] text-white">
            {shoe.detailsSection.title}
          </h3>
          <p className="mt-6 text-sm leading-[1.9] text-white/50">
            {shoe.detailsSection.description}
          </p>
        </div>

        {/* RIGHT — IMAGE */}
        <div className="group relative aspect-square overflow-hidden rounded-[4px] border border-white/10 bg-white/[0.03]">
          {imageUrl ? (
            <>
              <img
                src={imageUrl}
                alt={shoe.detailsSection.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="flex h-full w-full items-center justify-center text-xs tracking-[2px] text-white/40">${shoe.detailsSection.imageAlt}</div>`;
                  }
                }}
              />
              {/* subtle gradient overlay on image */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              {/* grade badge */}
              <div className="absolute bottom-4 left-4 rounded-[1px] border border-white/20 bg-black/60 px-3 py-1.5 text-[10px] uppercase tracking-[2px] text-white/80 backdrop-blur-sm">
                {shoe.gradeBadge}
              </div>
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs tracking-[2px] text-white/40">
              {shoe.detailsSection.imageAlt}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}