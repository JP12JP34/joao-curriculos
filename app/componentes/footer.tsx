export default function Footer() {
  return (
    <footer className="bg-blue-900 border-t-4 border-blue-700 mt-16 shadow-inner">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between">
        
        <div className="text-2xl font-bold text-white">
          João <span className="text-blue-200">Curriculos</span>
        </div>

        <div className="text-blue-200 text-sm mt-6 md:mt-0 text-center md:text-right">
          © {new Date().getFullYear()} João Curriculos. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}