import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeaderSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  disabled?: boolean;
}

const HeaderSearch = ({ searchQuery, onSearchChange, disabled }: HeaderSearchProps) => {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
      <Input
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-10 h-10 text-base"
        disabled={disabled}
      />
    </div>
  );
};

export default HeaderSearch;