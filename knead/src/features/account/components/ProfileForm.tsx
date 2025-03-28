import { ChangeEvent } from "react";
import { ProfileFormData } from "../types/AccountTypes";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getInitials } from "@/lib/utils";

interface ProfileFormProps {
  currentUser: any;
  formData: ProfileFormData;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  isLoading: boolean;
}

export default function ProfileForm({
  currentUser,
  formData,
  onChange,
  isLoading,
}: ProfileFormProps) {
  return (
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
              <AvatarImage src={currentUser.photoURL} alt="User avatar" />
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
              onChange={onChange}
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
            onChange={onChange}
            className="bg-background border-input"
            disabled={isLoading}
          />
        </div>
      </CardContent>
    </Card>
  );
}
