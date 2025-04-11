import { User } from "@auth0/auth0-react";

interface BillingInfo {
  plan: string;
  price: string;
  nextBillingDate: string;
  features: string[];
}

export const accountService = {
  // Update user profile
  updateUserProfile: async (
    user: User | undefined,
    displayName: string
  ): Promise<void> => {
    try {
      if (!user) {
        throw new Error("No user is currently signed in");
      }
      // TODO: Implement profile update with Auth0
      console.log("Profile update not yet implemented with Auth0");
    } catch (err) {
      console.error("Error updating profile:", err);
      throw err;
    }
  },

  // Get billing information
  getBillingInfo: async (): Promise<BillingInfo> => {
    // In a real app, this would make an API call
    // Mocked data for demonstration
    return {
      plan: "Pro",
      price: "$49/month",
      nextBillingDate: "April 15, 2025",
      features: [
        "Advanced Strategies",
        "Unlimited Backtesting",
        "Priority Support",
      ],
    };
  },
};
