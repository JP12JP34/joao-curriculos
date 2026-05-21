import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-blue-50">
      
      <Header />

      <main className="flex-grow">

        <section className="max-w-5xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl text-blue-900 md:text-6xl font-bold">
            Sobre João Curriculos
          </h1>
          <p className="text-blue-700 mt-6 text-xl">
            Conheça nossa plataforma e compartilhe seus curriculos
          </p>
        </section>

        <section className="bg-blue-100 py-20">
          <div className="max-w-4xl mx-auto px-6 space-y-8 text-blue-900 text-lg leading-relaxed">

            <p>
              João Curriculos é uma plataforma moderna focada em facilitar a gestão e compartilhamento
              de currículos com tecnologia de ponta e as melhores práticas do mercado.
            </p>

            <p>
              Esta plataforma foi criada com o objetivo de oferecer uma solução inteligente e intuitiva
              para gerenciar seus currículos, utilizando Next.js, organização de código exemplar,
              componentização avançada e criação de interfaces modernas.
            </p>

            <p>
              Acreditamos que uma boa plataforma não é apenas funcional, mas também
              bem estruturada, escalável, segura e visualmente agradável.
            </p>

          </div>
        </section>

      </main>

      <Footer />

    </div>
  );
}