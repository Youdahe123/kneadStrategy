import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Handle, Position } from "@xyflow/react";
import { ChevronDown, ShoppingCart, TrendingDown } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface ActionNodeData {
  actionType?: string;
  quantity?: string;
  orderType?: string;
  value?: string;
  onChange?: (nodeId: string, data: Record<string, unknown>) => void;
}

const ActionNode = ({ data, id }: { data: ActionNodeData; id: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [actionType, setActionType] = useState(data.actionType || "buy");
  const [quantity, setQuantity] = useState(data.quantity || "100");

  useEffect(() => {
    // Update local state when props change
    setActionType(data.actionType || "buy");
    setQuantity(data.quantity || "100");
  }, [data.actionType, data.quantity]);

  const updateNodeData = useCallback(
    (updates: Partial<ActionNodeData>) => {
      if (data.onChange) {
        const newData = { ...data, ...updates };
        data.onChange(id, newData);
      }
    },
    [data, id]
  );

  const handleActionTypeChange = (value: string) => {
    setActionType(value);
    updateNodeData({ actionType: value });
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(e.target.value);
    updateNodeData({ quantity: e.target.value });
  };

  const isBuy = actionType === "buy";

  return (
    <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-[400px] transition-all duration-200 ease-in-out hover:shadow-xl">
      {/* Main header area */}
      <div
        className={`${isBuy ? "bg-green-600" : "bg-red-600"} text-white py-2 px-4 flex justify-between items-center cursor-pointer`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1 font-medium text-sm flex items-center">
          {isBuy ? (
            <ShoppingCart className="h-3.5 w-3.5 mr-2 opacity-80" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 mr-2 opacity-80" />
          )}
          {isBuy ? "Buy" : "Sell"}
        </div>
        <ChevronDown
          className={`h-4 w-4 ml-2 transition-transform duration-300 ${isExpanded ? "transform rotate-180" : ""}`}
        />
      </div>

      {/* Quantity display when collapsed */}
      {!isExpanded && (
        <div className="bg-white py-2 px-4 border-x border-b border-gray-200">
          <div className="flex items-center">
            <span className="text-sm text-gray-500">Quantity:</span>
            <span className="text-sm font-medium text-gray-700 ml-2">
              {quantity}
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
                  Order Type
                </label>
                <Select
                  value={actionType}
                  onValueChange={handleActionTypeChange}
                >
                  <SelectTrigger
                    className={`h-9 text-xs mt-1.5 shadow-sm ${isBuy ? "text-green-600" : "text-red-600"}`}
                  >
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buy" className="text-green-600">
                      Buy
                    </SelectItem>
                    <SelectItem value="sell" className="text-red-600">
                      Sell
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Quantity
                </label>
                <Input
                  placeholder="100"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="h-9 text-xs mt-1.5 shadow-sm"
                  type="number"
                  min="1"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className={`w-3 h-3 left-0 rounded-full -translate-x-[2px] ${isBuy ? "bg-green-600" : "bg-red-600"}`}
      />
    </div>
  );
};

export default ActionNode;
