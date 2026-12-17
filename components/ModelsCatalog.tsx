"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "./CartContext";
import {
  categories,
  formatPrice,
  products,
  type Category,
  type Product,
} from "./cart-data";
import { Faq } from "./Faq";
import { waLink } from "./site-data";

function CapIllustration({ tone }: { tone: Product["tone"] }) {
  const fills: Record<Product["tone"], { bg: string; stroke: string; accent: string }> = {
    sage: { bg: "#d7e8e3", stroke: "#6f9f93", accent: "#6f9f93" },
    rose: { bg: "#f4e6e2", stroke: "#c98b7b", accent: "#c98b7b" },
    lilac: { bg: "#e8e3f0", stroke: "#8f82ad", accent: "#8f82ad" },
    sand: { bg: "#efe9df", stroke: "#a89b7a", accent: "#a89b7a" },
  };
  const c = fills[tone];
  return (
    <svg viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="140" cy="170" rx="95" ry="18" fill="#000" fillOpacity=".06" />
      <g transform="translate(30,30)">
        <path d="M20 70 C20 22 58 6 110 6 C162 6 200 26 200 70 L200 90 C200 100 190 108 178 108 L42 108 C30 108 20 100 20 90 Z" fill={c.bg} fillOpacity=".8" stroke={c.stroke} strokeWidth="2.2" />
        <path d="M20 78 L200 78" stroke={c.stroke} strokeWidth="2.2" />
        <path d="M55 108 C70 130 95 140 110 140 C125 140 150 130 165 108" fill="none" stroke={c.stroke} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="80" cy="46" r="4" fill={c.accent} fillOpacity=".35" />
        <circle cx="140" cy="40" r="3" fill={c.accent} fillOpacity=".35" />
      </g>
    </svg>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const images = product.images ?? [];
  const activeSrc = images[activeImage];

  return (
    <article className="product-card">
      <div className={`product-media product-media-${product.tone}`}>
        {activeSrc ? (
          <div className="product-photo">
            <Image
              src={activeSrc}
              alt={`Foto da ${product.name}`}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1180px) 50vw, 25vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          <div className="product-illustration" aria-hidden="true">
            <CapIllustration tone={product.tone} />
          </div>
        )}

        {images.length > 1 ? (
          <div className="product-photo-thumbs" aria-label={`Fotos de ${product.name}`}>
            {images.map((src, index) => (
              <button
                type="button"
                key={src}
                className={`product-photo-thumb${index === activeImage ? " active" : ""}`}
                onClick={() => setActiveImage(index)}
                aria-label={`Ver foto ${index + 1} de ${product.name}`}
                aria-pressed={index === activeImage}
              >
                <Image src={src} alt="" fill sizes="50px" style={{ objectFit: "cover" }} />
              </button>
            ))}
          </div>
        ) : null}

        <span className="product-tag">{product.tag}</span>
        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-body">
        <div className="product-name-row">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-desc">{product.description}</p>
        <div className="product-meta">
          {product.meta.map((m) => <span className="meta-chip" key={m}>{m}</span>)}
        </div>
        <div className="product-actions">
          <button type="button" className="btn-product" onClick={() => add(product)}>
            Adicionar ao carrinho
          </button>
          <a
            className="btn-product btn-product-quiet"
            href={waLink(`Olá! Gostaria de pedir a ${product.name} da Srta. Toucas (${formatPrice(product.price)}).`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir só este
          </a>
        </div>
      </div>
    </article>
  );
}

type Filter = "Todos" | Category;

export function ModelsCatalog({ showFaq = false }: { showFaq?: boolean }) {
  const [filter, setFilter] = useState<Filter>("Todos");

  const filtered = useMemo(
    () => (filter === "Todos" ? products : products.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      <section className="section" id="modelos">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Nossos modelos</p>
              <h2 className="section-title">Uma touca para cada <span className="text-accent">estilo</span></h2>
              <p className="section-lead">Monte seu pedido com quantas estampas quiser. Escolha seus favoritos e enviamos tudo pelo WhatsApp.</p>
            </div>
            <div className="section-heading-actions">
              <a className="btn btn-outline" href="/assets/catalogo-srta-toucas.pdf" target="_blank" rel="noopener noreferrer">Ver catálogo (PDF)</a>
            </div>
          </div>

          {categories.length > 1 ? (
            <div className="catalog-filters" role="group" aria-label="Filtrar modelos por categoria">
              {(["Todos", ...categories] as Filter[]).map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`catalog-filter${filter === item ? " active" : ""}`}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  <span className="filter-count">
                    {item === "Todos"
                      ? products.length
                      : products.filter((p) => p.category === item).length}
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          <div className="catalog-grid">
            {filtered.map((p) => <ProductCard product={p} key={p.id} />)}
          </div>

          <div className="catalog-note">
            <div className="catalog-note-icon" aria-hidden="true">⏱</div>
            <p><strong>Quer ver as estampas disponíveis agora?</strong> O catálogo completo está em constante atualização. <a className="inline-link" href={waLink("Olá! Gostaria de ver as estampas disponíveis da Srta. Toucas.")} target="_blank" rel="noopener noreferrer">Chama a gente no WhatsApp</a> e receba as opções.</p>
          </div>
        </div>
      </section>
      {showFaq ? <Faq /> : null}
    </>
  );
}
