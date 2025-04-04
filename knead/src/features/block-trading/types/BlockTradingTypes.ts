import DataNode from "../components/nodes/DataNode";
import IndicatorNode from "../components/nodes/IndicatorNode";
import LogicNode from "../components/nodes/LogicNode";
import ActionNode from "../components/nodes/ActionNode";

export type NodeType =
  | "dataNode"
  | "indicatorNode"
  | "logicNode"
  | "actionNode"
  | "variableNode";

export interface NodeData extends Record<string, unknown> {
  dataType?: string;
  symbol?: string;
  indicatorType?: string;
  period?: string;
  logicType?: string;
  condition?: string;
  actionType?: string;
  quantity?: string;
  variableType?: string;
  name?: string;
  onChange?: (nodeId: string, newData: any) => void;
}

export interface Node {
  id: string;
  type: NodeType;
  position: { x: number; y: number };
  data: NodeData;
}

export interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle: string;
  targetHandle: string;
  animated?: boolean;
  type?: string;
}

export const nodeTypes = {
  dataNode: DataNode,
  indicatorNode: IndicatorNode,
  logicNode: LogicNode,
  actionNode: ActionNode,
};
