"use client";

import { useState } from "react";
import { waLink } from "./site-data";

const faqs = [
  {
    q: "Quais modelos de touca vocês têm?",
    a: "Trabalhamos com estampas temáticas como Mickey, Minnie, Disney, Princesas, Toy Story, Snoopy e Ursinho Pooh. As opções variam conforme a disponibilidade — entre em contato para conhecer as novidades.",
  },
  {
    q: "Qual é o valor das toucas?",
    a: "As toucas avulsas custam R$ 27,00 cada uma. Kits e pedidos para equipes são combinados direto pelo WhatsApp.",
  },
  {
    q: "As toucas servem em qualquer tamanho de cabelo?",
    a: "Nossas toucas possuem ajuste confortável que se adapta bem a diferentes volumes de cabelo. Se você tiver uma necessidade específica, nos avise no pedido que te orientamos.",
  },
  {
    q: "Como faço para encomendar?",
    a: "Escolha os modelos, adicione ao carrinho e clique em “Enviar pedido pelo WhatsApp”. Se preferir, dá para pedir só um modelo pelo botão “Pedir só este”. Depois a gente mostra as estampas disponíveis, valores e formas de entrega.",
  },
  {
    q: "Vocês enviam para todo o Brasil?",
    a: "Sim! Enviamos para todo o Brasil. Ao chamar no WhatsApp, combinamos a melhor opção de envio para a sua região.",
  },
  {
    q: "Vocês fazem sob encomenda ou para equipes?",
    a: "Sim! Podemos combinar pedidos personalizados e quantidades maiores para equipes. Fale com a gente pelo WhatsApp para montarmos a opção ideal para você.",
  },
  {
    q: "Como cuidar da minha touca?",
    a: "Recomendamos lavar à mão ou no ciclo delicado, com sabão neutro, e secar à sombra. Assim sua touca se mantém bonita e firme por muito mais tempo.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section section-soft" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Dúvidas frequentes</p>
          <h2 className="section-title">Ficou com alguma <span className="text-accent">dúvida?</span></h2>
          <p className="section-lead">
            Reunimos as perguntas mais comuns. Se não encontrar a sua, é só chamar no WhatsApp.
          </p>
          <a
            className="btn btn-outline"
            href={waLink("Olá! Tenho uma dúvida sobre as toucas.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tirar uma dúvida
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => (
            <details
              className="faq-item"
              key={item.q}
              open={openIndex === index}
              onToggle={(event) => {
                if (event.currentTarget.open) setOpenIndex(index);
              }}
            >
              <summary className="faq-question">
                <span>{item.q}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-answer"><p>{item.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
