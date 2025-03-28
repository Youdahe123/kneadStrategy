import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCommunityData } from "../hooks/useCommunityData";
import StrategyCard from "./StrategyCard";
import { Users, MessageSquare } from "lucide-react";

export default function CommunitySection() {
  const {
    strategies,
    activeTab,
    setActiveTab,
    isLoading,
    searchQuery,
    setSearchQuery,
    likeStrategy,
  } = useCommunityData();

  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Community</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Connect with fellow investors, discover trending strategies, and
            share your own insights. Learn from the community and improve your
            investment approach.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            className="w-[250px] bg-background border-input"
            placeholder="Search strategies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button>Share Your Strategy</Button>
        </div>
      </div>

      <Tabs
        defaultValue="trending"
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as any)}
      >
        <TabsList className="mb-4">
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : strategies.length > 0 ? (
            <div className="flex flex-col gap-4">
              <div className="grid gap-6 md:grid-cols-2">
                {strategies.map((strategy) => (
                  <StrategyCard
                    key={strategy.id}
                    strategy={strategy}
                    onLike={likeStrategy}
                  />
                ))}
              </div>

              <div className="flex items-center justify-center">
                <Button variant="outline">Load More</Button>
              </div>
            </div>
          ) : (
            <EmptyTabContent activeTab={activeTab} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper component for empty tab content
function EmptyTabContent({ activeTab }: { activeTab: string }) {
  let title = "No Strategies Found";
  let icon = <Users className="h-8 w-8" />;
  let description = "No strategies available for this tab";

  switch (activeTab) {
    case "following":
      title = "Following";
      description = "Strategies from users you follow will appear here";
      break;
    case "discussions":
      title = "Discussions";
      icon = <MessageSquare className="h-8 w-8" />;
      description = "Community discussions will appear here";
      break;
    case "recent":
      title = "Recent Strategies";
      description = "Recently shared strategies will appear here";
      break;
  }

  return (
    <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-border rounded-md text-center gap-2 text-muted-foreground">
      {icon}
      <h3 className="text-lg font-medium">{title}</h3>
      <p>{description}</p>
    </div>
  );
}
