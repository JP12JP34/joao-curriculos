import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      
      <Header />

      <main className="flex-grow">

        <section className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl text-gray-800 md:text-5xl font-bold">
            Sobre Nós
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Conheça nossa firma e mande seus curriculos
          </p>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-6 space-y-8 text-gray-700">

            <p>
              Somos firma Osório, uma empresa focada em aprender e construir
              aplicações web modernas utilizando as melhores práticas do mercado.
            </p>

            <p>
              Esta firma foi criada com o objetivo de demonstrar conceitos
              fundamentais no desenvolvimento com Next.js, como organização de código,
              componentização e criação de interfaces modernas.
            </p>

            <p>
              Acreditamos que uma boa aplicação não é apenas funcional, mas também
              bem estruturada, escalável e visualmente agradável.
            </p>

          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          
          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl text-gray-800 font-semibold">
              Organização
            </h3>
            <p className="text-gray-600 mt-3">
              Estruturamos o projeto de forma clara para facilitar manutenção
              e crescimento da aplicação.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl text-gray-800 font-semibold">
              Componentização
            </h3>
            <p className="text-gray-600 mt-3">
              Utilizamos componentes reutilizáveis para manter o código limpo
              e eficiente.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl text-gray-800 font-semibold">
              Design Moderno
            </h3>
            <p className="text-gray-600 mt-3">
              Aplicamos estilos com Tailwind para criar interfaces modernas
              e responsivas.
            </p>
          </div>

        </section>

        <section className="bg-gray-100 py-16 text-center">
          <h2 className="text-gray-800 text-2xl font-semibold ">
            Sempre evoluindo 🚀
          </h2>
          <p className="text-gray-600 mt-4">
            Estamos constantemente aprendendo e aprimorando nossas habilidades
            no desenvolvimento web.
          </p>
        </section>

      </main>

      <Footer />

    </div>
  );
}