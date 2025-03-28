import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Puzzle, Code } from "lucide-react";

// Types for our blocks and state
type BlockType = "while" | "if" | "else" | "else if" | "for" | "function";

interface Block {
  id: string;
  type: BlockType;
  text: string;
}

interface Position {
  x: number;
  y: number;
}

// Available block types
const blockTypes: Block[] = [
  { id: "block-while", type: "while", text: "While" },
  { id: "block-if", type: "if", text: "If" },
  { id: "block-else", type: "else", text: "Else" },
  { id: "block-else-if", type: "else if", text: "Else If" },
  { id: "block-for", type: "for", text: "For" },
  { id: "block-function", type: "function", text: "Function" },
];

// Color mapping for different block types
const blockColors: Record<BlockType, string> = {
  while: "bg-blue-500",
  if: "bg-green-500",
  else: "bg-purple-500",
  "else if": "bg-indigo-500",
  for: "bg-yellow-500",
  function: "bg-red-500",
};

// Component for draggable blocks
const DraggableBlock: React.FC<{
  block: Block;
  position?: Position;
  onRemove?: (id: string) => void;
  inDropZone?: boolean;
}> = ({ block, position, onRemove, inDropZone = false }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(block));
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div
      draggable={true}
      onDragStart={handleDragStart}
      className={`cursor-grab select-none p-3 mx-2 my-2 rounded-lg shadow-md ${blockColors[block.type]} text-white font-medium flex items-center justify-between ${inDropZone ? "relative" : ""}`}
      style={
        position
          ? {
              position: "absolute",
              left: `${position.x}px`,
              top: `${position.y}px`,
            }
          : {}
      }
    >
      <div className="pr-4">{block.text}</div>
      {inDropZone && onRemove && (
        <button
          onClick={() => onRemove(block.id)}
          className="text-white hover:text-red-200 p-1"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
};

// Blocks Toolbox component
const BlocksToolbox: React.FC = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Blocks Toolbox</CardTitle>
        <CardDescription>
          Drag blocks from here to build your algorithm
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap">
          {blockTypes.map((block) => (
            <DraggableBlock key={block.id} block={block} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// Algorithm Canvas component
const AlgorithmCanvas: React.FC<{
  droppedBlocks: Array<Block & { position: Position }>;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onRemoveBlock: (id: string) => void;
}> = ({ droppedBlocks, onDragOver, onDrop, onRemoveBlock }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Algorithm Canvas</CardTitle>
        <CardDescription>
          Arrange blocks here to build your algorithm
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-[400px] border border-dashed border-border rounded-md p-4 relative overflow-auto"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          {droppedBlocks.map((block) => (
            <DraggableBlock
              key={block.id}
              block={block}
              position={block.position}
              onRemove={onRemoveBlock}
              inDropZone={true}
            />
          ))}
          {droppedBlocks.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <Puzzle size={32} />
                <h3 className="text-lg font-medium">Algorithm Builder</h3>
                <p>Drag blocks here to start building</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Blocks will snap together to form your algorithm
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Generated Code Preview component
const CodePreview: React.FC<{
  blocks: Array<Block & { position: Position }>;
}> = ({ blocks }) => {
  // Simple pseudocode generator based on blocks
  const generatePseudocode = () => {
    if (blocks.length === 0) return "// Your code will appear here";

    // Sort blocks by vertical position (top to bottom)
    const sortedBlocks = [...blocks].sort(
      (a, b) => a.position.y - b.position.y
    );

    return (
      sortedBlocks
        .map((block, index) => {
          switch (block.type) {
            case "if":
              return `if (condition) {`;
            case "else if":
              return `} else if (condition) {`;
            case "else":
              return `} else {`;
            case "while":
              return `while (condition) {`;
            case "for":
              return `for (let i = 0; i < count; i++) {`;
            case "function":
              return `function myFunction() {`;
            default:
              return `// ${block.text} block`;
          }
        })
        .join("\n") + (blocks.length > 0 ? "\n}" : "")
    );
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Generated Code</CardTitle>
        <CardDescription>
          Preview of code generated from your algorithm
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] border border-dashed border-border rounded-md p-4 bg-gray-900 text-gray-100 font-mono overflow-auto">
          {blocks.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-center text-gray-400">
                <Code size={32} />
                <h3 className="text-lg font-medium">Code Preview</h3>
                <p>Build an algorithm to generate code</p>
              </div>
            </div>
          ) : (
            <pre>{generatePseudocode()}</pre>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Main component for the Block Trading Interface
export default function BlockTrading() {
  const [activeTab, setActiveTab] = useState("build");
  const [droppedBlocks, setDroppedBlocks] = useState<
    Array<Block & { position: Position }>
  >([]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    try {
      const data = e.dataTransfer.getData("text/plain");
      const block = JSON.parse(data) as Block;

      // Get position relative to drop zone
      const rect = e.currentTarget.getBoundingClientRect();
      const position = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      // Generate a unique ID for this instance
      const uniqueId = `${block.id}-${Date.now()}`;

      setDroppedBlocks((prev) => [
        ...prev,
        { ...block, id: uniqueId, position },
      ]);
    } catch (error) {
      console.error("Error handling drop:", error);
    }
  };

  const handleRemoveBlock = (id: string) => {
    setDroppedBlocks((prev) => prev.filter((block) => block.id !== id));
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div className="flex flex-col mb-4 sm:mb-0">
          <h2 className="text-2xl font-bold">
            Block Trading Algorithm Builder
          </h2>
          <p className="text-muted-foreground text-xs mt-1">
            {activeTab === "build"
              ? "Build algorithms visually by dragging and dropping blocks. Connect them to create control flow structures for your automation."
              : "View and test the algorithm you've created with sample inputs"}
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="build">Build Algorithm</TabsTrigger>
          <TabsTrigger value="test">Test Algorithm</TabsTrigger>
        </TabsList>

        <TabsContent value="build" className="w-full">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-1">
              <BlocksToolbox />
            </div>

            <div className="md:col-span-1">
              <AlgorithmCanvas
                droppedBlocks={droppedBlocks}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onRemoveBlock={handleRemoveBlock}
              />
            </div>

            <div className="md:col-span-2">
              <CodePreview blocks={droppedBlocks} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="test" className="w-full">
          <Card>
            <CardHeader>
              <CardTitle>Algorithm Testing</CardTitle>
              <CardDescription>
                Test your algorithm with different inputs to see how it behaves
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] border border-dashed border-border rounded-md p-4 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                  <Code size={32} />
                  <h3 className="text-lg font-medium">Testing Console</h3>
                  <p>Testing functionality coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
