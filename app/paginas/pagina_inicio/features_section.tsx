export default function FeaturesSection() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-900">
          Por que escolher João Curriculos?
        </h2>

        <p className="text-blue-700 mt-6 text-lg">
          Tecnologia moderna com funcionalidades que potencializam sua carreira
        </p>

        <div className="mt-16">
          <ul className="mx-auto max-w-3xl space-y-6 text-left">
            <li className="flex gap-6 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="text-5xl">📄</div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900">Gestão de Currículos</h3>
                <p className="text-blue-700 mt-2 leading-relaxed">
                  Organize, edite e mantenha seus currículos sempre atualizados em um só lugar.
                </p>
              </div>
            </li>

            <li className="flex gap-6 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="text-5xl">🎯</div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900">Navegação Intuitiva</h3>
                <p className="text-blue-700 mt-2 leading-relaxed">
                  Interface clara e objetiva para acessar tudo o que você precisa com facilidade.
                </p>
              </div>
            </li>

            <li className="flex gap-6 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
              <div className="text-5xl">⚡</div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900">Performance Rápida</h3>
                <p className="text-blue-700 mt-2 leading-relaxed">
                  Tecnologia de ponta garantindo velocidade e responsividade em todos os dispositivos.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}