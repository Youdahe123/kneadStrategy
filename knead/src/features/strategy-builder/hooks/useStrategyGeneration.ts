import { useState } from "react";
import {
  StrategyFormData,
  StrategyResult,
} from "@/features/strategy-builder/types/StrategyTypes";
import { strategyService } from "@/features/strategy-builder/services/strategyService";

export const useStrategyGeneration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [strategyResult, setStrategyResult] = useState<StrategyResult | null>(
    null
  );

  // Default form state
  const defaultFormData: StrategyFormData = {
    name: "",
    investmentGoal: "",
    riskTolerance: "",
    timeHorizon: "",
    naturalLanguageDescription: "",
  };

  const [formData, setFormData] = useState<StrategyFormData>(defaultFormData);

  // Update form data
  const updateFormData = (field: keyof StrategyFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Generate strategy
  const generateStrategy = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate form
      if (
        !formData.naturalLanguageDescription.trim() &&
        (!formData.name.trim() ||
          !formData.investmentGoal ||
          !formData.riskTolerance ||
          !formData.timeHorizon)
      ) {
        throw new Error(
          "Please fill in either the strategy parameters or provide a natural language description."
        );
      }

      const result = await strategyService.generateStrategy(formData);
      setStrategyResult(result);
    } catch (err: any) {
      setError(
        err.message || "An error occurred while generating the strategy."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Save draft
  const saveDraft = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await strategyService.saveDraft(formData);
    } catch (err: any) {
      setError(err.message || "An error occurred while saving the draft.");
    } finally {
      setIsLoading(false);
    }
  };

  // Run simulation
  const runSimulation = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await strategyService.runSimulation(formData);
    } catch (err: any) {
      setError(
        err.message || "An error occurred while running the simulation."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData(defaultFormData);
    setStrategyResult(null);
    setError(null);
  };

  return {
    formData,
    updateFormData,
    isLoading,
    error,
    strategyResult,
    generateStrategy,
    saveDraft,
    runSimulation,
    resetForm,
  };
};
