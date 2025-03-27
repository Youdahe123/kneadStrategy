import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePreBuiltStrategies } from "../hooks/usePreBuiltStrategies";
import StrategyCard from "./StrategyCard";
import StrategyFilters from "./StrategyFilters";
import { FilterCategory } from "../types/StrategyTypes";

export default function PreBuiltStrategies() {
  const {
    strategies,
    isLoading,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
    searchTerm,
    setSearchTerm,
    useStrategy,
    previewStrategy,
  } = usePreBuiltStrategies();

  const handleTabChange = (value: string) => {
    setActiveCategory(value as FilterCategory);
  };

  const handlePreview = async (id: string) => {
    const strategy = await previewStrategy(id);
    if (strategy) {
      alert(`Preview of strategy: ${strategy.title}`);
    }
  };

  const handleUseStrategy = async (id: string) => {
    const success = await useStrategy(id);
    if (success) {
      alert(`Successfully added strategy to your account!`);
    }
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <StrategyFilters
        sortBy={sortBy}
        setSortBy={setSortBy}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Tabs defaultValue={activeCategory} onValueChange={handleTabChange}>
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Strategies</TabsTrigger>
          <TabsTrigger value="long-term">Long Term</TabsTrigger>
          <TabsTrigger value="tech">Technology Focus</TabsTrigger>
          <TabsTrigger value="dividend">Dividend Growth</TabsTrigger>
          <TabsTrigger value="esg">ESG</TabsTrigger>
          <TabsTrigger value="diversified">Diversification</TabsTrigger>
        </TabsList>

        <TabsContent value={activeCategory}>
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : strategies.length > 0 ? (
            <div className="flex flex-col gap-4">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {strategies.map((strategy) => (
                  <StrategyCard
                    key={strategy.id}
                    strategy={strategy}
                    onPreview={handlePreview}
                    onUseStrategy={handleUseStrategy}
                  />
                ))}
              </div>

              <div className="flex justify-center items-center mt-4">
                <Button variant="outline">Load More Strategies</Button>
              </div>
            </div>
          ) : (
            <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-border w-full">
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <h3 className="text-lg font-medium">No Strategies Found</h3>
                <p className="text-sm">Try changing your search or filters</p>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
