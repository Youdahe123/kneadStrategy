import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Handle, Position } from "@xyflow/react";
import { useCallback, useState, useEffect } from "react";
import { ChevronDown, ArrowDown, ArrowUp } from "lucide-react";

interface LogicNodeData {
  logicType?: string;
  condition?: string;
  value?: string;
  label?: string;
  onChange?: (nodeId: string, data: Record<string, unknown>) => void;
  id?: string;
}

const LogicNode = ({ data, id }: { data: LogicNodeData; id: string }) => {
  const [logicType, setLogicType] = useState(data.logicType || "if");
  const [condition, setCondition] = useState(data.condition || "greater");
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Update local state when props change
    setLogicType(data.logicType || "if");
    setCondition(data.condition || "greater");
  }, [data.logicType, data.condition]);

  const updateNodeData = useCallback(
    (updates: Partial<LogicNodeData>) => {
      if (data.onChange) {
        const newData = { ...data, ...updates };
        data.onChange(id, newData);
      }
    },
    [data, id]
  );

  const handleLogicTypeChange = (value: string) => {
    setLogicType(value);
    updateNodeData({ logicType: value });
  };

  const handleConditionChange = (value: string) => {
    setCondition(value);
    updateNodeData({ condition: value });
  };

  // Get condition display text
  const getConditionText = () => {
    if (condition === "greater") return "greater than";
    if (condition === "less") return "less than";
    if (condition === "equal") return "equal to";
    return condition;
  };

  // Get condition symbol
  const getConditionSymbol = () => {
    if (condition === "greater") return ">";
    if (condition === "less") return "<";
    if (condition === "equal") return "=";
    return condition;
  };

  const getFormattedContent = () => {
    if (logicType === "ifelse") {
      return `IF current price is ${getConditionText()} the moving average`;
    }
    return `IF condition ${getConditionSymbol()}`;
  };

  return (
    <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-[400px] transition-all duration-200 ease-in-out hover:shadow-xl">
      {/* Main header area */}
      <div
        className="bg-blue-600 text-white py-2 px-4 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1 font-medium text-sm whitespace-normal">
          {getFormattedContent()}
        </div>
        <ChevronDown
          className={`h-4 w-4 ml-2 transition-transform duration-300 ${isExpanded ? "transform rotate-180" : ""}`}
        />
      </div>

      {/* Condition display when collapsed */}
      {!isExpanded && logicType === "if" && (
        <div className="bg-white py-2 px-4 border-x border-b border-gray-200">
          <div className="text-sm font-medium text-gray-700">
            If true, execute top connection
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="border border-gray-200 border-t-0 bg-white">
          <div className="p-4">
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Logic Type
                </label>
                <Select value={logicType} onValueChange={handleLogicTypeChange}>
                  <SelectTrigger className="h-9 text-xs mt-1.5 shadow-sm">
                    <SelectValue placeholder="Select logic type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="if">If</SelectItem>
                    <SelectItem value="ifelse">If-Else</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Condition
                </label>
                <Select value={condition} onValueChange={handleConditionChange}>
                  <SelectTrigger className="h-9 text-xs mt-1.5 shadow-sm">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="greater">Greater Than &gt;</SelectItem>
                    <SelectItem value="less">Less Than &lt;</SelectItem>
                    <SelectItem value="equal">Equal To =</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {logicType === "ifelse" && (
                <div className="mt-2 bg-gray-50 p-3 rounded-md border border-gray-100">
                  <h3 className="text-xs font-semibold text-gray-600 mb-2">
                    Flow Paths
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-blue-600 h-3 w-3 rounded-full"></div>
                    <span className="text-xs text-gray-600 flex items-center">
                      True <ArrowUp className="h-3 w-3 mx-1" /> Top connection
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-300 h-3 w-3 rounded-full"></div>
                    <span className="text-xs text-gray-600 flex items-center">
                      False <ArrowDown className="h-3 w-3 mx-1" /> Bottom
                      connection
                    </span>
                  </div>
                </div>
              )}

              {logicType === "if" && (
                <div className="mt-2 bg-gray-50 p-3 rounded-md border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-600 h-3 w-3 rounded-full"></div>
                    <span className="text-xs text-gray-600 flex items-center">
                      True <ArrowUp className="h-3 w-3 mx-1" /> Top connection
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* If this is an ifelse node, show an ELSE label */}
      {logicType === "ifelse" && !isExpanded && (
        <div className="bg-white py-2 px-4 border-x border-b border-gray-200">
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">True:</span>
            <span className="text-sm font-medium text-blue-600">Top ↑</span>
          </div>
          <div className="flex justify-between border-t border-gray-100 mt-1 pt-1">
            <span className="text-sm text-gray-500">False:</span>
            <span className="text-sm font-medium text-blue-400">Bottom ↓</span>
          </div>
        </div>
      )}

      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 rounded-full -translate-x-[2px] bg-blue-600"
      />
      <Handle
        type="source"
        position={Position.Top}
        id="ifTrue"
        className="w-3 h-3 top-0 rounded-full -translate-y-[2px] bg-blue-600"
      />
      {(logicType === "if" || logicType === "ifelse") && (
        <Handle
          type="source"
          position={Position.Bottom}
          id="ifFalse"
          className="w-3 h-3 bottom-0 rounded-full translate-y-[2px] bg-blue-300"
        />
      )}
    </div>
  );
};

export default LogicNode;
