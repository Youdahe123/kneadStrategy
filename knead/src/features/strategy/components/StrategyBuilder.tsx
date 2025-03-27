import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { useStrategyGeneration } from "../hooks/useStrategyGeneration";
import StrategyParameters from "./StrategyParameters";
import AIStrategyAssistant from "./AIStrategyAssistant";
import StrategyComposition from "./StrategyComposition";
import {
  InvestmentGoal,
  RiskTolerance,
  TimeHorizon,
} from "../types/StrategyTypes";

export default function StrategyBuilder() {
  const {
    formData,
    updateFormData,
    isLoading,
    error,
    strategyResult,
    generateStrategy,
    saveDraft,
    runSimulation,
  } = useStrategyGeneration();

  const handleGenerateStrategy = () => {
    generateStrategy();
  };

  const handleRefineStrategy = () => {
    // Logic for refining strategy
    // For now, just re-generate
    generateStrategy();
  };

  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Strategy Builder</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Define your investment strategy using parameters or natural
            language. Our AI will generate a personalized asset allocation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={saveDraft} disabled={isLoading}>
            Save Draft
          </Button>
          <Button
            variant="outline"
            onClick={runSimulation}
            disabled={isLoading}
          >
            Run Simulation
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <StrategyParameters
          name={formData.name}
          investmentGoal={formData.investmentGoal}
          riskTolerance={formData.riskTolerance}
          timeHorizon={formData.timeHorizon}
          onNameChange={(value) => updateFormData("name", value)}
          onInvestmentGoalChange={(value) =>
            updateFormData("investmentGoal", value)
          }
          onRiskToleranceChange={(value) =>
            updateFormData("riskTolerance", value)
          }
          onTimeHorizonChange={(value) => updateFormData("timeHorizon", value)}
          disabled={isLoading}
        />

        <AIStrategyAssistant
          description={formData.naturalLanguageDescription}
          onDescriptionChange={(value) =>
            updateFormData("naturalLanguageDescription", value)
          }
          onGenerateClick={handleGenerateStrategy}
          disabled={isLoading}
          isLoading={isLoading}
        />

        <StrategyComposition
          assetAllocation={strategyResult?.assetAllocation || null}
          insights={strategyResult?.insights || null}
          onRefineClick={handleRefineStrategy}
        />
      </div>
    </div>
  );
}
