import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, LineChart } from "lucide-react"

export default function BacktestingModule() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Backtesting Results</h2>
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
          <Button>Run New Test</Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>Historical performance against benchmark (S&P 500)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] rounded-md border border-dashed p-4">
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center">
                <LineChart className="h-8 w-8 text-muted-foreground" />
                <h3 className="text-lg font-medium">Performance Chart</h3>
                <p className="text-sm text-muted-foreground">Your strategy performance chart will appear here</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cumulative Return</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+68.5%</div>
            <p className="text-xs text-muted-foreground">vs. +54.2% benchmark</p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-1 w-[68.5%] rounded-full bg-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Annualized Return</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12.4%</div>
            <p className="text-xs text-muted-foreground">vs. +10.1% benchmark</p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-1 w-[62%] rounded-full bg-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.85</div>
            <p className="text-xs text-muted-foreground">vs. 1.42 benchmark</p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-1 w-[75%] rounded-full bg-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Max Drawdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-18.2%</div>
            <p className="text-xs text-muted-foreground">vs. -22.5% benchmark</p>
            <div className="mt-4 h-1 w-full rounded-full bg-muted">
              <div className="h-1 w-[45%] rounded-full bg-yellow-500" />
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
            <div className="h-[300px] rounded-md border border-dashed p-4">
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-center">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <h3 className="text-lg font-medium">Monthly Returns Chart</h3>
                  <p className="text-sm text-muted-foreground">Monthly returns visualization will appear here</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Beta</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">0.92</span>
                  <span className="text-xs text-muted-foreground">Lower volatility than market</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Alpha</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">2.3%</span>
                  <span className="text-xs text-muted-foreground">Outperformance vs. benchmark</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Standard Deviation</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">14.2%</span>
                  <span className="text-xs text-muted-foreground">vs. 15.8% benchmark</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Sortino Ratio</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">2.1</span>
                  <span className="text-xs text-muted-foreground">vs. 1.7 benchmark</span>
                </div>
              </div>
            </div>
            <div className="rounded-md bg-muted p-4">
              <h4 className="font-medium">Risk Assessment</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                Your strategy demonstrates better risk-adjusted returns than the benchmark with lower volatility. The
                positive alpha indicates skill in security selection or market timing.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}