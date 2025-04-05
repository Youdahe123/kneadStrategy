import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Position, Handle } from "@xyflow/react";
import { ChevronDown, Database } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface DataNodeProps {
  dataType?: string;
  symbol?: string;
  onChange?: (nodeId: string, data: Record<string, unknown>) => void;
}

const DataNode = ({ data, id }: { data: DataNodeProps; id: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [dataType, setDataType] = useState(data.dataType || "price");
  const [symbol, setSymbol] = useState(data.symbol || "AAPL");

  useEffect(() => {
    // Update local state when props change
    setDataType(data.dataType || "price");
    setSymbol(data.symbol || "AAPL");
  }, [data.dataType, data.symbol]);

  const updateNodeData = useCallback(
    (updates: Partial<DataNodeProps>) => {
      if (data.onChange) {
        const newData = { ...data, ...updates };
        data.onChange(id, newData);
      }
    },
    [data, id]
  );

  const handleDataTypeChange = (value: string) => {
    setDataType(value);
    updateNodeData({ dataType: value });
  };

  const handleSymbolChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSymbol(e.target.value);
    updateNodeData({ symbol: e.target.value });
  };

  // Get display title based on the current state
  const getTitle = () => {
    return dataType === "price" ? "Get Price" : "Get Volume";
  };

  return (
    <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-[400px] transition-all duration-200 ease-in-out hover:shadow-xl">
      {/* Main header area */}
      <div
        className="bg-blue-600 text-white py-2 px-4 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1 font-medium text-sm flex items-center">
          <Database className="h-3.5 w-3.5 mr-2 opacity-80" />
          {getTitle()}
        </div>
        <ChevronDown
          className={`h-4 w-4 ml-2 transition-transform duration-300 ${isExpanded ? "transform rotate-180" : ""}`}
        />
      </div>

      {/* Symbol display when collapsed */}
      {!isExpanded && (
        <div className="bg-white py-2 px-4 border-x border-b border-gray-200">
          <div className="text-sm font-medium text-gray-700">{symbol}</div>
        </div>
      )}

      {/* Expanded content */}
      {isExpanded && (
        <div className="border border-gray-200 border-t-0 bg-white">
          <div className="p-4">
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Data Type
                </label>
                <Select value={dataType} onValueChange={handleDataTypeChange}>
                  <SelectTrigger className="h-9 text-xs mt-1.5 shadow-sm">
                    <SelectValue placeholder="Select data type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Get Price</SelectItem>
                    <SelectItem value="volume">Get Volume</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Symbol
                </label>
                <Input
                  placeholder="Symbol (e.g. AAPL)"
                  value={symbol}
                  onChange={handleSymbolChange}
                  className="h-9 text-xs mt-1.5 shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 rounded-full translate-x-[2px] bg-blue-600"
      />
    </div>
  );
};

export default DataNode;
