import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { useAuthSession } from "@/features/auth/hooks/useAuthSession";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Security() {
  const [isClosing, setIsClosing] = useState(false);
  const { getToken, alpacaId } = useAuthSession();

  const handleCloseAccount = async () => {
    setIsClosing(true);
    try {
      const token = await getToken();
      console.log("Got access token:", token.substring(0, 20) + "...");

      if (!alpacaId) {
        throw new Error(
          "No Alpaca ID found. Please complete your account setup first."
        );
      }

      // Close the account using the Alpaca ID
      const closeResponse = await fetch(
        "http://localhost:3001/account/closeAccount",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ account_id: alpacaId }),
        }
      );

      if (!closeResponse.ok) {
        const errorText = await closeResponse.text();
        console.error("Close account error:", {
          status: closeResponse.status,
          statusText: closeResponse.statusText,
          error: errorText,
        });
        throw new Error("Failed to close account");
      }

      toast.success(
        "Account closed successfully. You can now create a new account."
      );
      window.location.reload();
    } catch (err) {
      console.error("Error in handleCloseAccount:", err);
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to close account. Please try again later."
      );
    } finally {
      setIsClosing(false);
    }
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground">
      <Card className="bg-card text-card-foreground">
        <CardHeader>
          <CardTitle>Security Options</CardTitle>
          <CardDescription>
            Configure your account security settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">Account Management</h3>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Danger Zone</AlertTitle>
              <AlertDescription>
                Closing your account will permanently delete all your data and
                settings. This action cannot be undone.
              </AlertDescription>
            </Alert>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive" className="w-fit">
                  Close Account
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Close Account</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to close your account? This action
                    cannot be undone. All your data will be permanently deleted.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="destructive"
                    onClick={handleCloseAccount}
                    disabled={isClosing}
                  >
                    {isClosing ? "Closing Account..." : "Yes, Close Account"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
