import { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { ProfileFormData } from "../types/AccountTypes";
import { accountService } from "../services/accountService";

export const useAccountSettings = () => {
  const { user } = useAuth0();

  const [profileData, setProfileData] = useState<ProfileFormData>({
    displayName: "",
    email: "",
    phoneNumber: "",
    bio: "Experienced investor focused on technology and growth stocks. I enjoy sharing strategies and learning from the community.",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize profile data from current user
  useEffect(() => {
    if (user) {
      setProfileData({
        displayName: user.name || "",
        email: user.email || "",
        phoneNumber: user.phone_number || "",
        bio: profileData.bio,
      });
    }
  }, [user]);

  const updateProfileData = (field: keyof ProfileFormData, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateProfile = async (data: ProfileFormData) => {
    setIsLoading(true);
    setSuccess(false);
    setError(null);

    try {
      await accountService.updateUserProfile(user, data.displayName);
      setProfileData(data);
      setSuccess(true);

      // Reset success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Error updating user profile:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred. Please try again later"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    profileData,
    setProfileData,
    updateProfileData,
    handleInputChange,
    isLoading,
    success,
    error,
    updateProfile,
    setSuccess,
    setError,
  };
};
