const cidades = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Brasília", "Salvador", "Curitiba", "Porto Alegre"];

const estiloDoCampo =
  "rounded-full bg-white px-6 py-3 text-neutral-900 outline-none focus:ring-2 focus:ring-orange-500";

export default function Busca() {
  return (
    <section id="busca" className="mt-10">
      <h1 className="text-center text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
        Seu próximo show <span className="text-orange-500">começa aqui</span>.
      </h1>

      <form
        action="/explorar"
        className="mx-auto mt-6 flex max-w-[1000px] flex-col gap-3 rounded-3xl bg-neutral-100 p-3 sm:flex-row sm:rounded-full"
      >
        <input
          type="search"
          name="busca"
          aria-label="Artista, evento ou local"
          placeholder="Artista, evento ou local"
          className={`${estiloDoCampo} min-w-0 flex-1`}
        />
        <select name="cidade" aria-label="Cidade" className={estiloDoCampo} defaultValue="">
          <option value="">Todas as cidades</option>
          {cidades.map((cidade) => (
            <option key={cidade} value={cidade}>
              {cidade}
            </option>
          ))}
        </select>
        <input type="date" name="data" aria-label="Data" className={estiloDoCampo} />
        <button
          type="submit"
          className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Buscar
        </button>
      </form>
    </section>
  );
}
