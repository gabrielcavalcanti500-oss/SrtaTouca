"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartContext";
import { formatPrice, products, type Product } from "./cart-data";
import { waLink } from "./site-data";

const featuredIds = ["mickey", "princesas", "toy-story"];
const featured = featuredIds
  .map((id) => products.find((p) => p.id === id))
  .filter((p): p is Product => Boolean(p));

export function FeaturedModels() {
  const { add } = useCart();

  return (
    <section className="section featured-section" id="destaques">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Estampas favoritas</p>
            <h2 className="section-title">Um gostinho da <span className="text-accent">coleção</span></h2>
            <p className="section-lead">
              Algumas estampas que fazem sucesso por aqui. Escolha suas favoritas e monte o pedido do seu jeito.
            </p>
          </div>
          <div className="section-heading-actions">
            <Link className="btn btn-outline" href="/modelos">Ver todos os modelos</Link>
          </div>
        </div>

        <div className="featured-grid">
          {featured.map((product) => {
            const image = product.images?.[0];

            return (
              <article className="featured-card" key={product.id}>
                <div className="featured-media">
                  {image ? (
                    <Image
                      src={image}
                      alt={`Foto da ${product.name}`}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1180px) 50vw, 33vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : null}
                  <span className="featured-price">{formatPrice(product.price)}</span>
                </div>
                <div className="featured-body">
                  <h3>{product.name}</h3>
                  <p>Escolha esta estampa e monte seu pedido pelo WhatsApp.</p>
                  <div className="featured-actions">
                    <button
                      type="button"
                      className="btn btn-small btn-primary"
                      onClick={() => add(product)}
                    >
                      Adicionar ao carrinho
                    </button>
                    <a
                      className="featured-direct"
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
          })}
        </div>

        <p className="featured-note">
          Quer ver todas as estampas? <Link href="/modelos">Acesse o catálogo completo</Link>.
        </p>
      </div>
    </section>
  );
}
