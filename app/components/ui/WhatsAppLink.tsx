import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/app/lib/whatsapp";
import Button from "./Button";

export default function WhatsAppLink({
  project,
  children = "Pedir orçamento pelo WhatsApp",
  compact = false,
  className,
  onClick,
}: {
  project?: string;
  children?: React.ReactNode;
  compact?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Button
      href={whatsappUrl(project)}
      size={compact ? "sm" : "md"}
      className={className}
      onClick={onClick}
    >
      <FaWhatsapp size={compact ? 18 : 21} className="shrink-0" aria-hidden="true" />
      {children}
    </Button>
  );
}
