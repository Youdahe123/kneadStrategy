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
    <div className="grid gap-6 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Backtesting Results
        </h2>
        <div className="flex items-center gap-2">
          <Select defaultValue="5y">
            <SelectTrigger className="w-[180px]">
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
          <Button variant="brand">Run New Test</Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>
            Historical performance against benchmark (S&P 500)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] border border-dashed border-gray-200 dark:border-gray-700 rounded-md p-4">
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
                <LineChart size={32} color="#6b7280" />
                <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                  Performance Chart
                </h3>
                <p>Your strategy performance chart will appear here</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Cumulative Return
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              +68.5%
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 m-0">
              vs. +54.2% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Annualized Return
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              +12.4%
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 m-0">
              vs. +10.1% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              1.85
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 m-0">
              vs. 1.42 benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              <div className="h-full w-[62%] rounded-full bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Max Drawdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-500">
              -18.2%
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 m-0">
              vs. -22.5% benchmark
            </p>
            <div className="mt-4 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              {" "}
              <div className="h-full w-[45%] rounded-full bg-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Returns (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] border border-dashed border-gray-200 dark:border-gray-700 rounded-md p-4">
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-center text-gray-500 dark:text-gray-400">
                  <BarChart3 size={32} color="#6b7280" />
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 500 }}>
                    Monthly Returns Chart
                  </h3>
                  <p>Monthly returns visualization will appear here</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 m-0">
                    Beta
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      0.92
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Lower volatility than market
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 m-0">
                    Alpha
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      2.3%
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Outperformance vs. benchmark
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 m-0">
                    Standard Deviation
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      14.2%
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      vs. 15.8% benchmark
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 m-0">
                    Sortino Ratio
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      2.1
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      vs. 1.7 benchmark
                    </span>
                  </div>
                </div>
              </div>
              <div className="rounded-md bg-gray-100 dark:bg-gray-700 p-4">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 m-0">
                  Risk Assessment
                </h4>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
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
