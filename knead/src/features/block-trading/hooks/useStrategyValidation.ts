import { useCallback } from "react";
import { Node, Edge } from "@xyflow/react";
import { NodeType } from "@/features/block-trading/types/BlockTradingTypes";

interface ValidationResult {
  isValid: boolean;
  message: string;
  issues: string[];
}

export const useStrategyValidation = () => {
  const validateStrategy = useCallback(
    (nodes: Node[], edges: Edge[]): ValidationResult => {
      const issues: string[] = [];

      // Check if there are any nodes
      if (nodes.length === 0) {
        return {
          isValid: false,
          message: "No strategy blocks added",
          issues: ["Add at least one block to create a strategy"],
        };
      }

      // Check for required node types
      const hasDataNode = nodes.some((node) => node.type === "dataNode");
      const hasIndicatorNode = nodes.some(
        (node) => node.type === "indicatorNode"
      );
      const hasLogicNode = nodes.some((node) => node.type === "logicNode");
      const hasActionNode = nodes.some((node) => node.type === "actionNode");

      if (!hasDataNode) {
        issues.push("Add a data source block (e.g., price data)");
      }
      if (!hasIndicatorNode) {
        issues.push("Add an indicator block to analyze the data");
      }
      if (!hasLogicNode) {
        issues.push("Add a logic block to define trading rules");
      }
      if (!hasActionNode) {
        issues.push("Add an action block to execute trades");
      }

      // Check node connections
      const connectedNodes = new Set<string>();
      edges.forEach((edge) => {
        connectedNodes.add(edge.source);
        connectedNodes.add(edge.target);
      });

      nodes.forEach((node) => {
        if (!connectedNodes.has(node.id)) {
          issues.push(
            `Block "${node.data.label || node.type}" is not connected`
          );
        }
      });

      // Check for proper flow
      const validateFlow = () => {
        const nodeMap = new Map(nodes.map((node) => [node.id, node]));
        const edgeMap = new Map<string, Edge[]>();

        edges.forEach((edge) => {
          if (!edgeMap.has(edge.source)) {
            edgeMap.set(edge.source, []);
          }
          edgeMap.get(edge.source)?.push(edge);
        });

        // Check if there's a path from data → indicator → logic → action
        const dataNodes = nodes.filter((node) => node.type === "dataNode");
        const actionNodes = nodes.filter((node) => node.type === "actionNode");

        for (const dataNode of dataNodes) {
          for (const actionNode of actionNodes) {
            if (!hasPath(dataNode.id, actionNode.id, nodeMap, edgeMap)) {
              issues.push(
                "Ensure there's a complete path from data to action blocks"
              );
              return false;
            }
          }
        }
        return true;
      };

      validateFlow();

      return {
        isValid: issues.length === 0,
        message:
          issues.length === 0
            ? "Strategy is valid"
            : "Strategy needs adjustments",
        issues,
      };
    },
    []
  );

  return { validateStrategy };
};

// Helper function to check if there's a path between two nodes
function hasPath(
  startId: string,
  endId: string,
  nodeMap: Map<string, Node>,
  edgeMap: Map<string, Edge[]>
): boolean {
  const visited = new Set<string>();
  const queue = [startId];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (currentId === endId) return true;
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const edges = edgeMap.get(currentId) || [];
    edges.forEach((edge) => {
      if (!visited.has(edge.target)) {
        queue.push(edge.target);
      }
    });
  }

  return false;
}
