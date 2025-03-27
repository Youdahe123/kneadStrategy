import { useState, useEffect } from "react";
import { CommunityStrategy, CommunityTab } from "../types/SocialTypes";
import { socialService } from "../services/socialService";

export const useCommunityData = () => {
  const [strategies, setStrategies] = useState<CommunityStrategy[]>([]);
  const [activeTab, setActiveTab] = useState<CommunityTab>("trending");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch strategies when tab changes
  useEffect(() => {
    fetchStrategiesByTab(activeTab);
  }, [activeTab]);

  // Fetch strategies for specific tab
  const fetchStrategiesByTab = async (tab: CommunityTab) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await socialService.getStrategiesByTab(tab);
      setStrategies(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch strategies");
    } finally {
      setIsLoading(false);
    }
  };

  // Like a strategy
  const likeStrategy = async (id: string) => {
    try {
      await socialService.likeStrategy(id);

      // Update local state optimistically
      setStrategies(
        strategies.map((strategy) =>
          strategy.id === id
            ? { ...strategy, likes: strategy.likes + 1 }
            : strategy
        )
      );

      return true;
    } catch (err: any) {
      setError(err.message || "Failed to like strategy");
      return false;
    }
  };

  // Filter strategies by search query
  const filteredStrategies = searchQuery
    ? strategies.filter(
        (strategy) =>
          strategy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          strategy.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          strategy.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : strategies;

  return {
    strategies: filteredStrategies,
    activeTab,
    setActiveTab,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    likeStrategy,
    refreshData: () => fetchStrategiesByTab(activeTab),
  };
};
