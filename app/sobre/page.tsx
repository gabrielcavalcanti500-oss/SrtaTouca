import type { Metadata } from "next";
import { About, Features, QuoteBand } from "@/components/Sections";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Srta. Toucas: toucas para atendimento de saúde feitas com conforto, estilo e carinho para quem cuida.",
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a marca"
        title="Feita para quem cuida"
        lead="A Srta. Toucas nasceu para unir conforto, praticidade e estilo à rotina de quem vive o atendimento de saúde."
      />
      <About />
      <Features />
      <QuoteBand />
    </>
  );
}
