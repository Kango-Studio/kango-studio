"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveRoute } from "@/app/lib/navigation";

type NavigationLinkProps = {
  href: string;
  label: string;
  placement: "desktop" | "mobile" | "footer";
  onClick?: () => void;
};

export default function NavigationLink({ href, label, placement, onClick }: NavigationLinkProps) {
  const pathname = usePathname();
  const active = isActiveRoute(pathname, href);
  const className = placement === "footer"
    ? "flex w-fit items-center gap-1 font-satoshi font-medium transition-colors hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline underline-offset-4"
    : "relative flex w-fit items-center gap-1 py-2 transition-colors hover:text-primary aria-[current=page]:text-primary";

  if (href.startsWith("https:")) {
    return (
      <a className={className} href={href} onClick={onClick} target="_blank" rel="noopener noreferrer">
        {label} <ArrowUpRight size={14} aria-hidden="true" />
        <span className="sr-only"> (WhatsApp, nova aba)</span>
      </a>
    );
  }
  return (
    <Link className={className} href={href} onClick={onClick} aria-current={active ? "page" : undefined}>
      {label}
      {active && placement !== "footer" && (
        <motion.span
          aria-hidden="true"
          layoutId={`${placement}-active-route`}
          className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
          transition={{ duration: 0.22, ease: "easeOut" }}
        />
      )}
    </Link>
  );
}
