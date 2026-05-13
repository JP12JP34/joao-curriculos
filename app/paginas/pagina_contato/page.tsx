import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";

export default function ContatoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      
      <Header />

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="mb-12 border-l-4 border-gray-400 pl-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Estabeleça Conexão
          </h1>
          <p className="mt-2 text-gray-600">
            Reclamações do nosso site? Duvidas de quem somos? Mande seu feedback pra gente.
          </p>
        </div>

        <form className="space-y-8 bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
          
          <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
            
            <div>
              <label htmlFor="nome" className="block text-sm font-semibold text-gray-700 mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                name="nome"
                id="nome"
                placeholder="Seu nome"
                className="block w-full rounded-lg border-gray-300 py-3 px-4 text-gray-900 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400/50 transition bg-white border"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="exemplo@email.com"
                className="block w-full rounded-lg border-gray-300 py-3 px-4 text-gray-900 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400/50 invalid:border-red-500 transition bg-white border"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mensagem" className="block text-sm font-semibold text-gray-700 mb-2">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={5}
              placeholder="Escreva sua mensagem..."
              className="block w-full rounded-lg border-gray-300 py-3 px-4 text-gray-900 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400/50 transition bg-white border resize-y"
            ></textarea>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="w-full sm:w-auto py-4 px-10 rounded-xl text-white bg-black hover:bg-gray-800 transition active:scale-[0.98]"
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