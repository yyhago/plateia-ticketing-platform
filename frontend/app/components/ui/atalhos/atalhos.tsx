const atalhos = [
  {
    titulo: "Eventos hoje",
    descricao: "Programas de última hora",
    icone: "M12 6v6l4 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  },
  {
    titulo: "Neste fim de semana",
    descricao: "Veja os próximos eventos",
    icone: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  },
  {
    titulo: "Faça sua busca",
    descricao: "Defina data e cidade",
    icone: "m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z",
  },
];

export default function Atalhos() {
  return (
    <div
      className="relative z-20 mx-auto -mt-10 grid max-w-[1000px] grid-cols-1 divide-y divide-neutral-200 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {atalhos.map(({ titulo, descricao, icone }) => (
        <button
          key={titulo}
          type="button"
          className="flex items-center gap-4 p-5 text-left transition-colors hover:bg-orange-50"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
              <path d={icone} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            <span className="block font-semibold text-neutral-900">{titulo}</span>
            <span className="block text-sm text-neutral-500">{descricao}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
