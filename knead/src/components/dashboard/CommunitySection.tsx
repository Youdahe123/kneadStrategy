import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const strategies = [
  {
    title: "Tech Momentum Strategy",
    author: "Sarah Johnson",
    avatar: "/assets/placeholder-user.png",
    description:
      "A momentum-based approach focusing on high-growth tech stocks with strong earnings",
    performance: "+24.7%",
    likes: 342,
    comments: 56,
  },
  {
    title: "Balanced Income Portfolio",
    author: "Michael Chen",
    avatar: "/assets/placeholder-user.png",
    description:
      "Dividend-focused strategy with a mix of blue-chip stocks and REITs for stable income",
    performance: "+11.3%",
    likes: 287,
    comments: 42,
  },
  {
    title: "Green Energy Revolution",
    author: "Emma Williams",
    avatar: "/assets/placeholder-user.png",
    description:
      "Focused on renewable energy companies and sustainable technologies",
    performance: "+19.8%",
    likes: 256,
    comments: 38,
  },
  {
    title: "Small Cap Value Hunters",
    author: "David Rodriguez",
    avatar: "/assets/placeholder-user.png",
    description:
      "Identifying undervalued small-cap companies with strong fundamentals",
    performance: "+16.5%",
    likes: 198,
    comments: 27,
  },
];

export default function CommunitySection() {
  return (
    <div className="grid gap-6 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Community</h2>
        <div className="flex items-center gap-2">
          <Input className="w-[250px]" placeholder="Search strategies..." />
          <Button>Share Your Strategy</Button>
        </div>
      </div>
      <Tabs defaultValue="trending">
        <TabsList className="mb-4">
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
        </TabsList>
        <TabsContent value="trending">
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              {strategies.map((strategy, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <img
                        className="rounded-full"
                        src={strategy.avatar || "/placeholder.svg"}
                        alt={strategy.author}
                        width={40}
                        height={40}
                      />
                      <div>
                        <CardTitle style={{ fontSize: "1rem" }}>
                          {strategy.title}
                        </CardTitle>
                        <CardDescription>by {strategy.author}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {strategy.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-green-600 dark:text-green-500">
                          {strategy.performance}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          YTD Return
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <span>{strategy.likes}</span>
                          <span
                            style={{ fontSize: "0.75rem", color: "#6b7280" }}
                          >
                            Likes
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>{strategy.comments}</span>
                          <span
                            style={{ fontSize: "0.75rem", color: "#6b7280" }}
                          >
                            Comments
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter style={{ display: "flex", gap: "0.5rem" }}>
                    <Button variant="outline" style={{ flex: 1 }}>
                      View Details
                    </Button>
                    <Button style={{ flex: 1 }}>Clone Strategy</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <Button variant="outline">Load More</Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="recent">
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-gray-200 dark:border-gray-700 rounded-md text-center gap-2 text-gray-500 dark:text-gray-400">
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>
              Recent Strategies
            </h3>
            <p>Recently shared strategies will appear here</p>
          </div>
        </TabsContent>
        <TabsContent value="following">
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-gray-200 dark:border-gray-700 rounded-md text-center gap-2 text-gray-500 dark:text-gray-400">
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>
              Following
            </h3>
            <p>Strategies from users you follow will appear here</p>
          </div>
        </TabsContent>
        <TabsContent value="discussions">
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-gray-200 dark:border-gray-700 rounded-md text-center gap-2 text-gray-500 dark:text-gray-400">
            <h3 style={{ fontSize: "1.125rem", fontWeight: "500" }}>
              Discussions
            </h3>
            <p>Community discussions will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
