import { useCallback, useState, useMemo } from "react";
import {
  ReactFlow,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ChevronLeft,
  ChevronRight,
  Info,
  PieChart,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  nodeTypes,
  NodeType,
  Node,
  Edge,
} from "@/features/block-trading/types/BlockTradingTypes";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useStrategyValidation } from "@/features/block-trading/hooks/useStrategyValidation";
import { ValidationIndicator } from "@/features/block-trading/components/ValidationIndicator";

import {
  strategyPerformance,
  initialNodes,
  initialEdges,
  blockCategories,
} from "@/features/block-trading/constants";

const PerformanceDisplay = () => {
  return (
    <Card className="bg-card text-card-foreground">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Strategy Performance</CardTitle>
            <CardDescription>
              Backtest results based on historical data
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <Label htmlFor="trading-mode" className="text-sm">
                Paper
              </Label>
              <Switch id="trading-mode" />
              <Label htmlFor="trading-mode" className="text-sm">
                Live
              </Label>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-4">
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">Total Return</span>
            <span className="text-xl font-bold text-green-600">
              {strategyPerformance.totalReturn}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">
              Annualized Return
            </span>
            <span className="text-xl font-bold text-green-600">
              {strategyPerformance.annualizedReturn}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">Sharpe Ratio</span>
            <span className="text-xl font-bold">
              {strategyPerformance.sharpeRatio}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">Max Drawdown</span>
            <span className="text-xl font-bold text-red-600">
              {strategyPerformance.maxDrawdown}
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-[200px] border border-dashed border-border rounded-md p-4 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
              <PieChart className="h-8 w-8" />
              <h3 className="text-lg font-medium">Performance Chart</h3>
              <p className="text-sm">Strategy performance visualization</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground">
                Period Tested
              </span>
              <span className="text-sm">
                {strategyPerformance.periodTested}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground">Win Rate</span>
              <span className="text-sm font-medium">
                {strategyPerformance.winRate}
              </span>
            </div>
            <div className="rounded-md bg-muted p-4">
              <h4 className="font-medium">Strategy Analysis</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                This strategy performs well in trending markets but may struggle
                during high volatility. Consider adding additional filters to
                improve performance during market downturns.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
          Export Backtest Results
        </Button>
      </CardFooter>
    </Card>
  );
};

const StrategyBlockEditor = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeType, setSelectedNodeType] =
    useState<NodeType>("dataNode");
  const [showTutorial, setShowTutorial] = useState(true);
  const [isBlocksMinimized, setIsBlocksMinimized] = useState(false);
  const { screenToFlowPosition } = useReactFlow();
  const { validateStrategy } = useStrategyValidation();

  const validationResult = useMemo(() => {
    return validateStrategy(nodes, edges);
  }, [nodes, edges, validateStrategy]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onAddNode = useCallback(
    (
      type: NodeType,
      position: { x: number; y: number },
      blockType?: string
    ) => {
      const blockDefinition = blockCategories
        .flatMap((category) => category.blocks)
        .find(
          (block) =>
            block.type === type && (!blockType || block.label === blockType)
        );

      const newNode = {
        id: `node_${Date.now()}`,
        type,
        position,
        data: blockDefinition?.defaultData || {
          dataType: "price",
          symbol: "",
        },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes]
  );

  const onDragStart = (
    event: React.DragEvent,
    type: NodeType,
    categoryName: string,
    blockLabel: string
  ) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ type, blockLabel })
    );
    event.dataTransfer.effectAllowed = "move";

    // Create a hidden preview element
    const preview = document.createElement("div");
    preview.style.position = "absolute";
    preview.style.top = "-9999px";
    preview.style.left = "-9999px";
    preview.style.width = "200px";
    preview.style.height = "32px";
    preview.style.borderRadius = "6px";
    preview.style.padding = "6px 12px";
    preview.style.fontSize = "14px";
    preview.style.display = "flex";
    preview.style.alignItems = "center";
    preview.style.justifyContent = "flex-start";
    preview.style.backgroundColor =
      type === "dataNode"
        ? "rgb(239, 246, 255)"
        : type === "indicatorNode"
          ? "rgb(236, 254, 255)"
          : type === "logicNode"
            ? "rgb(250, 245, 255)"
            : type === "actionNode"
              ? "rgb(240, 253, 244)"
              : "rgb(255, 251, 235)";
    preview.style.color =
      type === "dataNode"
        ? "rgb(29, 78, 216)"
        : type === "indicatorNode"
          ? "rgb(8, 145, 178)"
          : type === "logicNode"
            ? "rgb(126, 34, 206)"
            : type === "actionNode"
              ? "rgb(22, 163, 74)"
              : "rgb(180, 83, 9)";
    preview.style.border = "1px solid rgba(0, 0, 0, 0.1)";
    preview.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.05)";
    preview.textContent = blockLabel;

    document.body.appendChild(preview);
    event.dataTransfer.setDragImage(preview, 0, 0);

    // Clean up the preview after drag ends
    setTimeout(() => {
      document.body.removeChild(preview);
    }, 0);
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const { type, blockLabel } = JSON.parse(
      event.dataTransfer.getData("application/reactflow")
    );
    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });
    onAddNode(type as NodeType, position, blockLabel);
  };

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Visual Strategy Builder</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Create trading strategies by connecting blocks. Start with data, add
            indicators, apply logic, and define actions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowTutorial(!showTutorial)}
          >
            {showTutorial ? "Hide Tutorial" : "Show Tutorial"}
          </Button>
          <Button variant="outline">Save Draft</Button>
          <Button>Run Backtest</Button>
        </div>
      </div>

      {showTutorial && (
        <Card className="mb-4">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-md font-medium">
                Getting Started
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTutorial(false)}
                className="h-6 w-6 p-0"
              >
                ×
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">1. Data Blocks</h4>
                <p className="text-xs text-muted-foreground">
                  Start with market data like price, volume, or fundamentals
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium">2. Indicators</h4>
                <p className="text-xs text-muted-foreground">
                  Add technical indicators to analyze the data
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium">3. Logic</h4>
                <p className="text-xs text-muted-foreground">
                  Define conditions and rules for your strategy
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium">4. Actions</h4>
                <p className="text-xs text-muted-foreground">
                  Specify buy/sell orders and position management
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0">
                  <div className="p-1 rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium">Validation Indicator</h4>
                  <p className="text-xs text-muted-foreground">
                    Look for the validation indicator in the bottom-right
                    corner. It shows a green checkmark when your strategy is
                    valid, or a yellow alert when it needs adjustments. Hover
                    over it to see specific issues that need to be fixed.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="h-[600px] w-full border rounded-md overflow-hidden shadow-sm relative">
        <div className="flex h-full">
          <div
            className={`bg-card border-r border-border transition-all duration-200 ease-in-out ${isBlocksMinimized ? "w-10" : "w-72"} flex flex-col`}
          >
            <div
              className={`flex items-center ${isBlocksMinimized ? "justify-center" : "justify-between"} p-3 border-b border-border flex-shrink-0`}
            >
              {!isBlocksMinimized && (
                <h3 className="font-medium text-sm">Strategy Blocks</h3>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsBlocksMinimized(!isBlocksMinimized)}
                className="h-6 w-6 p-0"
              >
                {isBlocksMinimized ? (
                  <ChevronRight size={16} />
                ) : (
                  <ChevronLeft size={16} />
                )}
              </Button>
            </div>

            {!isBlocksMinimized ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {blockCategories.map((category) => (
                  <div key={category.name} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm">{category.name}</h4>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info size={14} className="text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-xs">{category.description}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="space-y-1">
                      {category.blocks.map((block) => (
                        <TooltipProvider key={block.label}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                className={`w-full justify-start text-sm ${
                                  block.type === "dataNode"
                                    ? "bg-blue-50 hover:bg-blue-100 text-blue-700"
                                    : block.type === "indicatorNode"
                                      ? "bg-cyan-50 hover:bg-cyan-100 text-cyan-700"
                                      : block.type === "logicNode"
                                        ? "bg-purple-50 hover:bg-purple-100 text-purple-700"
                                        : block.type === "actionNode"
                                          ? "bg-green-50 hover:bg-green-100 text-green-700"
                                          : "bg-amber-50 hover:bg-amber-100 text-amber-700"
                                }`}
                                draggable
                                onDragStart={(e) =>
                                  onDragStart(
                                    e,
                                    block.type as NodeType,
                                    category.name,
                                    block.label
                                  )
                                }
                              >
                                {block.label}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="text-xs">{block.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="border-t border-border pt-2">
                  <h3 className="font-medium text-sm mb-1">Tips</h3>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Start with market data and add indicators</li>
                    <li>• Use logic blocks to define your strategy rules</li>
                    <li>• End with action blocks to execute trades</li>
                    <li>• Connect blocks by dragging from handles</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div
                className="flex-1 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsBlocksMinimized(false)}
              />
            )}
          </div>

          <div className="flex-1">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView
              defaultViewport={{ x: 0, y: 0, zoom: 1 }}
              onDrop={onDrop}
              onDragOver={onDragOver}
            >
              <Background />
            </ReactFlow>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Strategy Performance
            </CardTitle>
            <CardDescription>
              Backtest results based on historical data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Total Return</p>
                <p className="text-lg font-medium">
                  {strategyPerformance.totalReturn}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Win Rate</p>
                <p className="text-lg font-medium">
                  {strategyPerformance.winRate}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Generated Code
            </CardTitle>
            <CardDescription>
              Automatic code translation of your visual strategy
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md overflow-auto text-xs">
              {`// Auto-generated strategy code
function executeStrategy(data) {
  // Get market data
  const price = data.getPrice('AAPL');
  const sma20 = data.getIndicator('sma', 'AAPL', 20);
  
  // Trading logic
  if (price > sma20) {
    // Execute buy order
    const quantity = 100;
    data.createOrder('buy', 'AAPL', quantity, 'market');
  } else {
    // Execute sell order
    const quantity = 100;
    data.createOrder('sell', 'AAPL', quantity, 'market');
  }
  
  return {
    status: 'success',
    message: 'Strategy executed successfully'
  };
}`}
            </pre>
          </CardContent>
        </Card>
      </div>

      <ValidationIndicator
        isValid={validationResult.isValid}
        message={validationResult.message}
        issues={validationResult.issues}
      />
    </div>
  );
};

export default StrategyBlockEditor;
