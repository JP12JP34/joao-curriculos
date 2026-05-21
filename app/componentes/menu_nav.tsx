import Link from "next/link";

export default function MenuNav() {
  return (
    <nav className="flex gap-8 text-blue-100 font-medium">
      
      <Link href="/paginas/pagina_inicio" className="hover:text-white hover:underline transition duration-300">
        Página Inicial
      </Link>

      <Link href="/paginas/pagina_sobre" className="hover:text-white hover:underline transition duration-300">
        Sobre
      </Link>

      <Link href="/paginas/pagina_contato" className="hover:text-white hover:underline transition duration-300">
        Contato
      </Link>

      <Link href="/paginas/pagina_cadastro" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-400 transition duration-300 font-bold">
        Mande seu Curriculo
      </Link>
    </nav>
  );
}