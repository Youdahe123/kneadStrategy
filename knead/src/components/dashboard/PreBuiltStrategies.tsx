import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const strategies = [
  {
    title: "Global Technology Leaders",
    description:
      "High-growth technology companies with strong market positions",
    performance: "+18.4%",
    risk: "Aggressive",
    category: "Technology Focus",
  },
  {
    title: "Dividend Aristocrats",
    description: "Companies with 25+ years of dividend increases",
    performance: "+9.2%",
    risk: "Conservative",
    category: "Dividend Growth",
  },
  {
    title: "ESG Champions",
    description: "Top-rated companies for environmental and social governance",
    performance: "+12.7%",
    risk: "Moderate",
    category: "ESG",
  },
  {
    title: "All-Weather Portfolio",
    description:
      "Balanced allocation designed to perform in any market condition",
    performance: "+10.5%",
    risk: "Conservative",
    category: "Diversification",
  },
  {
    title: "Emerging Markets Growth",
    description: "High-potential companies in developing economies",
    performance: "+15.8%",
    risk: "Aggressive",
    category: "Long Term",
  },
  {
    title: "AI & Automation",
    description: "Companies leading in artificial intelligence and automation",
    performance: "+22.1%",
    risk: "Very Aggressive",
    category: "Technology Focus",
  },
];

export default function PreBuiltStrategies() {
  return (
    <div className="grid gap-6 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-6 w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Pre-Built Strategies
        </h2>
        <div className="flex items-center gap-2">
          <Select defaultValue="popular">
            <SelectTrigger style={{ width: "180px" }}>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="performance">Best Performance</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="risk">Lowest Risk</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1 rounded-md border border-gray-200 dark:border-gray-700 px-3 py-2">
            <Button
              variant="ghost"
              size="icon"
              style={{ height: "1.25rem", width: "1.25rem" }}
            >
              <ChevronLeft style={{ height: "1rem", width: "1rem" }} />
              <span className="sr-only">List view</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              style={{ height: "1.25rem", width: "1.25rem" }}
            >
              <ChevronRight style={{ height: "1rem", width: "1rem" }} />
              <span className="sr-only">Grid view</span>
            </Button>
          </div>
        </div>
      </div>
      <Tabs defaultValue="all">
        <TabsList style={{ marginBottom: "1rem" }}>
          <TabsTrigger value="all">All Strategies</TabsTrigger>
          <TabsTrigger value="long-term">Long Term</TabsTrigger>
          <TabsTrigger value="tech">Technology Focus</TabsTrigger>
          <TabsTrigger value="dividend">Dividend Growth</TabsTrigger>
          <TabsTrigger value="esg">ESG</TabsTrigger>
          <TabsTrigger value="diversified">Diversification</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strategies.map((strategy, index) => (
              <Card className="flex flex-col" key={index}>
                <CardHeader>
                  <CardTitle>{strategy.title}</CardTitle>
                  <CardDescription>{strategy.description}</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-2 text-sm flex-grow">
                  <div>
                    <p style={{ color: "#6b7280" }}>Annual Return</p>
                    <p style={{ fontWeight: 500, color: "#22c55e" }}>
                      {strategy.performance}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Risk Level</p>
                    <p style={{ fontWeight: 500 }}>{strategy.risk}</p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Category</p>
                    <p style={{ fontWeight: 500 }}>{strategy.category}</p>
                  </div>
                  <div>
                    <p style={{ color: "#6b7280" }}>Users</p>
                    <p style={{ fontWeight: 500 }}>2.4k+</p>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2 mt-auto">
                  <Button variant="outline" className="flex-1 h-10">
                    Preview
                  </Button>
                  <Button className="flex-1 h-10">Use Strategy</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="flex justify-center items-center mt-4">
            <Button variant="outline">Load More Strategies</Button>
          </div>
        </TabsContent>
        <TabsContent value="long-term">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-gray-200 dark:border-gray-700 w-full">
            <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-medium">Long Term Strategies</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Long-term investment strategies will appear here
              </p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="tech">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-gray-200 dark:border-gray-700 w-full">
            <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-medium">
                Technology Focus Strategies
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Technology-focused investment strategies will appear here
              </p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="dividend">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-gray-200 dark:border-gray-700 w-full">
            <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-medium">
                Dividend Growth Strategies
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Dividend growth investment strategies will appear here
              </p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="esg">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-gray-200 dark:border-gray-700 w-full">
            <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-medium">ESG Strategies</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                ESG investment strategies will appear here
              </p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="diversified">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-gray-200 dark:border-gray-700">
            <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-medium">
                Diversification Strategies
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Diversified investment strategies will appear here
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
