import { CheckCircle2, AlertCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface ValidationIndicatorProps {
  isValid: boolean;
  message: string;
  issues: string[];
}

export const ValidationIndicator = ({
  isValid,
  message,
  issues,
}: ValidationIndicatorProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              "fixed bottom-4 right-4 p-2 rounded-full transition-all duration-200",
              isValid
                ? "bg-green-100 text-green-600"
                : "bg-yellow-100 text-yellow-600"
            )}
          >
            {isValid ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent side="left" className="max-w-xs">
          <div className="space-y-2">
            <p className="font-medium">{message}</p>
            {!isValid && (
              <ul className="text-sm space-y-1">
                {issues.map((issue, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-yellow-600 mr-1">•</span>
                    {issue}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
