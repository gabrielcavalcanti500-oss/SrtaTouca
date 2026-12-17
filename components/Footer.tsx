import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, waLink } from "./site-data";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link href="/" className="footer-brand-link" aria-label="Srta. Toucas - início">
              <Image
                src="/logo.jpg"
                alt="Srta. Toucas"
                width={140}
                height={140}
                className="footer-logo"
              />
            </Link>
            <p className="footer-tagline">
              Toucas para atendimento de saúde com conforto e estilo. Enviamos para todo o Brasil.
            </p>
          </div>
          <div className="footer-links">
            <Link href="/">Início</Link>
            <Link href="/modelos">Modelos</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/como-comprar">Como comprar</Link>
            <Link href="/contato">Contato</Link>
          </div>
          <div className="footer-social">
            <a
              className="social-link"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a9.93 9.93 0 0 0-8.48 15.18L2.5 21.5l4.43-1.01A9.93 9.93 0 1 0 12 2Z" stroke="currentColor" strokeWidth="1.5" /></svg>
            </a>
            <a
              className="social-link"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" /><circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" /></svg>
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} Srta. Toucas. Todos os direitos reservados.</p>
          <p className="footer-made">Feito com carinho. {WHATSAPP_DISPLAY}</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={waLink("Olá! Vim pelo site da Srta. Toucas.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2a9.93 9.93 0 0 0-8.48 15.18L2.5 21.5l4.43-1.01A9.93 9.93 0 1 0 12 2Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8.8 9.2c.2-.45.42-.46.62-.47h.53c.18 0 .47.07.72.55.25.47.86 1.67.94 1.79.08.12.13.27.02.44-.1.18-.16.29-.32.45-.16.16-.33.36-.48.48-.16.14-.33.29-.14.57.2.28.86 1.42 1.85 2.3 1.27 1.13 2.34 1.48 2.67 1.65.33.16.52.14.72-.09.2-.23.83-.97 1.05-1.3.22-.33.44-.28.75-.17.3.11 1.94.92 2.27 1.08.33.17.55.25.63.39.08.14.08.81-.2 1.59-.27.78-1.58 1.5-2.18 1.56-.56.06-1.09.25-3.66-.76-3.1-1.22-5.06-4.4-5.21-4.6-.15-.2-1.24-1.65-1.24-3.15 0-1.5.79-2.24 1.07-2.54Z" fill="currentColor" />
        </svg>
      </a>
    </>
  );
}
