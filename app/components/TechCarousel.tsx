"use client";

import { reveal } from "@/app/lib/motion";
import Marquee from "react-fast-marquee";
import {
  FaReact,
  FaGithub,
  FaFigma,
  FaJs,
} from "react-icons/fa";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTailwindcss, SiTypescript } from "react-icons/si";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function TechCarousel() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const reduceMotion = useReducedMotion();
  const icons = [
    { icon: <FaReact />, color: "#61DAFB", name: "React" },
    { icon: <TbBrandNextjs />, color: "#fff", name: "Next.js" },
    { icon: <SiTailwindcss />, color: "#38BDF8", name: "Tailwind" },
    { icon: <SiTypescript />, color: "#3178C6", name: "TypeScript" },
    { icon: <FaJs />, color: "#F7DF1E", name: "JavaScript" },
    { icon: <FaGithub />, color: "#fff", name: "GitHub" },
    { icon: <FaFigma />, color: "#A259FF", name: "Figma" },
  ];

  return (
    <motion.section
      ref={section}
      {...reveal()}
      className="w-full py-12 relative overflow-hidden"
    >

      <div className="relative max-w-[1100px] w-full mx-auto px-4 z-10">
        <h2 className="text-center text-lg md:text-xl font-poppins text-light mb-6 uppercase tracking-widest">
          Tecnologias que usamos
        </h2>

        <div className="flex flex-wrap justify-center gap-6 motion-safe:hidden">
          {icons.map(({ icon, name, color }) => (
            <div key={name} className="flex flex-col items-center gap-2 text-xs">
              <span className="text-4xl" style={{ color }}>{icon}</span>
              {name}
            </div>
          ))}
        </div>
        <div className="motion-reduce:hidden">
          <Marquee
            play={inView && !reduceMotion}
            speed={45}
            gradient={false}
            pauseOnHover
            className="overflow-hidden h-24"
          >
            <div className="flex items-center">
              {[...icons, ...icons].map(({ icon, color, name }, index) => (
                <div
                  key={index}
                  className="mx-6 flex flex-col items-center text-center transform transition-transform duration-300 hover:scale-110"
                >
                  <div
                    className="text-4xl md:text-5xl"
                    style={{ color }}
                    title={name}
                  >
                    {icon}
                  </div>
                  <span className="text-xs mt-2 text-light font-poppins opacity-70">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </Marquee>
        </div>
      </div>
    </motion.section>
  );
}
