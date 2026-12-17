export const WHATSAPP_NUMBER = "5581986565934";
export const WHATSAPP_DISPLAY = "(81) 98656-5934";
export const INSTAGRAM_URL =
  "https://www.instagram.com/srta.toucas?bqrl=MWMyanZrd3N0emFxMg%3D%3D&utm_source=qr";

export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Início", page: "home" },
  { href: "/modelos", label: "Modelos", page: "modelos" },
  { href: "/sobre", label: "Sobre", page: "sobre" },
  { href: "/como-comprar", label: "Como comprar", page: "como-comprar" },
  { href: "/contato", label: "Contato", page: "contato" },
] as const;
