"use client";

import { motion } from "framer-motion";
import { easeOut } from "@/app/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.88, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
