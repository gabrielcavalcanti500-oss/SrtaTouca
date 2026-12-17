import Link from "next/link";
import { INSTAGRAM_URL, waLink } from "./site-data";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="hero-pattern" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Feitas para quem cuida</p>
          <h1 className="hero-title">Conforto e estilo <span className="hero-title-highlight">em cada plantão.</span></h1>
          <p className="hero-lead">
            Toucas para atendimento de saúde pensadas para o seu dia a dia: ajuste confortável, tecidos de qualidade e estampas que combinam com a sua personalidade.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={waLink("Olá! Vim pelo site da Srta. Toucas e gostaria de ver os modelos.")} target="_blank" rel="noopener noreferrer">
              Quero ver os modelos
            </a>
            <Link className="btn btn-outline" href="/modelos">Conhecer a coleção</Link>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars" aria-hidden="true">
              <span className="avatar" style={{ ["--av" as string]: "#dbece8" }}>♥</span>
              <span className="avatar" style={{ ["--av" as string]: "#f2e6df" }}>✦</span>
              <span className="avatar" style={{ ["--av" as string]: "#e8efe6" }}>+</span>
            </div>
            <p className="trust-text">Feitas com carinho para <strong>profissionais da saúde</strong> · Toucas a partir de R$ 27,00 · Enviamos para todo o Brasil</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-top">
              <span className="pill pill-soft">Coleção</span>
              <span className="hero-card-brand">Srta. Toucas</span>
            </div>
            <div className="hero-illustration" aria-hidden="true">
              <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" className="cap-illust">
                <defs>
                  <pattern id="dots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.8" fill="#6f9f93" fillOpacity="0.35" /></pattern>
                  <pattern id="leaves" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 6c4 2 6 6 0 12-6-6-4-10 0-12Z" fill="#8fb3a2" fillOpacity="0.28" /></pattern>
                </defs>
                <circle cx="210" cy="210" r="170" fill="#f6f1ec" />
                <circle cx="210" cy="210" r="170" fill="none" stroke="#e6ddd6" strokeWidth="1.5" />
                <g transform="translate(70,175) rotate(-8)">
                  <path d="M20 70 C20 20 60 5 120 5 C180 5 220 25 220 70 L220 92 C220 102 210 110 198 110 L42 110 C30 110 20 102 20 92 Z" fill="url(#leaves)" />
                  <path d="M20 70 C20 20 60 5 120 5 C180 5 220 25 220 70 L220 92 C220 102 210 110 198 110 L42 110 C30 110 20 102 20 92 Z" fill="#c9ddd6" fillOpacity="0.55" stroke="#6f9f93" strokeWidth="2" />
                  <path d="M20 78 L220 78" stroke="#6f9f93" strokeWidth="2" />
                  <path d="M55 110 C70 132 100 142 120 142 C140 142 170 132 185 110" fill="none" stroke="#6f9f93" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g transform="translate(120,120) rotate(6)">
                  <path d="M20 70 C20 20 60 5 120 5 C180 5 220 25 220 70 L220 92 C220 102 210 110 198 110 L42 110 C30 110 20 102 20 92 Z" fill="url(#dots)" />
                  <path d="M20 70 C20 20 60 5 120 5 C180 5 220 25 220 70 L220 92 C220 102 210 110 198 110 L42 110 C30 110 20 102 20 92 Z" fill="#f3e7e3" fillOpacity="0.7" stroke="#c98b7b" strokeWidth="2.2" />
                  <path d="M20 78 L220 78" stroke="#c98b7b" strokeWidth="2.2" />
                  <path d="M55 110 C70 134 100 145 120 145 C140 145 170 134 185 110" fill="none" stroke="#c98b7b" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M108 10 C95 -5 75 -5 75 12 C75 28 95 30 112 18 Z" fill="#e8cfc8" stroke="#c98b7b" strokeWidth="1.8" />
                  <path d="M132 10 C145 -5 165 -5 165 12 C165 28 145 30 128 18 Z" fill="#e8cfc8" stroke="#c98b7b" strokeWidth="1.8" />
                  <ellipse cx="120" cy="14" rx="10" ry="8" fill="#f3e7e3" stroke="#c98b7b" strokeWidth="1.8" />
                </g>
                <g fill="#c98b7b">
                  <path d="M320 110l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" opacity=".7" />
                  <path d="M85 95l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".5" />
                  <path d="M330 290l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".45" />
                </g>
              </svg>
            </div>
            <div className="hero-card-bottom">
              <div className="hero-card-note"><span className="note-icon" aria-hidden="true">✓</span><span>Ajuste confortável para longas jornadas</span></div>
              <div className="hero-card-note"><span className="note-icon" aria-hidden="true">✓</span><span>Estampas lindas e variadas</span></div>
            </div>
          </div>
          <div className="floating-badge floating-badge-a"><span className="fb-icon" aria-hidden="true">♥</span><span>Feito com carinho</span></div>
          <div className="floating-badge floating-badge-b"><span className="fb-icon" aria-hidden="true">★</span><span>Enviamos para todo o Brasil</span></div>
        </div>
      </div>
      <a className="scroll-hint" href="#diferenciais" aria-label="Rolar para ver mais">
        <span>Role para ver mais</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </a>
    </section>
  );
}

const features = [
  { title: "Conforto o dia todo", text: "Ajuste pensado para longas jornadas, sem apertar e sem escorregar durante o atendimento.", icon: "✚" },
  { title: "Acabamento caprichado", text: "Costura bem-feita e materiais selecionados para uma peça bonita, resistente e durável.", icon: "★" },
  { title: "Estampas com personalidade", text: "Modelos variados para você expressar seu estilo mesmo no ambiente profissional.", icon: "✎" },
  { title: "Prática no dia a dia", text: "Fácil de vestir, de lavar e de levar — perfeita para a rotina de quem cuida.", icon: "✓" },
];

export function Features() {
  return (
    <section className="section section-soft" id="diferenciais">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true" />Por que escolher a Srta. Toucas<span className="eyebrow-line" aria-hidden="true" /></p>
          <h2 className="section-title">Pensada nos detalhes que <span className="text-accent">fazem diferença</span></h2>
          <p className="section-lead">Do tecido ao acabamento, cada touca é feita para acompanhar a sua rotina com conforto e personalidade.</p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <article className="feature-card" key={f.title}>
              <div className="feature-icon" aria-hidden="true">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const items = [
    "Enfermagem, odontologia, medicina e estética",
    "Quem passa horas em atendimento e precisa de conforto",
    "Quem ama unir praticidade e um toque de estilo",
    "Para presentear aquela profissional especial",
  ];
  return (
    <section className="section section-soft" id="para-quem">
      <div className="container audience-grid">
        <div className="audience-visual" aria-hidden="true">
          <div className="audience-mosaic">
            <div className="mosaic-tile mosaic-a"><span>◷</span><span>Plantões</span></div>
            <div className="mosaic-tile mosaic-b"><span>✚</span><span>Clínicas</span></div>
            <div className="mosaic-tile mosaic-c"><span>♥</span><span>Cuidados</span></div>
            <div className="mosaic-tile mosaic-d"><span>⚡</span><span>Rotina intensa</span></div>
            <div className="mosaic-center"><span className="mosaic-center-script">Srta.</span><span className="mosaic-center-main">Toucas</span></div>
          </div>
        </div>
        <div className="audience-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Feita para você</p>
          <h2 className="section-title">Para quem vive a rotina de <span className="text-accent">cuidar</span></h2>
          <p className="section-lead">As toucas da Srta. Toucas foram criadas para profissionais que não abrem mão de conforto e de se sentir bem no trabalho.</p>
          <ul className="check-list">
            {items.map((item) => (
              <li key={item}><span className="check-icon" aria-hidden="true">✓</span><span>{item}</span></li>
            ))}
          </ul>
          <a className="btn btn-primary" href={waLink("Olá! Quero encomendar uma touca da Srta. Toucas.")} target="_blank" rel="noopener noreferrer">Quero a minha</a>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { title: "Monte seu pedido", text: "Escolha a estampa que você amou, adicione ao carrinho e ajuste as quantidades." },
    { title: "Envie pelo WhatsApp", text: "Clique em “Enviar pedido pelo WhatsApp”. A gente responde com as estampas disponíveis e tira suas dúvidas." },
    { title: "Combine os detalhes", text: "Confirmamos o modelo, a estampa e o melhor jeito de entrega ou retirada para você." },
    { title: "Receba sua touca", text: "Preparamos seu pedido com capricho e enviamos para todo o Brasil, prontinho para o seu dia a dia." },
  ];
  return (
    <section className="section" id="como-comprar">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true" />Como comprar<span className="eyebrow-line" aria-hidden="true" /></p>
          <h2 className="section-title">Simples e rápido, <span className="text-accent">do seu jeito</span></h2>
          <p className="section-lead">Sem complicação: você escolhe, a gente combina os detalhes e prepara sua touca com carinho.</p>
        </div>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <article className="step-card" key={s.title}>
              <div className="step-num">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteBand() {
  return (
    <section className="quote-band">
      <div className="container quote-band-inner">
        <div className="quote-mark" aria-hidden="true">“</div>
        <blockquote className="quote-text">Mais do que um acessório, a touca faz parte da sua rotina de cuidado — com você e com quem você atende.</blockquote>
        <p className="quote-sign">— Srta. Toucas</p>
      </div>
    </section>
  );
}

const testimonials = [
  { text: "Confortável de verdade, não aperta e fica firme o plantão inteiro. As estampas são lindas!", role: "Profissional da saúde", avatar: "A" },
  { text: "O acabamento é muito caprichado e o tecido é ótimo. Já quero pedir outras estampas.", role: "Área da estética", avatar: "M" },
  { text: "Chegou direitinho e bem embalado. Dá pra ver o carinho em cada detalhe. Recomendo!", role: "Enfermagem", avatar: "J" },
];

export function Testimonials() {
  return (
    <section className="section" id="depoimentos">
      <div className="container">
        <div className="section-heading section-heading-center">
          <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true" />Quem usa, recomenda</p>
          <h2 className="section-title">Carinho que acompanha a <span className="text-accent">rotina</span></h2>
          <p className="section-lead">Profissionais da saúde que escolheram a Srta. Toucas para deixar o dia a dia mais confortável e bonito.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.avatar}>
              <div className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <p className="testimonial-text">“{t.text}”</p>
              <div className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">{t.avatar}</span>
                <div className="testimonial-meta">
                  <span className="testimonial-name">Cliente Srta. Toucas</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="testimonials-note">* Depoimentos ilustrativos — substitua pelos feedbacks reais das suas clientes quando quiser.</p>
      </div>
    </section>
  );
}

export function InstagramSection() {
  const tiles = ["Estampas", "Novidades", "Bastidores", "Feito com carinho"];
  return (
    <section className="section section-soft" id="instagram">
      <div className="container instagram-cta">
        <div className="instagram-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Acompanhe no Instagram</p>
          <h2 className="section-title">Veja as novidades da <span className="text-accent">@srta.toucas</span></h2>
          <p className="section-lead">Acompanhe lançamentos, estampas disponíveis e os bastidores da Srta. Toucas por lá.</p>
          <a className="btn btn-primary" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Seguir no Instagram</a>
        </div>
        <div className="instagram-card" aria-hidden="true">
          <div className="insta-handle">
            <span className="insta-handle-icon">◎</span>
            <div><div className="insta-handle-name">Srta. Toucas</div><div className="insta-handle-sub">@srta.toucas</div></div>
          </div>
          <div className="insta-grid">
            {tiles.map((t, i) => <div className={`insta-tile insta-tile-${i + 1}`} key={t}><span>{t}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="section cta-section" id="contato">
      <div className="container cta-box">
        <div className="cta-copy">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Vamos conversar?</p>
          <h2 className="section-title">Pronta para deixar sua rotina <span className="text-accent">mais leve?</span></h2>
          <p className="section-lead">Escolha sua touca favorita e fale com a gente. Será um prazer te atender.</p>
          <div className="cta-actions">
            <a className="btn btn-primary" href={waLink("Olá! Vim pelo site da Srta. Toucas e gostaria de fazer um pedido.")} target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </a>
          </div>
          <p className="cta-hint">Atendimento pelo WhatsApp. Enviamos para todo o Brasil.</p>
        </div>
        <div className="cta-aside" aria-hidden="true">
          <div className="contact-card">
            <div className="contact-card-header"><span className="contact-card-badge">Srta. Toucas</span></div>
            <ul className="contact-list">
              <li className="contact-item"><span className="contact-icon" aria-hidden="true">✆</span><span className="contact-text"><span className="contact-label">WhatsApp</span><a className="contact-value contact-link" href={waLink("Olá! Vim pelo site da Srta. Toucas.")} target="_blank" rel="noopener noreferrer">(81) 98656-5934</a></span></li>
              <li className="contact-item"><span className="contact-icon" aria-hidden="true">◎</span><span className="contact-text"><span className="contact-label">Instagram</span><a className="contact-value contact-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@srta.toucas</a></span></li>
              <li className="contact-item"><span className="contact-icon" aria-hidden="true">♥</span><span className="contact-text"><span className="contact-label">Atendimento</span><span className="contact-value">Sob encomenda</span></span></li>
              <li className="contact-item"><span className="contact-icon" aria-hidden="true">▣</span><span className="contact-text"><span className="contact-label">Envio</span><span className="contact-value">Para todo o Brasil</span></span></li>
            </ul>
            <div className="contact-card-note"><span className="heart" aria-hidden="true">♥</span>Feito com carinho para quem cuida.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
