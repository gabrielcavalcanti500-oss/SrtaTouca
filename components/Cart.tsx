"use client";

import { useEffect } from "react";
import { useCart } from "./CartContext";
import { formatPrice } from "./cart-data";
import { waLink } from "./site-data";

export function CartButton() {
  const { totalItems, open } = useCart();

  return (
    <button
      type="button"
      className="cart-button"
      onClick={open}
      aria-label={`Abrir carrinho com ${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 5h2l2.2 10.2A2 2 0 0 0 10.15 17h7.5a2 2 0 0 0 1.95-1.55L21 9H7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10.5" cy="20" r="1.4" fill="currentColor" />
        <circle cx="18" cy="20" r="1.4" fill="currentColor" />
      </svg>
      {totalItems > 0 ? <span className="cart-count">{totalItems}</span> : null}
    </button>
  );
}

export function CartDrawer() {
  const { items, isOpen, close, remove, setQuantity, clear, totalItems } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.body.classList.add("cart-open");
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("cart-open");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  const hasUnpricedItem = items.some((item) => item.product.price === null);
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0,
  );

  const message = items.length
    ? [
        "Olá! Vim pelo site da Srta. Toucas e gostaria de pedir:",
        "",
        ...items.map(
          (item) =>
            `${item.quantity}x ${item.product.name} — ${item.product.category} — ${formatPrice(item.product.price)}`,
        ),
        "",
        hasUnpricedItem
          ? "Total: a combinar (itens sob consulta)."
          : `Total: ${formatPrice(totalPrice)}.`,
        "",
        "Pode me enviar as estampas disponíveis e combinar o envio?",
      ].join("\n")
    : "Olá! Vim pelo site da Srta. Toucas e gostaria de ver os modelos disponíveis.";

  return (
    <>
      <div
        className={`cart-overlay${isOpen ? " open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer${isOpen ? " open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
        aria-label="Carrinho de compras"
      >
        <div className="cart-header">
          <h2>Seu carrinho</h2>
          <button type="button" className="cart-close" onClick={close} aria-label="Fechar carrinho">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">♡</span>
            <p>Seu carrinho está vazio.</p>
            <p className="cart-empty-hint">Escolha os modelos que você amou e envie tudo pelo WhatsApp.</p>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-item" key={item.product.id}>
                  <div className={`cart-thumb cart-thumb-${item.product.tone}`} aria-hidden="true">
                    ◡
                  </div>
                  <div className="cart-item-body">
                    <div className="cart-item-top">
                      <h3>{item.product.name}</h3>
                      <button type="button" onClick={() => remove(item.product.id)} aria-label={`Remover ${item.product.name}`}>
                        Remover
                      </button>
                    </div>
                    <p className="cart-item-category">
                      {item.product.category} · {formatPrice(item.product.price)}
                    </p>
                    <div className="cart-qty">
                      <button
                        type="button"
                        onClick={() => setQuantity(item.product.id, item.quantity - 1)}
                        aria-label={`Diminuir quantidade de ${item.product.name}`}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min="1"
                        max="99"
                        value={item.quantity}
                        onChange={(event) =>
                          setQuantity(item.product.id, Number(event.target.value) || 1)
                        }
                        aria-label={`Quantidade de ${item.product.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity(item.product.id, item.quantity + 1)}
                        aria-label={`Aumentar quantidade de ${item.product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-summary">
                <span>Total de itens</span>
                <strong>{totalItems}</strong>
              </div>
              <div className="cart-summary cart-summary-price">
                <span>Valor estimado</span>
                <strong className="cart-total-price">
                  {hasUnpricedItem ? "A combinar" : formatPrice(totalPrice)}
                </strong>
              </div>
              <p className="cart-note">
                As estampas e o envio são combinados direto pelo WhatsApp.
              </p>
              <a
                className="btn btn-primary cart-whatsapp"
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enviar pedido pelo WhatsApp
              </a>
              <button type="button" className="cart-clear" onClick={clear}>
                Limpar carrinho
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
