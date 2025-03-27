import { CommunityStrategy } from "@/features/social/types/SocialTypes";

// Mock data for community strategies
const MOCK_COMMUNITY_STRATEGIES: CommunityStrategy[] = [
  {
    id: "1",
    title: "Tech Momentum Strategy",
    author: "Sarah Johnson",
    avatar: "/assets/placeholder-user.png",
    description:
      "A momentum-based approach focusing on high-growth tech stocks with strong earnings",
    performance: "+24.7%",
    likes: 342,
    comments: 56,
    createdAt: "2024-02-12T14:22:00Z",
  },
  {
    id: "2",
    title: "Balanced Income Portfolio",
    author: "Michael Chen",
    avatar: "/assets/placeholder-user.png",
    description:
      "Dividend-focused strategy with a mix of blue-chip stocks and REITs for stable income",
    performance: "+11.3%",
    likes: 287,
    comments: 42,
    createdAt: "2024-01-28T09:15:00Z",
  },
  {
    id: "3",
    title: "Green Energy Revolution",
    author: "Emma Williams",
    avatar: "/assets/placeholder-user.png",
    description:
      "Focused on renewable energy companies and sustainable technologies",
    performance: "+19.8%",
    likes: 256,
    comments: 38,
    createdAt: "2024-02-05T11:30:00Z",
  },
  {
    id: "4",
    title: "Small Cap Value Hunters",
    author: "David Rodriguez",
    avatar: "/assets/placeholder-user.png",
    description:
      "Identifying undervalued small-cap companies with strong fundamentals",
    performance: "+16.5%",
    likes: 198,
    comments: 27,
    createdAt: "2024-02-18T16:45:00Z",
  },
];

export const socialService = {
  // Get community strategies
  getCommunityStrategies: async (): Promise<CommunityStrategy[]> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_COMMUNITY_STRATEGIES);
      }, 500);
    });
  },

  // Get strategies for a specific tab
  getStrategiesByTab: async (tab: string): Promise<CommunityStrategy[]> => {
    // Simulate API call with different sorting
    return new Promise((resolve) => {
      setTimeout(() => {
        let strategies = [...MOCK_COMMUNITY_STRATEGIES];

        switch (tab) {
          case "trending":
            strategies.sort((a, b) => b.likes - a.likes);
            break;
          case "recent":
            strategies.sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            );
            break;
          case "following":
            // In a real app, this would filter by followed users
            strategies = strategies.slice(0, 2);
            break;
          case "discussions":
            // In a real app, this would filter by strategies with active discussions
            strategies.sort((a, b) => b.comments - a.comments);
            break;
        }

        resolve(strategies);
      }, 300);
    });
  },

  // Like a strategy
  likeStrategy: async (id: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Strategy ${id} was liked`);
        resolve(true);
      }, 200);
    });
  },

  // Share a strategy
  shareStrategy: async (data: any): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Strategy shared:", data);
        resolve(true);
      }, 500);
    });
  },
};
