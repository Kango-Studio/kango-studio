"use client";

import { reveal } from "@/app/lib/motion";
import { motion } from "framer-motion";

export default function Reveal({ children, index = 0 }: {
  children: React.ReactNode;
  index?: number;
}) {
  return <motion.div {...reveal(index)}>{children}</motion.div>;
}
