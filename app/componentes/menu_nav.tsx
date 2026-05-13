import Link from "next/link";

export default function MenuNav() {
  return (
    <nav className="flex gap-6 text-gray-600 font-medium">
      
      <Link href="/paginas/pagina_inicio" className="hover:text-black transition">
        Página Inicial
      </Link>

      <Link href="/paginas/pagina_sobre" className="hover:text-black transition">
        Sobre
      </Link>

      <Link href="/paginas/pagina_contato" className="hover:text-black transition">
        Contato
      </Link>

      <Link href="/paginas/pagina_cadastro" className="hover:text-black transition text-gray-600 font-bold">
        Mande seu Curriculo
      </Link>
    </nav>
  );
}