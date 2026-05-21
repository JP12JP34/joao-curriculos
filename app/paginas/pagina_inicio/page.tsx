import Header from "@/app/componentes/header";
import HeroSection from "./hero_section";
import FeaturesSection from "./features_section";
import Footer from "@/app/componentes/footer";


export default function Home() {
  return (
    <main className="bg-gradient-to-b from-blue-50 via-white to-blue-50 text-blue-900">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}