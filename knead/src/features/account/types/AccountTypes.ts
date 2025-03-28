export interface ProfileFormData {
  displayName: string;
  email: string;
  phoneNumber: string;
  bio: string;
}

export interface BillingInfo {
  plan: string;
  price: string;
  nextBillingDate: string;
  features: string[];
}

export interface AccountSettingsContextType {
  profileData: ProfileFormData;
  isLoading: boolean;
  success: boolean;
  error: string | null;
  updateProfile: (data: ProfileFormData) => Promise<void>;
  setSuccess: (success: boolean) => void;
  setError: (error: string | null) => void;
}
