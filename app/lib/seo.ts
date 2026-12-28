import type { Metadata } from "next";
import { services } from "./services";
import { whatsappNumber } from "./whatsapp";

export const siteUrl = "https://kangostudio.com";

export function pageMetadata(path: string, subject: string, description: string): Metadata {
  const title = `${subject} | Kango Studio`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: "Kango Studio", type: "website", locale: "pt_BR",
    },
    twitter: { card: "summary", title, description },
  };
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kango Studio",
  url: siteUrl,
  logo: `${siteUrl}/kango-icon.png`,
  telephone: `+${whatsappNumber}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de desenvolvimento",
    itemListElement: services.map(({ title, description }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: title, description, url: `${siteUrl}/servicos` },
    })),
  },
};
