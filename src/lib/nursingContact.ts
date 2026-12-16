export type NursingContact = { name: string; city: string; location: string; need: string; message: string };

export function nursingContactUrl(data: NursingContact) {
  const message = ["Olá, Aegis Care! Gostaria de solicitar atendimento.", `Nome: ${data.name.trim()}`, `Cidade e bairro: ${data.city.trim()}`, `Local do atendimento: ${data.location}`, `Necessidade: ${data.need}`, data.message.trim() ? `Mensagem: ${data.message.trim()}` : ""].filter(Boolean).join("\n");
  return `https://wa.me/5511920067183?text=${encodeURIComponent(message)}`;
}