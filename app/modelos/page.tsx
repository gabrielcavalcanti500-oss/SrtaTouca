import type { Metadata } from "next";
import { ModelsCatalog } from "@/components/ModelsCatalog";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Modelos",
  description:
    "Conheça os modelos de toucas da Srta. Toucas para profissionais da saúde. Enviamos para todo o Brasil.",
};

export default function ModelosPage() {
  return (
    <>
      <PageHero
        eyebrow="Coleção"
        title="Modelos para cada estilo"
        lead="Conheça os modelos da Srta. Toucas. As estampas e os valores são atualizados conforme a disponibilidade — fale com a gente para ver as opções do momento."
      />
      <ModelsCatalog showFaq />
    </>
  );
}
