import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/Sections";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Como comprar",
  description:
    "Saiba como comprar suas toucas Srta. Toucas: escolha o modelo, chame no WhatsApp, combine os detalhes e receba em todo o Brasil.",
};

export default function ComoComprarPage() {
  return (
    <>
      <PageHero
        eyebrow="Como comprar"
        title="Simples e rápido, do seu jeito"
        lead="Você escolhe, a gente combina os detalhes e prepara sua touca com carinho. Enviamos para todo o Brasil."
      />
      <HowItWorks />
      <Faq />
    </>
  );
}
