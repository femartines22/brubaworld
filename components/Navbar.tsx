"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Sobre", href: "/#sobre" },
    { label: "Pra onde ir?", href: "/#quiz" },
    { label: "Roteiros", href: "/#roteiros" },
    { label: "Avaliações", href: "/#avaliacoes" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-creme/90 backdrop-blur-md border-b border-grafite/5"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="/"
          className="font-display font-bold text-xl tracking-tight text-grafite hover:text-rosaDeep transition-colors"
        >
          bruba<span className="font-script italic text-rosa">world</span>
        </a>

        {/* Links no desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-jakarta font-medium text-sm text-cinza hover:text-grafite transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="/#como-viajar"
          className="hidden md:inline-flex items-center gap-2 bg-rosa text-white font-jakarta font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-rosaDeep transition-colors"
        >
          quero meu roteiro →
        </a>

        {/* Botão do menu no celular */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-grafite transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-grafite transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-grafite transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Menu do celular */}
      <div
        className={`md:hidden bg-creme border-b border-grafite/5 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-80 pb-6" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-4 px-5 pt-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-jakarta font-medium text-base text-cinza hover:text-grafite transition-colors block"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/#como-viajar"
              className="inline-flex items-center gap-2 bg-rosa text-white font-jakarta font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-rosaDeep transition-colors mt-2"
              onClick={() => setMenuOpen(false)}
            >
              quero meu roteiro →
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
