export const whatsappNumber = "5551999381964";

function conversation(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const partnershipUrl = conversation(
  "Olá, Kango! Gostaria de conhecer as modalidades de parceria para desenvolvimento sob demanda e white label."
);

export function whatsappUrl(project = "meu projeto") {
  return conversation(`Olá, Kango! Gostaria de um orçamento para ${project}.`);
}
