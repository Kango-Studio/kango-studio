import { pageMetadata } from "@/app/lib/seo";
export const metadata = pageMetadata(
  "/privacidade",
  "Política de privacidade",
  "Saiba quais dados a Kango Studio coleta, como eles são usados e como solicitar a correção ou exclusão das suas informações.",
);

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
