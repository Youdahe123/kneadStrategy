import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
// import { img } from "react";

export default function AccountSettings() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
        <Button>Save Changes</Button>
      </div>
      <Tabs defaultValue="profile">
        <div className="flex flex-col gap-6 md:flex-row">
          <TabsList className="flex w-full flex-col items-start md:w-[200px]">
            <TabsTrigger value="profile" className="w-full justify-start">
              Profile
            </TabsTrigger>
            <TabsTrigger value="portfolios" className="w-full justify-start">
              Portfolios
            </TabsTrigger>
            <TabsTrigger value="notifications" className="w-full justify-start">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="w-full justify-start">
              Security
            </TabsTrigger>
            <TabsTrigger value="billing" className="w-full justify-start">
              Billing
            </TabsTrigger>
          </TabsList>
          <div className="flex-1">
            <TabsContent value="profile" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your account profile information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/placeholder-user.jpg"
                      alt="User avatar"
                      width={80}
                      height={80}
                      className="rounded-full"
                    />
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm">
                        Change Avatar
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        Remove
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">
                        First Name
                      </label>
                      <Input id="first-name" defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">
                        Last Name
                      </label>
                      <Input id="last-name" defaultValue="Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input id="email" defaultValue="john.doe@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone
                      </label>
                      <Input id="phone" defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="bio" className="text-sm font-medium">
                      Bio
                    </label>
                    <Textarea
                      id="bio"
                      defaultValue="Experienced investor focused on technology and growth stocks. I enjoy sharing strategies and learning from the community."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="portfolios" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Your Portfolios</CardTitle>
                  <CardDescription>Manage your investment portfolios</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center rounded-md border border-dashed">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <h3 className="text-lg font-medium">Portfolio Management</h3>
                      <p className="text-sm text-muted-foreground">
                        Your portfolio management interface will appear here
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="notifications" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription>Configure how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center rounded-md border border-dashed">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <h3 className="text-lg font-medium">Notification Preferences</h3>
                      <p className="text-sm text-muted-foreground">Your notification settings will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="security" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your account security</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center rounded-md border border-dashed">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <h3 className="text-lg font-medium">Security Options</h3>
                      <p className="text-sm text-muted-foreground">Your security settings will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="billing" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Billing Information</CardTitle>
                  <CardDescription>Manage your subscription and payment methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center rounded-md border border-dashed">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <h3 className="text-lg font-medium">Billing Details</h3>
                      <p className="text-sm text-muted-foreground">Your billing information will appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  )
}