import { cn } from "@/app/lib/utils";
import Link from "next/link";
import {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl text-center font-satoshi font-bold transition-[background-color,color,translate] duration-200 motion-safe:enabled:active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70";

  const variants = {
    primary:
      "bg-primary text-background hover:bg-[#ff859c] active:bg-[#eb607a]",
    secondary:
      "bg-white/10 text-white hover:bg-white/15 active:bg-white/20",
    subtle:
      "bg-primary/10 text-primary hover:bg-primary/20",
  };

  const sizes = {
    sm: "min-h-11 px-4 py-2.5 text-sm",
    md: "px-4 py-3.5 text-sm sm:px-6 sm:text-base",
    lg: "px-6 py-3 text-lg",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  // Link externo
  if (href?.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  if (href?.startsWith("#")) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }

  // Link interno (Next.js)
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  // Botão padrão
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
