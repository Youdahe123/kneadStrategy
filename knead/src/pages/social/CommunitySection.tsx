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
    <div className="grid gap-6 max-w-7xl  bg-background text-foreground p-6">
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
          />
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
          <div className="flex flex-col gap-4">
            <div className="grid gap-6 md:grid-cols-2">
              {strategies.map((strategy, index) => (
                <Card key={index} className="bg-card text-card-foreground">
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
                        <CardTitle className="text-base">
                          {strategy.title}
                        </CardTitle>
                        <CardDescription>by {strategy.author}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {strategy.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-green-600 dark:text-green-500">
                          {strategy.performance}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          YTD Return
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <span>{strategy.likes}</span>
                          <span className="text-xs text-muted-foreground">
                            Likes
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>{strategy.comments}</span>
                          <span className="text-xs text-muted-foreground">
                            Comments
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button className="flex-1">Clone Strategy</Button>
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
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-border rounded-md text-center gap-2 text-muted-foreground">
            <h3 className="text-lg font-medium">Recent Strategies</h3>
            <p>Recently shared strategies will appear here</p>
          </div>
        </TabsContent>
        <TabsContent value="following">
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-border rounded-md text-center gap-2 text-muted-foreground">
            <h3 className="text-lg font-medium">Following</h3>
            <p>Strategies from users you follow will appear here</p>
          </div>
        </TabsContent>
        <TabsContent value="discussions">
          <div className="flex flex-col items-center justify-center h-[300px] border border-dashed border-border rounded-md text-center gap-2 text-muted-foreground">
            <h3 className="text-lg font-medium">Discussions</h3>
            <p>Community discussions will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
