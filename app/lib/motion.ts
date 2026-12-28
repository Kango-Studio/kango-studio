export const easeOut = [0.23, 1, 0.32, 1] as const;

// Start just before the section enters the viewport. Keep server HTML readable.
export function reveal(index = 0) {
  return {
    initial: { opacity: 0.65, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px 48px 0px" },
    transition: { duration: 0.34, ease: easeOut, delay: Math.min(index, 3) * 0.04 },
  } as const;
}
