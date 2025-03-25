import { useState } from "react";
import SimpleTradeForm from "@/components/trading/trade-form";
import TradeHistory from "@/components/trading/trade-history";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LineChart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Trade() {
  const [activeTab, setActiveTab] = useState("trade");

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div className="flex flex-col mb-4 sm:mb-0">
          <h2 className="text-2xl font-bold">Paper Trading</h2>
          <p className="text-muted-foreground text-xs mt-1">
            {activeTab === "trade"
              ? "Place orders directly on the Knead paper trading platform. Enter a ticker symbol and specify your trade details to execute orders immediately."
              : "View and manage your paper trading orders"}
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="trade">Place Trade</TabsTrigger>
          <TabsTrigger value="history">Order History</TabsTrigger>
        </TabsList>

        <TabsContent value="trade" className="w-full">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-1">
              <SimpleTradeForm />
            </div>

            <div className="md:col-span-1 my-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Market Overview</CardTitle>
                  <CardDescription>
                    Latest price data for your selected symbol
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] border border-dashed border-border rounded-md p-4">
                    <div className="flex h-full items-center justify-center">
                      <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                        <LineChart size={32} />
                        <h3 className="text-lg font-medium">Price Chart</h3>
                        <p>Enter a symbol above to see price data</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Coming soon: Real-time price charts for selected
                          symbols
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">Last Price</h4>
                        <span className="text-lg font-bold">--</span>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">Change</h4>
                        <span className="text-lg font-bold">--</span>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">Day Range</h4>
                        <span className="text-sm">-- / --</span>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">Volume</h4>
                        <span className="text-sm">--</span>
                      </div>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="w-full">
          <TradeHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}
