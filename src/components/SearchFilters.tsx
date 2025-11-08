import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCause: string;
  onCauseChange: (cause: string) => void;
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  onRatingFilter?: (rating: number[]) => void;
  onSizeFilter?: (size: string) => void;
}

const causes = [
  "All Causes",
  "Water & Sanitation",
  "Education",
  "Environment",
  "Healthcare",
  "Hunger & Poverty",
  "Elder Care",
];

const locations = [
  "All Locations",
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Surat",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Patna",
  "Vadodara",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Varanasi",
  "Srinagar",
  "Amritsar",
  "Navi Mumbai",
  "Ranchi",
  "Coimbatore",
  "Jodhpur",
  "Madurai",
  "Raipur",
  "Guwahati",
  "Chandigarh",
  "Mysore",
  "Gurgaon",
  "Noida",
  "Dehradun",
  "Tirupati",
  "Puducherry",
];

const SearchFilters = ({
  searchQuery,
  onSearchChange,
  selectedCause,
  onCauseChange,
  selectedLocation,
  onLocationChange,
  onRatingFilter,
  onSizeFilter,
}: SearchFiltersProps) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const clearAllFilters = () => {
    setActiveFilters([]);
    onSearchChange("");
    onCauseChange("All Causes");
    onLocationChange("All Locations");
    onRatingFilter?.([0]);
    onSizeFilter?.("All Sizes");
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search NGOs by name, mission, or keywords..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      {/* Cause and Location Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 min-w-0">
          <Label className="text-sm font-medium text-foreground mb-2 block">
            Cause
          </Label>
          <Select value={selectedCause} onValueChange={onCauseChange}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {causes.map((cause) => (
                <SelectItem key={cause} value={cause}>
                  {cause}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-0">
          <Label className="text-sm font-medium text-foreground mb-2 block">
            Location
          </Label>
          <Select value={selectedLocation} onValueChange={onLocationChange}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {locations.map((location) => (
                <SelectItem key={location} value={location}>
                  {location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedCause !== "All Causes" ||
        selectedLocation !== "All Locations" ||
        searchQuery) && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Active filters:</span>

          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              Search: {searchQuery}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => onSearchChange("")}
              />
            </Badge>
          )}

          {selectedCause !== "All Causes" && (
            <Badge variant="secondary" className="gap-1">
              {selectedCause}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => onCauseChange("All Causes")}
              />
            </Badge>
          )}

          {selectedLocation !== "All Locations" && (
            <Badge variant="secondary" className="gap-1">
              {selectedLocation}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => onLocationChange("All Locations")}
              />
            </Badge>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
