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

export default function BacktestingModule() {
  return (
    <div className="grid gap-6 max-w-7xl  bg-background text-foreground p-6">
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
          <Select defaultValue="5y">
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
          <Button variant="outline">Export</Button>
          <Button>Run New Test</Button>
        </div>
      </div>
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
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-card text-card-foreground">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Cumulative Return
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              +68.5%
            </div>
            <p className="text-xs text-muted-foreground m-0">
              vs. +54.2% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Annualized Return
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              +12.4%
            </div>
            <p className="text-xs text-muted-foreground m-0">
              vs. +10.1% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              1.85
            </div>
            <p className="text-xs text-muted-foreground m-0">
              vs. 1.42 benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Max Drawdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              -18.2%
            </div>
            <p className="text-xs text-muted-foreground m-0">
              vs. -22.5% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-full w-[45%] rounded-full bg-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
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
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-foreground m-0">
                    Beta
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">
                      0.92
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
                      2.3%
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
                      14.2%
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
                      2.1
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
                  Your strategy demonstrates better risk-adjusted returns than
                  the benchmark with lower volatility. The positive alpha
                  indicates skill in security selection or market timing.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
