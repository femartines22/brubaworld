"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Marcador rosa que acompanha o mouse.
 *
 * Só existe em aparelhos com cursor de verdade. No celular, um toque dispara
 * um evento de mouse sintético: o marcador se posicionava ali e ficava preso
 * na tela, porque é fixed e nada mais o movia.
 *
 * A detecção é por capacidade de entrada, não por largura de tela: um notebook
 * com janela estreita continua tendo mouse, e um tablet grande não tem.
 */
const PRECISA_DE_MOUSE = "(hover: hover) and (pointer: fine)";

export default function CustomCursor() {
  const [temMouse, setTemMouse] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Decide se o marcador deve existir. Fica ouvindo mudanças porque o
  // aparelho pode ganhar ou perder mouse no meio da sessão (tablet com
  // teclado acoplado, por exemplo).
  useEffect(() => {
    const mq = window.matchMedia(PRECISA_DE_MOUSE);
    setTemMouse(mq.matches);

    const aoMudar = (e: MediaQueryListEvent) => setTemMouse(e.matches);
    mq.addEventListener("change", aoMudar);
    return () => mq.removeEventListener("change", aoMudar);
  }, []);

  // Movimento. Só liga quando há mouse.
  useEffect(() => {
    if (!temMouse) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let mouseX = 0;
    let mouseY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      curX += (mouseX - curX) * 0.12;
      curY += (mouseY - curY) * 0.12;
      cursor.style.transform = `translate(${curX - 20}px, ${curY - 20}px)`;
      raf = requestAnimationFrame(animate);
    };

    const onEnter = () => cursor.classList.add("scale-[2.5]");
    const onLeave = () => cursor.classList.remove("scale-[2.5]");

    document.addEventListener("mousemove", onMove);

    const interativos = document.querySelectorAll("a, button, [data-hover]");
    interativos.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      interativos.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      // Guardar o id a cada quadro é o que permite parar de verdade:
      // antes só o primeiro era cancelado e o laço seguia rodando.
      cancelAnimationFrame(raf);
    };
  }, [temMouse]);

  // Em aparelho de toque não renderiza nada: sem elemento, não há o que
  // atrapalhar rolagem ou clique, e o cursor do sistema fica como é.
  if (!temMouse) return null;

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-10 h-10 rounded-full bg-rosa pointer-events-none touch-none select-none z-[9999] transition-transform duration-200 ease-out"
        style={{ mixBlendMode: "multiply" }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-rosa pointer-events-none touch-none select-none z-[9999]"
        style={{ mixBlendMode: "multiply" }}
      />
    </>
  );
}
