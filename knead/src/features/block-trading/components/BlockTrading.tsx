import { useCallback, useState } from "react";
import {
  ReactFlow,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  Panel,
  Connection,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { nodeTypes } from "@/features/block-trading/types/BlockTradingTypes";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PieChart } from "lucide-react";

const strategyPerformance = {
  totalReturn: "+24.5%",
  annualizedReturn: "+12.8%",
  sharpeRatio: "1.86",
  maxDrawdown: "-10.4%",
  winRate: "67%",
  periodTested: "2023-01-01 to 2023-12-31",
};

const initialNodes = [
  {
    id: "1",
    type: "dataNode",
    position: { x: 100, y: 100 },
    data: {
      dataType: "price",
      symbol: "AAPL",
    },
  },
  {
    id: "2",
    type: "indicatorNode",
    position: { x: 100, y: 250 },
    data: {
      indicatorType: "sma",
      period: "20",
    },
  },
  {
    id: "3",
    type: "logicNode",
    position: { x: 350, y: 175 },
    data: {
      logicType: "if",
      condition: "greater",
    },
  },
  {
    id: "4",
    type: "actionNode",
    position: { x: 600, y: 100 },
    data: {
      actionType: "buy",
      quantity: "100",
    },
  },
  {
    id: "5",
    type: "actionNode",
    position: { x: 600, y: 250 },
    data: {
      actionType: "sell",
      quantity: "100",
    },
  },
];

// Initial edges connecting the nodes
const initialEdges = [
  {
    id: "e1-3",
    source: "1",
    target: "3",
    sourceHandle: "output",
    targetHandle: "input",
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    sourceHandle: "output",
    targetHandle: "input",
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    sourceHandle: "output",
    targetHandle: "input",
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    sourceHandle: "ifFalse",
    targetHandle: "input",
  },
];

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

type NodeType =
  | "dataNode"
  | "indicatorNode"
  | "logicNode"
  | "actionNode"
  | "variableNode";

type NodeData = {
  dataType?: string;
  symbol?: string;
  indicatorType?: string;
  period?: string;
  logicType?: string;
  condition?: string;
  actionType?: string;
  quantity?: string;
  variableType?: string;
  name?: string;
};

const StrategyBlockEditor = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeType, setSelectedNodeType] =
    useState<NodeType>("dataNode");
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(true);

  // Handle connections between nodes
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Add a new node to the canvas
  const onAddNode = useCallback(() => {
    const nodeData = {
      dataNode: {
        dataType: "price",
        symbol: "",
      },
      indicatorNode: {
        indicatorType: "sma",
        period: "14",
      },
      logicNode: {
        logicType: "if",
        condition: "greater",
      },
      actionNode: {
        actionType: "buy",
        quantity: "100",
      },
      variableNode: {
        variableType: "set",
        name: "",
      },
    };

    const newNode = {
      id: `node_${Date.now()}`,
      type: selectedNodeType,
      position: { x: 100, y: 100 + nodes.length * 10 },
      data: nodeData[selectedNodeType as keyof typeof nodeData],
    };

    setNodes((nds) => [...nds, newNode]);
  }, [setNodes, nodes, selectedNodeType]);

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Visual Strategy Builder</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Create trading algorithms with a Scratch-style drag-and-drop
            interface. No coding required.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Save Draft</Button>
          <Button>Run Backtest</Button>
        </div>
      </div>

      <div className="h-[600px] w-full border rounded-md overflow-hidden shadow-sm relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />

          {/* Collapsible Panel */}
          <Panel position="top-left" className="flex">
            {isPanelCollapsed ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPanelCollapsed(false)}
                className="flex items-center gap-1 bg-card border border-border shadow-md"
              >
                <Plus size={16} />
                <span>Add Block</span>
                <ChevronRight size={14} />
              </Button>
            ) : (
              <div className="bg-card border border-border rounded-md shadow-md p-4 transition-all duration-200 ease-in-out">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-sm">Add Strategy Block</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsPanelCollapsed(true)}
                    className="h-6 w-6 p-0"
                  >
                    <ChevronLeft size={16} />
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Select
                      value={selectedNodeType}
                      onValueChange={(value: NodeType) =>
                        setSelectedNodeType(value)
                      }
                    >
                      <SelectTrigger id="nodeType" className="w-full">
                        <SelectValue placeholder="Select block type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dataNode">Data Block</SelectItem>
                        <SelectItem value="indicatorNode">
                          Indicator Block
                        </SelectItem>
                        <SelectItem value="logicNode">Logic Block</SelectItem>
                        <SelectItem value="actionNode">Action Block</SelectItem>
                        <SelectItem value="variableNode">
                          Variable Block
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={onAddNode} className="w-full mt-2">
                      Add Block
                    </Button>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h3 className="font-medium text-sm mb-2">Tips</h3>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Drag blocks to position them</li>
                      <li>• Connect blocks by dragging from handles</li>
                      <li>• Select blocks to edit properties</li>
                      <li>• Use the minimap for navigation</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </Panel>
        </ReactFlow>
      </div>

      <PerformanceDisplay />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            Generated Strategy Code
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
  );
};

export default StrategyBlockEditor;
