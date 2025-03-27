import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PieChart } from "lucide-react";
import { AssetAllocation } from "../types/StrategyTypes";

interface StrategyCompositionProps {
  assetAllocation: AssetAllocation[] | null;
  insights: string | null;
  onRefineClick: () => void;
}

export default function StrategyComposition({
  assetAllocation,
  insights,
  onRefineClick,
}: StrategyCompositionProps) {
  const hasData = assetAllocation && assetAllocation.length > 0;

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Strategy Composition</CardTitle>
        <CardDescription>
          AI-generated asset allocation based on your preferences
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex h-[18.75rem] items-center justify-center rounded-md border border-dashed border-border p-4">
            {!hasData ? (
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <PieChart className="h-8 w-8" />
                <h3 className="text-lg font-medium">Asset Allocation</h3>
                <p className="text-sm text-muted-foreground">
                  Your asset allocation chart will appear here after generating
                  a strategy
                </p>
              </div>
            ) : (
              // Here you would implement your chart visualization
              // For now, just a placeholder message
              <div className="flex flex-col items-center gap-2 text-center">
                <PieChart className="h-8 w-8" />
                <h3 className="text-lg font-medium">Asset Allocation Chart</h3>
                <p className="text-sm text-muted-foreground">
                  (In a real app, this would be a chart visualization)
                </p>
              </div>
            )}
          </div>
          <CardContent className="flex flex-col gap-4">
            {hasData ? (
              <>
                <div className="flex flex-col gap-2">
                  {assetAllocation.map((asset, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-3 w-3 rounded-full ${asset.color}`}
                        />
                        <span className="text-sm font-medium">
                          {asset.assetClass}
                        </span>
                      </div>
                      <span className="text-sm">{asset.percentage}%</span>
                    </div>
                  ))}
                </div>
                {insights && (
                  <div className="rounded-md bg-muted p-4">
                    <h4 className="font-medium text-foreground">AI Insights</h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {insights}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-center text-muted-foreground">
                <p>Asset allocation details will appear here</p>
              </div>
            )}
          </CardContent>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          className="w-full"
          onClick={onRefineClick}
          disabled={!hasData}
        >
          Refine Strategy
        </Button>
      </CardFooter>
    </Card>
  );
}
