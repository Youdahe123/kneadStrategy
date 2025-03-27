import { BarChart3, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { useBacktesting } from "../hooks/useBacktesting";
import { TimeperiodOption } from "../types/BacktestingTypes";
import BacktestMetrics from "./BacktestMetrics";

export default function BacktestingModule() {
  const {
    backtestResult,
    isLoading,
    error,
    selectedPeriod,
    setSelectedPeriod,
    runBacktest,
    exportResults,
  } = useBacktesting();

  const handlePeriodChange = (value: string) => {
    const period = value as TimeperiodOption;
    setSelectedPeriod(period);
    runBacktest("default-strategy", period);
  };

  const handleExport = () => {
    exportResults("csv");
  };

  const handleRunNewTest = () => {
    runBacktest("default-strategy", selectedPeriod);
  };

  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Backtesting Results</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Analyze the historical performance of your strategy against
            benchmarks. Test how your portfolio would have performed during
            different market conditions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-[180px] bg-background border-input">
              <SelectValue placeholder="Time Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1y">1 Year</SelectItem>
              <SelectItem value="3y">3 Years</SelectItem>
              <SelectItem value="5y">5 Years</SelectItem>
              <SelectItem value="10y">10 Years</SelectItem>
              <SelectItem value="max">Max</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleExport}>
            Export
          </Button>
          <Button onClick={handleRunNewTest}>
            {isLoading ? "Running..." : "Run New Test"}
          </Button>
        </div>
      </div>

      {/* Performance Overview */}
      <Card className="bg-card text-card-foreground">
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>
            Historical performance against benchmark (S&P 500)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] border border-dashed border-border rounded-md p-4">
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <LineChart size={32} />
                <h3 className="text-lg font-medium">Performance Chart</h3>
                <p>Your strategy performance chart will appear here</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics */}
      {backtestResult && <BacktestMetrics metrics={backtestResult.metrics} />}

      {/* Monthly Returns & Risk Analysis */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card text-card-foreground">
          <CardHeader>
            <CardTitle>Monthly Returns (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] border border-dashed border-border rounded-md p-4">
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                  <BarChart3 size={32} />
                  <h3 className="text-lg font-medium">Monthly Returns Chart</h3>
                  <p>Monthly returns visualization will appear here</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card text-card-foreground">
          <CardHeader>
            <CardTitle>Risk Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            {backtestResult && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-foreground m-0">
                      Beta
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-foreground">
                        {backtestResult.riskAnalysis.beta}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Lower volatility than market
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-foreground m-0">
                      Alpha
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-foreground">
                        {backtestResult.riskAnalysis.alpha}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Outperformance vs. benchmark
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-foreground m-0">
                      Standard Deviation
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-foreground">
                        {backtestResult.riskAnalysis.standardDeviation}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        vs. 15.8% benchmark
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-foreground m-0">
                      Sortino Ratio
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-foreground">
                        {backtestResult.riskAnalysis.sortinoRatio}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        vs. 1.7 benchmark
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rounded-md bg-muted p-4">
                  <h4 className="font-medium text-foreground m-0">
                    Risk Assessment
                  </h4>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {backtestResult.riskAnalysis.description}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
