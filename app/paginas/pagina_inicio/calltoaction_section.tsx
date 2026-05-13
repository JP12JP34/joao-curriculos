import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl font-semibold">
          Vamos construir algo incrível juntos
        </h2>

        <Link
          href="/paginas/pagina_cadastro"
          className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition mt-6"
        >
          Começar agora
        </Link>

      </div>
    </section>
  );
}