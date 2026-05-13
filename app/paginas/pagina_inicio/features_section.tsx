export default function FeaturesSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold">
          O que estamos construindo
        </h2>

        <p className="text-gray-600 mt-4">
          Aplicando boas práticas modernas no desenvolvimento web
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          
          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">
              Criação de Páginas
            </h3>
            <p className="text-gray-600 mt-3">
              Estruturamos páginas com organização e navegação simples, objetiva e moderna.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">
              Componentização
            </h3>
            <p className="text-gray-600 mt-3">
              Usamos componentes reutilizáveis que deixam o código limpo e reutilizável.
            </p>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">
              Estilização Moderna
            </h3>
            <p className="text-gray-600 mt-3">
              Utilizamos Tailwind para criar interfaces rápidas, modernas e responsivas.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}