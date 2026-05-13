export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
        
        <div className="text-xl font-semibold text-black">
          Firma <span className="text-gray-400">Osório</span>
        </div>

        <div className="text-gray-400 text-sm mt-4 md:mt-0">
          © {new Date().getFullYear()} Firma Osório. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}