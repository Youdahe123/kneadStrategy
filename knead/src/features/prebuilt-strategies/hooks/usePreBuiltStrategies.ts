import { useState, useEffect } from "react";
import {
  Strategy,
  FilterCategory,
  SortOption,
} from "@/features/prebuilt-strategies/types/StrategyTypes";
import { strategyService } from "@/features/prebuilt-strategies/services/strategyService";

export const usePreBuiltStrategies = () => {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [filteredStrategies, setFilteredStrategies] = useState<Strategy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch strategies on component mount
  useEffect(() => {
    fetchStrategies();
  }, []);

  // Filter and sort strategies when dependencies change
  useEffect(() => {
    filterAndSortStrategies();
  }, [strategies, activeCategory, sortBy, searchTerm]);

  const fetchStrategies = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await strategyService.getStrategies();
      setStrategies(data);
      setFilteredStrategies(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch strategies");
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSortStrategies = () => {
    let result = [...strategies];

    // Apply category filter
    if (activeCategory !== "all") {
      result = result.filter((strategy) => {
        const category = strategy.category.toLowerCase();

        switch (activeCategory) {
          case "long-term":
            return category.includes("long term");
          case "tech":
            return category.includes("technology");
          case "dividend":
            return category.includes("dividend");
          case "esg":
            return category.includes("esg");
          case "diversified":
            return category.includes("diversification");
          default:
            return true;
        }
      });
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (strategy) =>
          strategy.title.toLowerCase().includes(term) ||
          strategy.description.toLowerCase().includes(term)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case "performance":
          return (
            parseFloat(b.performance.replace("%", "")) -
            parseFloat(a.performance.replace("%", ""))
          );
        case "newest":
          // In a real app, you'd sort by date
          return parseInt(a.id) - parseInt(b.id);
        case "risk":
          const riskOrder: { [key: string]: number } = {
            Conservative: 1,
            Moderate: 2,
            Aggressive: 3,
            "Very Aggressive": 4,
          };
          return riskOrder[a.risk] - riskOrder[b.risk];
        case "popular":
        default:
          return b.users - a.users;
      }
    });

    setFilteredStrategies(result);
  };

  // Use a strategy
  const useStrategy = async (id: string) => {
    setError(null);

    try {
      const result = await strategyService.useStrategy(id);
      return result;
    } catch (err: any) {
      setError(err.message || "Failed to use strategy");
      return false;
    }
  };

  // Preview a strategy
  const previewStrategy = async (id: string) => {
    setError(null);

    try {
      return await strategyService.previewStrategy(id);
    } catch (err: any) {
      setError(err.message || "Failed to preview strategy");
      return null;
    }
  };

  return {
    strategies: filteredStrategies,
    isLoading,
    error,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
    searchTerm,
    setSearchTerm,
    useStrategy,
    previewStrategy,
  };
};
