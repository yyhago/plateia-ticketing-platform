"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type Destaque = {
  id: string;
  titulo: string;
  imagem?: StaticImageData | string;
  href?: string;
};

const INTERVALO_EM_MS = 3000;

function calcularPosicao(indiceDoSlide: number, slideAtivo: number, totalDeSlides: number) {
  let posicao = (((indiceDoSlide - slideAtivo) % totalDeSlides) + totalDeSlides) % totalDeSlides;
  if (posicao > totalDeSlides / 2) posicao -= totalDeSlides;
  return posicao;
}

export default function Carrossel({ destaques }: { destaques: Destaque[] }) {
  const totalDeSlides = destaques.length;
  const [slideAtivo, setSlideAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);

  function mudarSlide(passos: number) {
    setSlideAtivo((slideAtual) => (slideAtual + passos + totalDeSlides) % totalDeSlides);
  }

  useEffect(() => {
    if (pausado || totalDeSlides < 2) return;
    const temporizador = setTimeout(
      () => setSlideAtivo((slideAtual) => (slideAtual + 1) % totalDeSlides),
      INTERVALO_EM_MS,
    );
    return () => clearTimeout(temporizador);
  }, [slideAtivo, pausado, totalDeSlides]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Eventos em destaque"
      className="relative h-[min(32vw,500px)]"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -inset-y-20 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      >
        {destaques.map((destaque, indice) =>
          destaque.imagem ? (
            <Image
              key={destaque.id}
              src={destaque.imagem}
              alt=""
              fill
              sizes="25vw"
              className={`scale-125 object-cover blur-3xl transition-opacity duration-700 ${
                indice === slideAtivo ? "opacity-50" : "opacity-0"
              }`}
            />
          ) : null,
        )}
      </div>

      {destaques.map((destaque, indice) => {
        const posicao = calcularPosicao(indice, slideAtivo, totalDeSlides);
        const estaVisivel = Math.abs(posicao) <= 1;
        const estaNoCentro = posicao === 0;

        return (
          <div
            key={destaque.id}
            aria-hidden={!estaNoCentro}
            onClick={() => !estaNoCentro && estaVisivel && mudarSlide(posicao)}
            className={`absolute inset-y-0 left-1/2 w-[64%] max-w-[1000px] overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-neutral-900 shadow-xl transition-all duration-500 ease-out ${
              estaNoCentro ? "z-10" : "cursor-pointer"
            }`}
            style={{
              transform: `translateX(calc(-50% + ${posicao * 104}%)) scale(${estaNoCentro ? 1 : 0.84})`,
              opacity: estaVisivel ? 1 : 0,
              pointerEvents: estaVisivel ? "auto" : "none",
            }}
          >
            {destaque.imagem ? (
              <Image src={destaque.imagem} alt={destaque.titulo} fill sizes="64vw" className="object-cover" />
            ) : (
              <span className="absolute bottom-4 left-5 text-xl font-bold text-white sm:text-3xl">
                {destaque.titulo}
              </span>
            )}

            <div
              className={`absolute inset-0 bg-black transition-opacity duration-500 ${
                estaNoCentro ? "opacity-0" : "opacity-60"
              }`}
            />

            {estaNoCentro && destaque.href && (
              <Link
                href={destaque.href}
                className="absolute bottom-14 right-4 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-orange-600 sm:bottom-16 sm:right-6 sm:px-7 sm:py-3"
              >
                Comprar ingresso
              </Link>
            )}
          </div>
        );
      })}

      {totalDeSlides > 1 && (
        <>
          <BotaoSeta lado="esquerda" aoClicar={() => mudarSlide(-1)} />
          <BotaoSeta lado="direita" aoClicar={() => mudarSlide(1)} />
        </>
      )}
    </section>
  );
}

function BotaoSeta({ lado, aoClicar }: { lado: "esquerda" | "direita"; aoClicar: () => void }) {
  return (
    <button
      type="button"
      onClick={aoClicar}
      aria-label={lado === "esquerda" ? "Evento anterior" : "Próximo evento"}
      className={`absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition-colors hover:bg-orange-500 hover:text-white ${
        lado === "esquerda" ? "left-2" : "right-2"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5" aria-hidden="true">
        <path d={lado === "esquerda" ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
