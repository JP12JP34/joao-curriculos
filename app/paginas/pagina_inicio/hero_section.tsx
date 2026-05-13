import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl md:text-5xl font-bold">
        Firma <span className="text-gray-400">Osório</span>
      </h1>

      <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
        Firma que se dedica ao trabalho e excelência em cada projeto.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/paginas/pagina_cadastro"
          className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
        >
          Começar
        </Link>

        <Link
          href="/paginas/pagina_sobre"
          className="inline-flex items-center justify-center border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Saiba mais
        </Link>
      </div>
    </section>
  );
}