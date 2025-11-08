import { useEffect, useState } from "react";
import axios from "axios";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NgoGrid from "@/components/NgoGrid";
import Footer from "@/components/Footer";
import SearchFilters from "@/components/SearchFilters";

const Index = () => {
  const [ngos, setNgos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCause, setSelectedCause] = useState("All Causes");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");

  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const { data } = await axios.get("/api/public");
        setNgos(data);
      } catch (error) {
        console.error("Error fetching NGOs:", error);
      }
    };

    fetchNgos();
  }, []);

  const filteredNgos = ngos.filter((ngo) => {
    const name = ngo.name || "";
    const mission = ngo.mission || "";
    const causes = ngo.cause || [];
    const locations = ngo.location || [];

    const searchMatch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.toLowerCase().includes(searchQuery.toLowerCase());

    const causeMatch =
      selectedCause === "All Causes"
        ? true
        : causes.includes(selectedCause);

    const locationMatch =
      selectedLocation === "All Locations"
        ? true
        : locations.includes(selectedLocation);

    return searchMatch && causeMatch && locationMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <div className="container mx-auto px-4 py-8">
          <SearchFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCause={selectedCause}
            onCauseChange={setSelectedCause}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
          />
          <NgoGrid ngos={filteredNgos} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
