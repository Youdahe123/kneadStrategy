import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/features/auth";

import { useAccountSettings } from "@/features/account/hooks/useAccountSettings";

import ProfileForm from "./ProfileForm";

export default function AccountSettings() {
  const { currentUser, refreshUser } = useAuth();
  const {
    profileData,
    handleInputChange,
    isLoading,
    success,
    error,
    updateProfile,
  } = useAccountSettings();

  const handleSaveChanges = async () => {
    await updateProfile(profileData);
    refreshUser();
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Account Settings</h2>
          <p className="text-muted-foreground text-xs mt-1">
            Manage your profile, update personal information, and configure
            notification preferences. Keep your account information secure and
            up to date.
          </p>
        </div>
        <Button onClick={handleSaveChanges} disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {success && (
        <Alert className="bg-green-50 text-green-700 border-green-200">
          <CheckCircle2 className="h-4 w-4" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>
            Your profile has been updated successfully.
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert className="bg-destructive/15 text-destructive border-destructive/30">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="profile">
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6">
          <div>
            <TabsList className="flex flex-col w-full h-auto">
              <TabsTrigger
                className="w-full justify-start px-4 py-3 text-left rounded-md"
                value="profile"
              >
                Profile
              </TabsTrigger>
              <TabsTrigger
                className="w-full justify-start px-4 py-3 text-left rounded-md"
                value="portfolios"
              >
                Portfolios
              </TabsTrigger>
              <TabsTrigger
                className="w-full justify-start px-4 py-3 text-left rounded-md"
                value="notifications"
              >
                Notifications
              </TabsTrigger>
              <TabsTrigger
                className="w-full justify-start px-4 py-3 text-left rounded-md"
                value="security"
              >
                Security
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="w-full min-w-0">
            <TabsContent value="profile">
              <ProfileForm
                currentUser={currentUser}
                formData={profileData}
                onChange={handleInputChange}
                isLoading={isLoading}
              />
            </TabsContent>

            <TabsContent value="portfolios">
              <div>
                <h3>Portfolio Management</h3>
                <p>Your portfolio management interface will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="notifications">
              <div>
                <h3>Notification Preferences</h3>
                <p>Your notification settings will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div>
                <h3>Security Options</h3>
                <p>Your security settings will appear here</p>
              </div>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
