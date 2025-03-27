import { CommunityStrategy } from "../types/SocialTypes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThumbsUp, MessageSquare } from "lucide-react";

interface StrategyCardProps {
  strategy: CommunityStrategy;
  onLike: (id: string) => void;
}

export default function StrategyCard({ strategy, onLike }: StrategyCardProps) {
  return (
    <Card className="bg-card text-card-foreground">
      <CardHeader>
        <div className="flex items-center gap-2">
          <img
            className="rounded-full"
            src={strategy.avatar || "/assets/placeholder-user.png"}
            alt={strategy.author}
            width={40}
            height={40}
          />
          <div>
            <CardTitle className="text-base">{strategy.title}</CardTitle>
            <CardDescription>by {strategy.author}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{strategy.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-green-600 dark:text-green-500">
              {strategy.performance}
            </span>
            <span className="text-xs text-muted-foreground">YTD Return</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              <span>{strategy.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span>{strategy.comments}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1" onClick={() => {}}>
          View Details
        </Button>
        <Button className="flex-1" onClick={() => onLike(strategy.id)}>
          Clone Strategy
        </Button>
      </CardFooter>
    </Card>
  );
}
