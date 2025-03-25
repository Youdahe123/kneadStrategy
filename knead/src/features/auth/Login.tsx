import { useState, useEffect } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

import { useAuth } from "@/hooks/useAuth";
import { FirebaseAuthError } from "@/types/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FaChartLine, FaRocket, FaShieldAlt } from "react-icons/fa";

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const routerState = useRouterState();
  const { signIn, currentUser } = useAuth();

  const from =
    routerState.location.state && "from" in routerState.location.state
      ? (routerState.location.state.from as string)
      : "/dashboard";

  useEffect(() => {
    if (currentUser) {
      navigate({ to: from, replace: true });
    }
  }, [currentUser, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signIn(formData.email, formData.password);
      setError("");

      navigate({ to: from, replace: true });
    } catch (err) {
      console.error("Error logging in:", err);
      const firebaseError = err as FirebaseAuthError;

      if (
        firebaseError.code === "auth/invalid-credential" ||
        firebaseError.code === "auth/invalid-email" ||
        firebaseError.code === "auth/user-not-found"
      ) {
        setError("Invalid email or password");
      } else if (firebaseError.code === "auth/too-many-requests") {
        setError("Too many failed login attempts. Please try again later");
      } else {
        setError(
          firebaseError.message || "An error occurred. Please try again later"
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full min-h-screen bg-background overflow-x-hidden md:flex-row flex-col">
      <div className="flex flex-1 justify-center items-center p-8">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-2 items-center text-center">
            <div className="flex justify-center mb-2">
              <img
                src="/assets/kneadlogo.jpeg"
                alt="Knead Logo"
                className="w-20 h-20 rounded-full shadow-md"
              />
            </div>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>
              Sign in to your account to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert className="mb-6 bg-destructive/15 text-destructive border-destructive/30">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 flex items-center gap-2"
                disabled={isLoading}
              >
                <FcGoogle className="h-5 w-5" />
                <span>Google</span>
              </Button>
            </div>

            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-primary hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center text-center">
            <p className="text-xs text-muted-foreground">
              By logging in, you agree to our{" "}
              <Link to="/terms" className="underline hover:text-foreground">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="underline hover:text-foreground">
                Privacy Policy
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>

      <div className="flex-1 bg-muted/50 p-8 hidden md:flex flex-col justify-center">
        <div className="mx-auto max-w-xl space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Transform Trades with Knead
            </h2>
            <p className="text-muted-foreground">
              The next generation platform for algorithmic trading strategies
            </p>
          </div>

          <div className="grid gap-6">
            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaRocket className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Automate Your Trading Strategy</h3>
                <p className="text-sm text-muted-foreground">
                  Get started in minutes with our intuitive platform and
                  pre-built templates.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaShieldAlt className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Bank-Level Security</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is protected with AES-256 encryption and 2FA
                  support.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaChartLine className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Smart Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Real-time analytics and custom reports to optimize your
                  workflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
