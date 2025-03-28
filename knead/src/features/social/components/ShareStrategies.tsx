import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ShareStrategies() {
  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Share Your Strategies</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Share your successful trading strategies with other investors.
            Showcase your performance and receive feedback from the community.
          </p>
        </div>
        <Button>Create New Post</Button>
      </div>

      <Card className="bg-card text-card-foreground">
        <CardHeader>
          <CardTitle>Share with the Community</CardTitle>
          <CardDescription>
            Share your trading strategies and insights with other Knead users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
            <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
              <Share2 className="h-8 w-8" />
              <h3 className="text-lg font-medium">Strategy Sharing</h3>
              <p className="text-sm">
                Your strategy sharing interface will appear here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
