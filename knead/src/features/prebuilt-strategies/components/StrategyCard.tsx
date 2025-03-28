import { Strategy } from "@/features/prebuilt-strategies/types/StrategyTypes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface StrategyCardProps {
  strategy: Strategy;
  onPreview: (id: string) => void;
  onUseStrategy: (id: string) => void;
}

export default function StrategyCard({
  strategy,
  onPreview,
  onUseStrategy,
}: StrategyCardProps) {
  return (
    <Card className="flex flex-col bg-card text-card-foreground">
      <CardHeader>
        <CardTitle>{strategy.title}</CardTitle>
        <CardDescription>{strategy.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2 text-sm flex-grow">
        <div>
          <p className="text-muted-foreground">Annual Return</p>
          <p className="font-medium text-green-600 dark:text-green-500">
            {strategy.performance}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Risk Level</p>
          <p className="font-medium">{strategy.risk}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Category</p>
          <p className="font-medium">{strategy.category}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Users</p>
          <p className="font-medium">{strategy.users.toLocaleString()}+</p>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 mt-auto">
        <Button
          variant="outline"
          className="flex-1 h-10"
          onClick={() => onPreview(strategy.id)}
        >
          Preview
        </Button>
        <Button
          className="flex-1 h-10"
          onClick={() => onUseStrategy(strategy.id)}
        >
          Use Strategy
        </Button>
      </CardFooter>
    </Card>
  );
}
