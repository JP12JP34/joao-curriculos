import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32 text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl my-8 shadow-lg">
      <h1 className="text-5xl md:text-6xl font-bold text-blue-900">
        João <span className="text-blue-600">Curriculos</span>
      </h1>

      <p className="text-blue-700 mt-6 text-xl max-w-3xl mx-auto font-light">
        Plataforma moderna e intuitiva para gerenciar seus currículos e candidaturas com excelência.
      </p>

      <div className="mt-10 flex justify-center gap-6">
        <Link
          href="/paginas/pagina_cadastro"
          className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold shadow-md hover:shadow-lg"
        >
          Começar Agora
        </Link>

        <Link
          href="/paginas/pagina_sobre"
          className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition duration-300 font-semibold"
        >
          Saiba mais
        </Link>
      </div>
    </section>
  );
}