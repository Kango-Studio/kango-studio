import { partnershipUrl } from "./whatsapp";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: partnershipUrl, label: "Parceiros" },
  { href: "/contato", label: "Contato" },
];

export function isActiveRoute(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}
