import { Strategy } from "@/features/prebuilt-strategies/types/StrategyTypes";

// Mock data for prebuilt strategies
const MOCK_STRATEGIES: Strategy[] = [
  {
    id: "1",
    title: "Global Technology Leaders",
    description:
      "High-growth technology companies with strong market positions",
    performance: "+18.4%",
    risk: "Aggressive",
    category: "Technology Focus",
    users: 2854,
  },
  {
    id: "2",
    title: "Dividend Aristocrats",
    description: "Companies with 25+ years of dividend increases",
    performance: "+9.2%",
    risk: "Conservative",
    category: "Dividend Growth",
    users: 2960,
  },
  {
    id: "3",
    title: "ESG Champions",
    description: "Top-rated companies for environmental and social governance",
    performance: "+12.7%",
    risk: "Moderate",
    category: "ESG",
    users: 1542,
  },
  {
    id: "4",
    title: "All-Weather Portfolio",
    description:
      "Balanced allocation designed to perform in any market condition",
    performance: "+10.5%",
    risk: "Conservative",
    category: "Diversification",
    users: 3820,
  },
  {
    id: "5",
    title: "Emerging Markets Growth",
    description: "High-potential companies in developing economies",
    performance: "+15.8%",
    risk: "Aggressive",
    category: "Long Term",
    users: 1625,
  },
  {
    id: "6",
    title: "AI & Automation",
    description: "Companies leading in artificial intelligence and automation",
    performance: "+22.1%",
    risk: "Very Aggressive",
    category: "Technology Focus",
    users: 2428,
  },
];

export const strategyService = {
  // Get all strategies
  getStrategies: async (): Promise<Strategy[]> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_STRATEGIES);
      }, 500);
    });
  },

  // Get strategies by category
  getStrategiesByCategory: async (category: string): Promise<Strategy[]> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        let filteredStrategies = [...MOCK_STRATEGIES];

        if (category !== "all") {
          filteredStrategies = MOCK_STRATEGIES.filter((strategy) => {
            const lowercaseCategory = strategy.category.toLowerCase();

            switch (category) {
              case "long-term":
                return lowercaseCategory.includes("long term");
              case "tech":
                return lowercaseCategory.includes("technology");
              case "dividend":
                return lowercaseCategory.includes("dividend");
              case "esg":
                return lowercaseCategory.includes("esg");
              case "diversified":
                return lowercaseCategory.includes("diversification");
              default:
                return false;
            }
          });
        }

        resolve(filteredStrategies);
      }, 300);
    });
  },

  // Get strategy by ID
  getStrategyById: async (id: string): Promise<Strategy | null> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const strategy = MOCK_STRATEGIES.find((s) => s.id === id) || null;
        resolve(strategy);
      }, 200);
    });
  },

  // Use strategy
  useStrategy: async (id: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Strategy ${id} has been added to user's strategies`);
        resolve(true);
      }, 800);
    });
  },

  // Preview strategy
  previewStrategy: async (id: string): Promise<Strategy | null> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const strategy = MOCK_STRATEGIES.find((s) => s.id === id) || null;
        resolve(strategy);
      }, 400);
    });
  },
};
