import { auth } from "@/services/firebase";
import { updateProfile } from "firebase/auth";

export const accountService = {
  // Update user profile
  updateUserProfile: async (displayName: string): Promise<void> => {
    try {
      if (!auth.currentUser) {
        throw new Error("No user is currently signed in");
      }

      await updateProfile(auth.currentUser, {
        displayName,
      });
    } catch (err) {
      console.error("Error updating profile:", err);
      throw err;
    }
  },

  // Get billing information
  getBillingInfo: async (): Promise<any> => {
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
