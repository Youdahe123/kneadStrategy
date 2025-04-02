import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Handle, Position } from "@xyflow/react";

interface ActionNodeData {
  actionType?: string;
  quantity?: string;
  orderType?: string;
  value?: string;
}

const ActionNode = ({ data }: { data: ActionNodeData }) => {
  return (
    <div className="rounded-md border border-green-400 bg-green-50 dark:bg-green-950 shadow-md p-2 w-52">
      <div className="text-sm font-medium text-green-800 dark:text-green-300 mb-2">
        Action
      </div>
      <div className="flex flex-col gap-2">
        <Select defaultValue={data.actionType || "buy"}>
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue placeholder="Select action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="buy">Buy</SelectItem>
            <SelectItem value="sell">Sell</SelectItem>
            <SelectItem value="stopLoss">Set Stop Loss</SelectItem>
            <SelectItem value="takeProfit">Take Profit</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Label className="text-xs">Quantity:</Label>
          <Input
            placeholder="100"
            defaultValue={data.quantity || "100"}
            className="h-8 text-xs w-20"
          />
        </div>
        {(data.actionType === "stopLoss" ||
          data.actionType === "takeProfit") && (
          <div className="flex items-center gap-2">
            <Label className="text-xs">Price/Percentage:</Label>
            <Input
              placeholder="5%"
              defaultValue={data.value || "5%"}
              className="h-8 text-xs w-20"
            />
          </div>
        )}
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 bg-green-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 bg-green-500"
      />
    </div>
  );
};

export default ActionNode;
