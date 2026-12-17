import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { CartDrawer } from "@/components/Cart";

export const metadata: Metadata = {
  title: {
    default: "Srta. Toucas | Toucas para atendimento de saúde",
    template: "%s | Srta. Toucas",
  },
  description:
    "Srta. Toucas — Toucas para atendimento de saúde com conforto, estilo e qualidade. Enviamos para todo o Brasil. Peça pelo WhatsApp.",
  openGraph: {
    title: "Srta. Toucas | Toucas para atendimento de saúde",
    description:
      "Toucas confortáveis e cheias de estilo para profissionais da saúde. Enviamos para todo o Brasil.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <CartProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
