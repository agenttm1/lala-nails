import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Usluge from "@/components/Usluge";
import Galerija from "@/components/Galerija";
import OMeni from "@/components/OMeni";
import Rezervacija from "@/components/Rezervacija";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="font-sans">
      <Navbar />
      <Hero />
      <Usluge />
      <Galerija />
      <OMeni />
      <Rezervacija />
      <Footer />
    </main>
  );
}