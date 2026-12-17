"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CartButton } from "./Cart";
import { navLinks, waLink } from "./site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  const currentPage =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/modelos")
        ? "modelos"
        : pathname.startsWith("/sobre")
          ? "sobre"
          : pathname.startsWith("/como-comprar")
            ? "como-comprar"
            : pathname.startsWith("/contato")
              ? "contato"
              : "";

  return (
    <header
      className={`site-header${scrolled ? " scrolled" : ""}`}
      id="site-header"
    >
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Srta. Toucas - início">
          <Image
            src="/logo.jpg"
            alt="Srta. Toucas"
            width={120}
            height={120}
            className="brand-logo"
            priority
          />
        </Link>

        <button
          className={`menu-toggle${open ? " active" : ""}`}
          id="menu-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <CartButton />

        <nav className={`main-nav${open ? " open" : ""}`} id="main-nav" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <Link
              key={link.page}
              href={link.href}
              className={`nav-link${currentPage === link.page ? " active" : ""}`}
              aria-current={currentPage === link.page ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            className="btn btn-small btn-primary nav-cta"
            href={waLink("Olá! Vim pelo site da Srta. Toucas e gostaria de ver os modelos.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
