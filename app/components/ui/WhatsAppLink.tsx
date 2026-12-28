import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/app/lib/whatsapp";

export default function WhatsAppLink({
  project,
  children = "Pedir orçamento pelo WhatsApp",
}: {
  project?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl(project)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-4 font-satoshi text-sm font-bold text-background shadow-[0_8px_36px_#f56a8430] transition hover:brightness-110 sm:px-6 sm:text-base"
    >
      <FaWhatsapp size={21} aria-hidden="true" />
      {children}
    </a>
  );
}
