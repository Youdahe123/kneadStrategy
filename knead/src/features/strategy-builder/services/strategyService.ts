import {
  StrategyFormData,
  StrategyResult,
} from "@/features/strategy-builder/types/StrategyTypes";

// Mock data
const mockAssetAllocation = [
  { assetClass: "US Equities", percentage: 45, color: "bg-chart-1" },
  { assetClass: "International Equities", percentage: 25, color: "bg-chart-2" },
  { assetClass: "Fixed Income", percentage: 15, color: "bg-chart-3" },
  {
    assetClass: "Alternative Investments",
    percentage: 10,
    color: "bg-chart-4",
  },
  { assetClass: "Cash", percentage: 5, color: "bg-chart-5" },
];

const mockInsight =
  "This balanced allocation provides exposure to growth sectors while maintaining diversification. The technology and healthcare focus aligns with your long-term growth objectives while the fixed income portion helps reduce overall portfolio volatility.";

export const strategyService = {
  // Generate strategy based on parameters
  generateStrategy: async (
    formData: StrategyFormData
  ): Promise<StrategyResult> => {
    // In a real application, this would be an API call
    // For now, we'll simulate a network request
    formData;

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          assetAllocation: mockAssetAllocation,
          insights: mockInsight,
        });
      }, 1000);
    });
  },

  // Save strategy draft
  saveDraft: async (formData: StrategyFormData): Promise<void> => {
    // Simulate network request
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Strategy draft saved:", formData);
        resolve();
      }, 500);
    });
  },

  // Run simulation
  runSimulation: async (formData: StrategyFormData): Promise<void> => {
    // Simulate network request
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Simulation run for strategy:", formData);
        resolve();
      }, 1000);
    });
  },
};
