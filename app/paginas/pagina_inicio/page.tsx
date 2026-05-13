import Header from "@/app/componentes/header";
import HeroSection from "./hero_section";
import FeaturesSection from "./features_section";
import CTASection from "./calltoaction_section";
import Footer from "@/app/componentes/footer";


export default function Home() {
  return (
    <main className="bg-white text-black">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}