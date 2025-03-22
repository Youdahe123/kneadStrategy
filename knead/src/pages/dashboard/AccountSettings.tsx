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

export default function AccountSettings() {
  return (
    <div className="grid gap-6 max-w-7xl  bg-background text-foreground p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
        <Button>Save Changes</Button>
      </div>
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
                    <img
                      className="rounded-full"
                      src="/assets/placeholder-user.png"
                      alt="User avatar"
                      width={80}
                      height={80}
                    />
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
                      <label
                        className="text-sm font-medium"
                        htmlFor="first-name"
                      >
                        First Name
                      </label>
                      <Input
                        id="first-name"
                        defaultValue="John"
                        className="bg-background border-input"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        className="text-sm font-medium"
                        htmlFor="last-name"
                      >
                        Last Name
                      </label>
                      <Input
                        id="last-name"
                        defaultValue="Doe"
                        className="bg-background border-input"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium" htmlFor="email">
                        Email
                      </label>
                      <Input
                        id="email"
                        defaultValue="john.doe@example.com"
                        className="bg-background border-input"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium" htmlFor="phone">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        defaultValue="+1 (555) 123-4567"
                        className="bg-background border-input"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium" htmlFor="bio">
                      Bio
                    </label>
                    <Textarea
                      id="bio"
                      defaultValue="Experienced investor focused on technology and growth stocks. I enjoy sharing strategies and learning from the community."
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
