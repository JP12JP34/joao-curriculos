import MenuNav from "./menu_nav";

export default function Header() {
  return (
    <header className="bg-blue-900 border-b-4 border-blue-700 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="text-2xl font-bold text-white">
          João <span className="text-blue-200">Curriculos</span> 
        </div>
        <MenuNav />
      </div>
    </header>
  );
}