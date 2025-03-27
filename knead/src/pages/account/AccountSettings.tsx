import { useState, useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { FirebaseAuthError } from "@/types/firebase";

interface ProfileFormData {
  displayName: string;
  email: string;
  phoneNumber: string;
  bio: string;
}

export default function AccountSettings() {
  const { currentUser, updateUserProfile } = useAuth();

  const [formData, setFormData] = useState<ProfileFormData>({
    displayName: "",
    email: "",
    phoneNumber: "",
    bio: "Experienced investor focused on technology and growth stocks. I enjoy sharing strategies and learning from the community.",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      const displayName = currentUser.displayName || "";

      setFormData({
        displayName: displayName,
        email: currentUser.email || "",
        phoneNumber: currentUser.phoneNumber || "",
        bio: formData.bio,
      });
    }
  }, [currentUser]);

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    setSuccess(false);
    setError("");

    try {
      await updateUserProfile(formData.displayName);

      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Error updating user profile:", err);
      const firebaseError = err as FirebaseAuthError;

      setError(
        firebaseError.message || "An error occurred. Please try again later"
      );
    } finally {
      setIsLoading(false);
    }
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
              <TabsTrigger
                className="w-full justify-start px-4 py-3 text-left rounded-md"
                value="billing"
              >
                Billing
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="w-full min-w-0">
            <TabsContent value="profile">
              <Card className="bg-card text-card-foreground">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Update your account profile information
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="size-16 border border-border">
                      {currentUser?.photoURL ? (
                        <AvatarImage
                          src={currentUser.photoURL}
                          alt="User avatar"
                        />
                      ) : null}
                      <AvatarFallback>
                        {getInitials({
                          displayName: currentUser?.displayName ?? undefined,
                        })}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm">
                        Change Avatar
                      </Button>
                      <Button variant="ghost" size="sm">
                        Remove
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        name="displayName"
                        value={formData.displayName}
                        onChange={handleTextChange}
                        className="bg-background border-input"
                        disabled={isLoading}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        value={formData.email}
                        className="bg-background border-input"
                        disabled={true}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bio">Bio</Label>

                    <Textarea
                      id="bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleTextChange}
                      className="bg-background border-input"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="portfolios">
              <Card className="bg-card text-card-foreground">
                <CardHeader>
                  <CardTitle>Your Portfolios</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your investment portfolios
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
                    <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                      <h3 className="text-lg font-medium">
                        Portfolio Management
                      </h3>
                      <p>
                        Your portfolio management interface will appear here
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="notifications">
              <Card className="bg-card text-card-foreground">
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Configure how you receive notifications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
                    <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                      <h3 className="text-lg font-medium">
                        Notification Preferences
                      </h3>
                      <p>Your notification settings will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="security">
              <Card className="bg-card text-card-foreground">
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your account security
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
                    <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                      <h3 className="text-lg font-medium">Security Options</h3>
                      <p>Your security settings will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="billing">
              <Card className="bg-card text-card-foreground">
                <CardHeader>
                  <CardTitle>Billing Information</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your subscription and payment methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
                    <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                      <h3 className="text-lg font-medium">Billing Details</h3>
                      <p>Your billing information will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
