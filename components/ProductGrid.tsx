"use client";

import { motion } from "framer-motion";

const products = [
  {
    brand: "Nike",
    name: "Air Max 95 OG",
    price: "PKR 8,500",
    badge: "GRADE A+",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
  },
  {
    brand: "Jordan",
    name: "Retro 1 High OG",
    price: "PKR 14,000",
    badge: "RARE FIND",
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&q=80"
  },
  {
    brand: "Timberland",
    name: "6-Inch Premium Boot",
    price: "PKR 6,200",
    badge: "LIKE NEW",
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80"
  },
  {
    brand: "New Balance",
    name: "550 White Green",
    price: "PKR 7,800",
    badge: "HOT",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80"
  },
  {
    brand: "Adidas",
    name: "Samba OG Black",
    price: "PKR 5,500",
    badge: "GRADE A",
    image: "https://images.unsplash.com/photo-1761972693261-57adf95011d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtYmElMjBvZyUyMGJsYWNrfGVufDB8fDB8fHww"
  },
  {
    brand: "HOKA",
    name: "Clifton 9 Runner",
    price: "PKR 9,200",
    badge: "DEADSTOCK",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
  }
];

export function ProductGrid() {
  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex items-end justify-between">
          <h3 className="text-[52px] font-black text-white">LATEST DROPS</h3>
          <button className="text-xs tracking-[3px] text-white/40 transition-colors hover:text-white">
            VIEW ALL
          </button>
        </div>
        <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {products.map((product) => (
            <motion.article
              key={product.name}
              whileHover={{ scale: 1.01, backgroundColor: "#111111" }}
              transition={{ duration: 0.3 }}
              className="group bg-[#0a0a0a] p-6"
            >
              {/* IMAGE */}
              <div className="relative mb-2 overflow-hidden bg-white/[0.03]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // fallback if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<div class="h-48 w-full flex items-center justify-center text-5xl">👟</div>`;
                    }
                  }}
                />
                {/* BADGE OVERLAY */}
                <span className="absolute right-3 top-3 rounded-[1px] border border-white/20 bg-black/60 px-2.5 py-1 text-[9px] uppercase tracking-[1px] text-white/80 backdrop-blur-sm">
                  {product.badge}
                </span>
              </div>

              {/* INFO */}
              <p className="mt-4 text-[9px] uppercase tracking-[3px] text-white/30">
                {product.brand}
              </p>
              <h4 className="mt-1 text-lg font-bold uppercase tracking-[1px] text-white">
                {product.name}
              </h4>
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <p className="text-xl font-bold text-white">{product.price}</p>
                <button className="rounded-[1px] border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[1px] text-white/60 transition-all hover:border-white/40 hover:text-white">
                  ADD TO CART
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}