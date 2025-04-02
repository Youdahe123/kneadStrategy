import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Position, Handle } from "@xyflow/react";

interface IndicatorNodeData {
  indicatorType?: string;
  period?: string;
}

const IndicatorNode = ({ data }: { data: IndicatorNodeData }) => {
  return (
    <div className="rounded-md border border-cyan-400 bg-cyan-50 dark:bg-cyan-950 shadow-md p-2 w-52">
      <div className="text-sm font-medium text-cyan-800 dark:text-cyan-300 mb-2">
        Indicator
      </div>
      <div className="flex flex-col gap-2">
        <Select defaultValue={data.indicatorType || "sma"}>
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue placeholder="Select indicator" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sma">Simple Moving Average</SelectItem>
            <SelectItem value="ema">Exponential Moving Average</SelectItem>
            <SelectItem value="rsi">RSI</SelectItem>
            <SelectItem value="macd">MACD</SelectItem>
            <SelectItem value="bollinger">Bollinger Bands</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Label className="text-xs">Period:</Label>
          <Input
            placeholder="14"
            defaultValue={data.period || "14"}
            className="h-8 text-xs w-20"
          />
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 bg-cyan-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 bg-cyan-500"
      />
    </div>
  );
};

export default IndicatorNode;
