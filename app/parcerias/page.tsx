import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EMAIL_CONTATO, LINKS_URL, linkWhatsApp } from "@/lib/contato";

export const metadata: Metadata = {
  title: "Parcerias | brubaworld",
  description:
    "Marcas, agências e clientes: as formas de fazer parceria com a brubaworld.",
};

const MENSAGEM_PARCERIA = "Oi, Bruba! Quero conversar sobre uma parceria com a brubaworld.";

const frentes = [
  {
    etiqueta: "para marcas",
    titulo: "Publis e conteúdo",
    texto:
      "Reels, stories e conteúdo de viagem com a cara da brubaworld, para marcas que combinam com quem viaja: hospedagem, turismo, mala, câmera, seguro, cartão, app. Eu só aceito o que eu usaria de verdade.",
    cta: "quero fazer uma publi",
    mensagem: "Oi, Bruba! Sou de uma marca e quero conversar sobre uma publi.",
  },
  {
    etiqueta: "para agências e parceiros de viagem",
    titulo: "Agências, hotéis e guias locais",
    texto:
      "Se você trabalha com viagem e quer indicar ou receber clientes, dá pra montar uma parceria: roteiro personalizado para os seus clientes, indicação de serviços nos meus roteiros ou condição especial para o meu público.",
    cta: "quero ser parceiro",
    mensagem: "Oi, Bruba! Trabalho com viagem e quero conversar sobre uma parceria.",
  },
  {
    etiqueta: "para clientes",
    titulo: "Programa de indicação",
    texto:
      "Já fez um roteiro comigo? Você recebe um link pessoal no app. Quem fechar um roteiro personalizado pelo seu link ganha 15% de desconto, e você ganha 15% na sua próxima viagem.",
    cta: "quero meu link de indicação",
    mensagem: "Oi, Bruba! Já sou cliente e quero meu link de indicação.",
  },
];

const regrasIndicacao = [
  "O crédito entra quando a pessoa indicada fecha o roteiro.",
  "Vale para até 3 indicações.",
  "O crédito vale por 6 meses.",
  "Válido para roteiros personalizados (não vale para os guias prontos).",
];

export default function ParceriasPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-creme pt-32 pb-16 md:pt-40 md:pb-20 px-5 md:px-10">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-jakarta font-medium text-sm text-cinzaClaro hover:text-grafite mb-10 transition-colors"
            >
              ← Voltar
            </Link>

            <span className="inline-flex items-center gap-2 border border-dashed border-rosa/40 text-rosaDeep font-jakarta font-medium text-[11px] uppercase tracking-[0.18em] px-4 py-2 rounded-full mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-rosa" />
              parcerias
            </span>

            <h1 className="font-display font-bold text-grafite text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] max-w-3xl">
              Bora viajar <span className="font-script italic text-rosa">juntos</span>?
            </h1>
            <p className="font-jakarta text-cinza text-lg md:text-xl mt-5 leading-relaxed max-w-2xl">
              Marca, agência ou cliente que ama indicar: tem um jeito de a gente fazer
              parceria. Escolhe o seu aqui embaixo e me chama.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={linkWhatsApp(MENSAGEM_PARCERIA)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rosa text-white font-jakarta font-semibold text-base px-7 py-3.5 rounded-full hover:bg-rosaDeep transition-colors"
              >
                falar no WhatsApp →
              </a>
              <a
                href={LINKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-grafite border border-grafite/10 font-jakarta font-semibold text-base px-7 py-3.5 rounded-full hover:border-rosa hover:text-rosaDeep transition-colors"
              >
                todos os meus links
              </a>
            </div>
          </div>
        </section>

        {/* Frentes de parceria */}
        <section className="bg-creme2 py-16 md:py-24 px-5 md:px-10">
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
            {frentes.map((f) => (
              <article
                key={f.titulo}
                className="bg-white rounded-3xl p-7 flex flex-col border border-grafite/5"
              >
                <span className="font-jakarta font-medium text-[11px] uppercase tracking-[0.16em] text-rosaDeep">
                  {f.etiqueta}
                </span>
                <h2 className="font-display font-bold text-grafite text-2xl mt-3 leading-tight">
                  {f.titulo}
                </h2>
                <p className="font-jakarta text-cinza text-base mt-3 leading-relaxed flex-1">
                  {f.texto}
                </p>
                <a
                  href={linkWhatsApp(f.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-jakarta font-semibold text-sm text-rosaDeep hover:text-rosa transition-colors"
                >
                  {f.cta} →
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Regras da indicação */}
        <section className="bg-creme py-16 md:py-20 px-5 md:px-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-grafite text-3xl md:text-4xl leading-tight">
              Como funciona a <span className="font-script italic text-rosa">indicação</span>
            </h2>
            <ul className="mt-6 space-y-3">
              {regrasIndicacao.map((r) => (
                <li key={r} className="flex gap-3 font-jakarta text-cinza text-base leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rosa flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contato */}
        <section className="bg-manteigaSoft py-16 md:py-20 px-5 md:px-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-bold text-grafite text-3xl md:text-4xl leading-tight">
              Vamos conversar?
            </h2>
            <p className="font-jakarta text-cinza text-base md:text-lg mt-4 leading-relaxed">
              Me chama no WhatsApp ou manda um e-mail para{" "}
              <a href={`mailto:${EMAIL_CONTATO}`} className="text-rosaDeep font-medium hover:text-rosa">
                {EMAIL_CONTATO}
              </a>
              .
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a
                href={linkWhatsApp(MENSAGEM_PARCERIA)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rosa text-white font-jakarta font-semibold text-base px-7 py-3.5 rounded-full hover:bg-rosaDeep transition-colors"
              >
                falar no WhatsApp →
              </a>
              <a
                href={LINKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-grafite border border-grafite/10 font-jakarta font-semibold text-base px-7 py-3.5 rounded-full hover:border-rosa hover:text-rosaDeep transition-colors"
              >
                todos os meus links
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
