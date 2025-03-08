import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PieChart } from "lucide-react"

export default function StrategyBuilder() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">AI Strategy Builder</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline">Save Draft</Button>
          <Button>Run Simulation</Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Strategy Parameters</CardTitle>
            <CardDescription>Define your investment goals and risk preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="strategy-name" className="text-sm font-medium">
                Strategy Name
              </label>
              <Input id="strategy-name" placeholder="My Growth Strategy" />
            </div>
            <div className="space-y-2">
              <label htmlFor="investment-goal" className="text-sm font-medium">
                Investment Goal
              </label>
              <Select defaultValue="growth">
                <SelectTrigger>
                  <SelectValue placeholder="Select goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="growth">Long-term Growth</SelectItem>
                  <SelectItem value="income">Income Generation</SelectItem>
                  <SelectItem value="preservation">Capital Preservation</SelectItem>
                  <SelectItem value="speculation">Speculation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label htmlFor="risk-tolerance" className="text-sm font-medium">
                Risk Tolerance
              </label>
              <Select defaultValue="moderate">
                <SelectTrigger>
                  <SelectValue placeholder="Select risk level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="aggressive">Aggressive</SelectItem>
                  <SelectItem value="very-aggressive">Very Aggressive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label htmlFor="time-horizon" className="text-sm font-medium">
                Time Horizon
              </label>
              <Select defaultValue="5-10">
                <SelectTrigger>
                  <SelectValue placeholder="Select time horizon" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-2">0-2 years (Short Term)</SelectItem>
                  <SelectItem value="3-5">3-5 years (Medium Term)</SelectItem>
                  <SelectItem value="5-10">5-10 years (Long Term)</SelectItem>
                  <SelectItem value="10+">10+ years (Very Long Term)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>AI Strategy Assistant</CardTitle>
            <CardDescription>Describe your strategy in natural language</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="I want a diversified portfolio focused on technology and healthcare sectors with moderate risk and a 5-10 year horizon. I prefer companies with strong ESG ratings and stable dividend growth."
              className="min-h-[200px]"
            />
            <div className="flex items-center gap-2">
              <Button className="w-full">Generate Strategy</Button>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Strategy Composition</CardTitle>
            <CardDescription>AI-generated asset allocation based on your preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex h-[300px] items-center justify-center rounded-md border border-dashed p-4">
                <div className="flex flex-col items-center gap-2 text-center">
                  <PieChart className="h-8 w-8 text-muted-foreground" />
                  <h3 className="text-lg font-medium">Asset Allocation</h3>
                  <p className="text-sm text-muted-foreground">
                    Your asset allocation chart will appear here after generating a strategy
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-blue-500" />
                      <span className="text-sm font-medium">US Equities</span>
                    </div>
                    <span className="text-sm">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-green-500" />
                      <span className="text-sm font-medium">International Equities</span>
                    </div>
                    <span className="text-sm">25%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-yellow-500" />
                      <span className="text-sm font-medium">Fixed Income</span>
                    </div>
                    <span className="text-sm">15%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-purple-500" />
                      <span className="text-sm font-medium">Alternative Investments</span>
                    </div>
                    <span className="text-sm">10%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-gray-500" />
                      <span className="text-sm font-medium">Cash</span>
                    </div>
                    <span className="text-sm">5%</span>
                  </div>
                </div>
                <div className="rounded-md bg-muted p-4">
                  <h4 className="font-medium">AI Insights</h4>
                  <p className="mt-2 text-sm text-muted-foreground">
                    This balanced allocation provides exposure to growth sectors while maintaining diversification. The
                    technology and healthcare focus aligns with your long-term growth objectives while the fixed income
                    portion helps reduce overall portfolio volatility.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              Refine Strategy
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}