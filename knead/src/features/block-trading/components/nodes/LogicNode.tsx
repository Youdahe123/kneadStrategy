import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Handle, Position } from "@xyflow/react";

interface LogicNodeData {
  logicType?: string;
  condition?: string;
  value?: string;
  waitTime?: string;
}

const LogicNode = ({ data }: { data: LogicNodeData }) => {
  return (
    <div className="rounded-md border border-purple-400 bg-purple-50 dark:bg-purple-950 shadow-md p-2 w-52">
      <div className="text-sm font-medium text-purple-800 dark:text-purple-300 mb-2">
        Logic
      </div>
      <div className="flex flex-col gap-2">
        <Select defaultValue={data.logicType || "if"}>
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue placeholder="Select logic type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="if">If</SelectItem>
            <SelectItem value="else">Else</SelectItem>
            <SelectItem value="loop">Loop</SelectItem>
            <SelectItem value="wait">Wait</SelectItem>
          </SelectContent>
        </Select>
        {data.logicType === "if" && (
          <Select defaultValue={data.condition || "greater"}>
            <SelectTrigger className="h-8 text-xs w-full">
              <SelectValue placeholder="Select condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="greater">Greater Than &gt;</SelectItem>
              <SelectItem value="less">Less Than &lt;</SelectItem>
              <SelectItem value="equal">Equal To =</SelectItem>
              <SelectItem value="greaterequal">
                Greater Than or Equal &gt;=
              </SelectItem>
              <SelectItem value="lessequal">
                Less Than or Equal &lt;=
              </SelectItem>
            </SelectContent>
          </Select>
        )}
        {data.logicType === "wait" && (
          <div className="flex items-center gap-2">
            <Input
              placeholder="5"
              defaultValue={data.waitTime || "5"}
              className="h-8 text-xs w-20"
            />
            <span className="text-xs">minutes</span>
          </div>
        )}
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 left-0 bg-purple-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 bg-purple-500"
      />
      {data.logicType === "if" && (
        <Handle
          type="source"
          position={Position.Bottom}
          id="ifFalse"
          className="w-3 h-3 bottom-0 bg-purple-500"
        />
      )}
    </div>
  );
};

export default LogicNode;
