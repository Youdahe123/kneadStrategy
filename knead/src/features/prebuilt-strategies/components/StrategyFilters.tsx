import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SortOption } from "../types/StrategyTypes";

interface StrategyFiltersProps {
  sortBy: SortOption;
  setSortBy: (value: SortOption) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export default function StrategyFilters({
  sortBy,
  setSortBy,
  searchTerm,
  setSearchTerm,
}: StrategyFiltersProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold">Pre-Built Strategies</h2>
        <p className="text-muted-foreground text-xs mt-1">
          Browse expert-crafted investment strategies designed for different
          goals and risk profiles. Choose a strategy to use as-is or customize
          it to fit your needs.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Select
          value={sortBy}
          onValueChange={(value) => setSortBy(value as SortOption)}
        >
          <SelectTrigger className="w-[180px] bg-background border-input">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="performance">Best Performance</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="risk">Lowest Risk</SelectItem>
          </SelectContent>
        </Select>
        <Input
          className="w-[180px] bg-background border-input"
          placeholder="Search strategies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex items-center gap-1 rounded-md border border-border px-3 py-2">
          <Button variant="ghost" size="icon" className="h-5 w-5">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">List view</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-5 w-5">
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Grid view</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
