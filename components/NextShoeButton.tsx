"use client";

import { motion } from "framer-motion";

interface NextShoeButtonProps {
  nextName: string;
  onClick: () => void;
}

export function NextShoeButton({ nextName, onClick }: NextShoeButtonProps) {
  return (
    <motion.button
      whileHover="hover"
      onClick={onClick}
      className="flex h-[120px] w-full items-center justify-center border-y border-white/10 bg-white/[0.03] text-[32px] font-black tracking-[2px] text-white transition-colors duration-300 hover:bg-white/[0.06]"
    >
      <span className="mr-3">NEXT DROP →</span>
      <span>{nextName.toUpperCase()}</span>
      <motion.span
        variants={{ hover: { x: 8 } }}
        transition={{ duration: 0.3 }}
        className="ml-3 inline-block"
      >
        →
      </motion.span>
    </motion.button>
  );
}
