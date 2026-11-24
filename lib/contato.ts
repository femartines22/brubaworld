/**
 * Contatos oficiais do brubaworld.
 * Para trocar o número do WhatsApp, mude só a constante abaixo.
 */

export const WHATSAPP_NUMERO = "5511972792882";

export const EMAIL_CONTATO = "brubaworld@gmail.com";

// Página de links do Instagram da Bruba (substitui o Linktree).
export const LINKS_URL = "https://www.instagram.com/brubaworld/links/";

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
