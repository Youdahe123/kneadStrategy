import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CircleDashed } from "lucide-react";

export function KycPending() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <CircleDashed className="h-12 w-12 text-yellow-500 animate-spin" />
          </div>
          <CardTitle className="text-2xl">KYC Verification Pending</CardTitle>
          <CardDescription>
            Your account is currently under review
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              We are reviewing your KYC information. This process usually takes
              1-2 business days.
            </p>
            <p className="text-muted-foreground">
              You will be notified once your verification is complete.
            </p>
          </div>
          <div className="border rounded-lg p-4 bg-muted/50">
            <h3 className="font-medium mb-2">What happens next?</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Our team reviews your submitted documents</li>
              <li>We verify your identity and background</li>
              <li>Once approved, you'll get full access to trading</li>
              <li>If rejected, you'll be notified with the reason</li>
            </ul>
          </div>
          <div className="text-center text-sm text-muted-foreground mt-6">
            <p>Need help? Contact our support team</p>
            <a
              href="mailto:support@example.com"
              className="text-primary hover:underline"
            >
              support@example.com
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
