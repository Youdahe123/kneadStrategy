import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Position, Handle } from "@xyflow/react";

interface DataNodeProps {
  dataType?: string;
  symbol?: string;
}

const DataNode = ({ data }: { data: DataNodeProps }) => {
  return (
    <div className="rounded-md border border-blue-400 bg-blue-50 dark:bg-blue-950 shadow-md p-2 w-52">
      <div className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">
        Data Source
      </div>
      <div className="flex flex-col gap-2">
        <Select defaultValue={data.dataType || "price"}>
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue placeholder="Select data type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price">Get Price</SelectItem>
            <SelectItem value="volume">Get Volume</SelectItem>
            <SelectItem value="open">Get Open</SelectItem>
            <SelectItem value="high">Get High</SelectItem>
            <SelectItem value="low">Get Low</SelectItem>
            <SelectItem value="close">Get Close</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Symbol (e.g. AAPL)"
          defaultValue={data.symbol || ""}
          className="h-8 text-xs"
        />
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 right-0 bg-blue-500"
      />
    </div>
  );
};

export default DataNode;
