import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";

export default function ContatoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-blue-50">
      
      <Header />

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="mb-12 border-l-4 border-blue-600 pl-4">
          <h1 className="text-4xl font-bold text-blue-900">
            Estabeleça Conexão
          </h1>
          <p className="mt-2 text-blue-700 text-lg">
            Dúvidas sobre nossa plataforma? Mande seu feedback, sugestões ou contato para gente!
          </p>
        </div>

        <form className="space-y-8 bg-white p-8 rounded-2xl shadow-lg border border-blue-200">
          
          <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
            
            <div>
              <label htmlFor="nome" className="block text-sm font-semibold text-blue-900 mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                name="nome"
                id="nome"
                placeholder="Seu nome"
                className="block w-full rounded-lg border-blue-300 py-3 px-4 text-blue-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition bg-blue-50 border"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-blue-900 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="exemplo@email.com"
                className="block w-full rounded-lg border-blue-300 py-3 px-4 text-blue-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 invalid:border-red-500 transition bg-blue-50 border"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mensagem" className="block text-sm font-semibold text-blue-900 mb-2">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={5}
              placeholder="Escreva sua mensagem..."
              className="block w-full rounded-lg border-blue-300 py-3 px-4 text-blue-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition bg-blue-50 border resize-y"
            ></textarea>
          </div>

          <div className="pt-4 border-t border-blue-200">
            <button
              type="submit"
              className="w-full sm:w-auto py-4 px-10 rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition active:scale-[0.98] font-semibold shadow-md hover:shadow-lg"
            >
              Enviar
            </button>
          </div>

        </form>

      </main>

      <Footer />

    </div>
  );
}