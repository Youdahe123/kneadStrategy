import { Handle, Position } from "@xyflow/react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface VariableNodeData {
  variableType?: string;
  name?: string;
  value?: string;
}

const VariableNode = ({ data }: { data: VariableNodeData }) => {
  return (
    <div className="rounded-md border border-amber-400 bg-amber-50 dark:bg-amber-950 shadow-md p-2 w-52">
      <div className="text-sm font-medium text-amber-800 dark:text-amber-300 mb-2">
        Variable
      </div>
      <div className="flex flex-col gap-2">
        <Select defaultValue={data.variableType || "set"}>
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue placeholder="Select variable action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="set">Set Variable</SelectItem>
            <SelectItem value="use">Use Variable</SelectItem>
            <SelectItem value="increment">Increment Variable</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Variable name"
          defaultValue={data.name || ""}
          className="h-8 text-xs"
        />
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 bg-amber-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 bg-amber-500"
      />
    </div>
  );
};

export default VariableNode;
