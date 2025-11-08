import { useState } from "react";
import { Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import NgoCard from "./NgoCard";

const NgoGrid = ({ ngos }) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Discover NGOs Making Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore verified organizations working on causes you care about
          </p>
        </div>

        {/* Results Count and Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{ngos.length}</span> organizations
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid className="w-3 h-3" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0"
              >
                <List className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* NGO Grid */}
        {ngos.length > 0 ? (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "grid-cols-1"
          }`}>
            {ngos.map(ngo => (
              <NgoCard key={ngo._id} ngo={ngo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-foreground mb-2">No NGOs found</h3>
          </div>
        )}
      </div>
    </section>
  );
};

export default NgoGrid;