export const whatsappNumber = "5551999381964";

export function whatsappUrl(project = "meu projeto") {
  const message = `Olá, Kango! Gostaria de um orçamento para ${project}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
