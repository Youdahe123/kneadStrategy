import { Shield } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Security() {
  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground">
      <Card className="bg-card text-card-foreground">
        <CardHeader>
          <CardTitle>Security Options</CardTitle>
          <CardDescription>
            Configure your account security settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-[300px] items-center justify-center border border-dashed border-border rounded-md">
            <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
              <Shield className="h-8 w-8" />
              <h3 className="text-lg font-medium">Security Settings</h3>
              <p className="text-sm">
                Your security settings interface will appear here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
