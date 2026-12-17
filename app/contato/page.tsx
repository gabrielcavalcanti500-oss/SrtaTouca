import type { Metadata } from "next";
import { ContactCta, InstagramSection } from "@/components/Sections";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Srta. Toucas pelo WhatsApp ou Instagram. Enviamos toucas para todo o Brasil.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Vamos conversar?"
        lead="Escolha sua touca favorita e fale com a gente. Atendimento pelo WhatsApp e envio para todo o Brasil."
      />
      <ContactCta />
      <InstagramSection />
    </>
  );
}
