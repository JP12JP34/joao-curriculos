import MenuNav from "./menu_nav";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="text-xl font-semibold text-black">
          Firma <span className="text-gray-400">Osório</span> 
        </div>
        <MenuNav />
      </div>
    </header>
  );
}