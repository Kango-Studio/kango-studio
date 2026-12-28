import { cn } from "@/app/lib/utils";
import type { ReactNode } from "react";

export default function SectionHeading({ children, eyebrow, className }: {
  children: ReactNode;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <div className={cn("text-center", className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-satoshi text-section font-bold text-balance">{children}</h2>
    </div>
  );
}
