import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Position, Handle } from "@xyflow/react";
import { ChevronDown, LineChart } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface IndicatorNodeData {
  indicatorType?: string;
  period?: string;
  source?: string;
  stdDev?: string;
  onChange?: (nodeId: string, data: Record<string, unknown>) => void;
}

const IndicatorNode = ({
  data,
  id,
}: {
  data: IndicatorNodeData;
  id: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [indicatorType, setIndicatorType] = useState(
    data.indicatorType || "sma"
  );
  const [period, setPeriod] = useState(data.period || "20");
  const [stdDev, setStdDev] = useState(data.stdDev || "2");

  useEffect(() => {
    // Update local state when props change
    setIndicatorType(data.indicatorType || "sma");
    setPeriod(data.period || "20");
    setStdDev(data.stdDev || "2");
  }, [data.indicatorType, data.period, data.stdDev]);

  const updateNodeData = useCallback(
    (updates: Partial<IndicatorNodeData>) => {
      if (data.onChange) {
        const newData = { ...data, ...updates };
        data.onChange(id, newData);
      }
    },
    [data, id]
  );

  const handleIndicatorTypeChange = (value: string) => {
    setIndicatorType(value);
    updateNodeData({ indicatorType: value });
  };

  const handlePeriodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPeriod(e.target.value);
    updateNodeData({ period: e.target.value });
  };

  const handleStdDevChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStdDev(e.target.value);
    updateNodeData({ stdDev: e.target.value });
  };

  // Get the display name for the indicator
  const getIndicatorName = () => {
    const types: Record<string, string> = {
      sma: "Simple Moving Average",
      ema: "Exponential MA",
      rsi: "RSI",
      macd: "MACD",
      bollinger: "Bollinger Bands",
    };
    return types[indicatorType] || "Moving Average";
  };

  return (
    <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-[400px] transition-all duration-200 ease-in-out hover:shadow-xl">
      {/* Main header area */}
      <div
        className="bg-cyan-600 text-white py-2 px-4 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1 font-medium text-sm flex items-center">
          <LineChart className="h-3.5 w-3.5 mr-2 opacity-80" />
          {getIndicatorName()}
        </div>
        <ChevronDown
          className={`h-4 w-4 ml-2 transition-transform duration-300 ${isExpanded ? "transform rotate-180" : ""}`}
        />
      </div>

      {/* Period display when collapsed */}
      {!isExpanded && (
        <div className="bg-white py-2 px-4 border-x border-b border-gray-200">
          <div className="flex items-center">
            <span className="text-sm text-gray-500">Period:</span>
            <span className="text-sm font-medium text-gray-700 ml-2">
              {period}
            </span>
          </div>
        </div>
      )}

      {/* Expanded content */}
      {isExpanded && (
        <div className="border border-gray-200 border-t-0 bg-white">
          <div className="p-4">
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Indicator Type
                </label>
                <Select
                  value={indicatorType}
                  onValueChange={handleIndicatorTypeChange}
                >
                  <SelectTrigger className="h-9 text-xs mt-1.5 shadow-sm">
                    <SelectValue placeholder="Select indicator" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sma">Simple Moving Average</SelectItem>
                    <SelectItem value="ema">Exponential MA</SelectItem>
                    <SelectItem value="rsi">RSI</SelectItem>
                    <SelectItem value="macd">MACD</SelectItem>
                    <SelectItem value="bollinger">Bollinger Bands</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Period
                </label>
                <Input
                  placeholder="20"
                  value={period}
                  onChange={handlePeriodChange}
                  className="h-9 text-xs mt-1.5 shadow-sm"
                  type="number"
                  min="1"
                />
              </div>

              {indicatorType === "bollinger" && (
                <div>
                  <label className="text-xs text-gray-500 font-medium">
                    Standard Deviation
                  </label>
                  <Input
                    placeholder="2"
                    value={stdDev}
                    onChange={handleStdDevChange}
                    className="h-9 text-xs mt-1.5 shadow-sm"
                    type="number"
                    min="0.1"
                    step="0.1"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 rounded-full -translate-x-[2px] bg-cyan-600"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 rounded-full translate-x-[2px] bg-cyan-600"
      />
    </div>
  );
};

export default IndicatorNode;
