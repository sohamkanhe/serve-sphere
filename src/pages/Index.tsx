import { useEffect, useState } from "react";
import axios from "axios";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NgoGrid from "@/components/NgoGrid";
import Footer from "@/components/Footer";

const Index = () => {
  const [ngos, setNgos] = useState([]);

  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const { data } = await axios.get("/api/public");
        setNgos(data);
        console.log(data);
      } catch (error) {
        console.error("Error fetching NGOs:", error);
      }
    };

    fetchNgos();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <NgoGrid ngos={ngos} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
