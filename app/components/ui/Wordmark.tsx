import Link from "next/link";

export default function Wordmark() {
  return (
    <Link href="/" aria-label="Kango Studio — Home" className="inline-flex items-baseline text-2xl leading-none tracking-[.1em]">
      <span className="font-satoshi font-medium">KAN</span>
      <span className="font-poppins font-bold text-primary">GO</span>
    </Link>
  );
}
