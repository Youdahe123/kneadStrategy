import { Node, Edge } from "../types/BlockTradingTypes";

export const strategyPerformance = {
  totalReturn: "+24.5%",
  annualizedReturn: "+12.8%",
  sharpeRatio: "1.86",
  maxDrawdown: "-10.4%",
  winRate: "67%",
  periodTested: "2023-01-01 to 2023-12-31",
};

export const initialNodes: Node[] = [
  {
    id: "1",
    type: "dataNode",
    position: { x: 100, y: 200 },
    data: {
      dataType: "price",
      symbol: "AAPL",
    },
  },
  {
    id: "2",
    type: "indicatorNode",
    position: { x: 300, y: 200 },
    data: {
      indicatorType: "sma",
      period: "20",
    },
  },
  {
    id: "3",
    type: "logicNode",
    position: { x: 600, y: 200 },
    data: {
      logicType: "ifelse",
      condition: "greater",
    },
  },
  {
    id: "4",
    type: "actionNode",
    position: { x: 600, y: 50 },
    data: {
      actionType: "buy",
      quantity: "100",
    },
  },
  {
    id: "5",
    type: "actionNode",
    position: { x: 600, y: 350 },
    data: {
      actionType: "sell",
      quantity: "100",
    },
  },
];

export const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    sourceHandle: "output",
    targetHandle: "input",
    animated: true,
    type: "step",
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    sourceHandle: "output",
    targetHandle: "input",
    animated: true,
    type: "step",
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    sourceHandle: "ifTrue",
    targetHandle: "input",
    animated: true,
    type: "step",
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    sourceHandle: "ifFalse",
    targetHandle: "input",
    animated: true,
    type: "step",
  },
];

export const blockCategories = [
  {
    name: "Market Data",
    description: "Start with market data to analyze",
    blocks: [
      {
        type: "dataNode",
        label: "Price Data",
        description: "Stock price data",
        defaultData: {
          dataType: "price",
          symbol: "AAPL",
        },
      },
      {
        type: "dataNode",
        label: "Volume",
        description: "Trading volume data",
        defaultData: {
          dataType: "volume",
          symbol: "AAPL",
        },
      },
    ],
  },
  {
    name: "Technical Analysis",
    description: "Add indicators to analyze market trends",
    blocks: [
      {
        type: "indicatorNode",
        label: "Moving Average",
        description: "Simple Moving Average",
        defaultData: {
          indicatorType: "sma",
          period: "20",
          source: "price",
        },
      },
      {
        type: "indicatorNode",
        label: "RSI",
        description: "Relative Strength Index",
        defaultData: {
          indicatorType: "rsi",
          period: "14",
          source: "price",
        },
      },
      {
        type: "indicatorNode",
        label: "Bollinger Bands",
        description: "Bollinger Bands indicator",
        defaultData: {
          indicatorType: "bollinger",
          period: "20",
          source: "price",
          stdDev: "2",
        },
      },
    ],
  },
  {
    name: "Strategy Logic",
    description: "Define your trading rules",
    blocks: [
      {
        type: "logicNode",
        label: "Comparison",
        description: "Compare values (>, <, =, etc.)",
        defaultData: {
          logicType: "if",
          condition: "greater",
          value: "0",
        },
      },
      {
        type: "logicNode",
        label: "If-Else",
        description: "Compare with true and false paths",
        defaultData: {
          logicType: "ifelse",
          condition: "greater",
          value: "0",
        },
      },
    ],
  },
  {
    name: "Trading Actions",
    description: "Execute trades based on your strategy",
    blocks: [
      {
        type: "actionNode",
        label: "Buy Order",
        description: "Place a buy order",
        defaultData: {
          actionType: "buy",
          quantity: "100",
          orderType: "market",
        },
      },
      {
        type: "actionNode",
        label: "Sell Order",
        description: "Place a sell order",
        defaultData: {
          actionType: "sell",
          quantity: "100",
          orderType: "market",
        },
      },
    ],
  },
];
