import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface AIStrategyAssistantProps {
  description: string;
  onDescriptionChange: (value: string) => void;
  onGenerateClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function AIStrategyAssistant({
  description,
  onDescriptionChange,
  onGenerateClick,
  disabled = false,
  isLoading = false,
}: AIStrategyAssistantProps) {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>AI Strategy Assistant</CardTitle>
        <CardDescription>
          Describe your strategy in natural language
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Textarea
          id="natural-language-description"
          placeholder="e.g. I want a diversified portfolio focused on technology and healthcare sectors with moderate risk and a 5-10 year horizon. I prefer companies with strong ESG ratings and stable dividend growth."
          className="min-h-[200px] border-input"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          disabled={disabled}
        />
        <div className="flex items-center gap-2">
          <Button
            className="w-full"
            onClick={onGenerateClick}
            disabled={disabled || isLoading}
          >
            {isLoading ? "Generating..." : "Generate Strategy"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
